-- Dashboard overview for /admin/ (Overview tab): one call returns the daily series, sources, top pages and the lead funnel.
-- Also allows the new event kinds: share_link (share buttons) and daily_signup (daily notifications box).

alter table public.events drop constraint if exists events_kind_check;
alter table public.events add constraint events_kind_check
  check (kind = any (array['visit', 'quiz_done', 'compat_report', 'share_card', 'bond_check', 'lead_view', 'lead_submit', 'share_link', 'daily_signup']));

create or replace function private.admin_overview(days integer default 30)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  n integer := greatest(1, least(days, 730));
  tz text := 'Europe/Skopje';
  d1 date := (now() at time zone 'Europe/Skopje')::date;
  d0 date := d1 - (n - 1);
  since timestamptz := (d0::timestamp at time zone 'Europe/Skopje');
  prev timestamptz := ((d0 - n)::timestamp at time zone 'Europe/Skopje');
begin
  if not private.is_admin() then raise exception 'admins only' using errcode = '42501'; end if;
  return jsonb_build_object(
    'days', n,
    'from', d0, 'to', d1,
    'series', (
      select jsonb_agg(jsonb_build_object(
        'd', g.d,
        'visits', coalesce(v.visits, 0), 'lead_views', coalesce(v.lead_views, 0), 'quizzes', coalesce(v.quizzes, 0),
        'shares', coalesce(v.shares, 0), 'leads', coalesce(l.leads, 0)) order by g.d)
      from (select generate_series(d0, d1, interval '1 day')::date d) g
      left join (
        select (e.created_at at time zone tz)::date d,
          count(*) filter (where e.kind = 'visit') visits,
          count(distinct e.session_id) filter (where e.kind = 'lead_view') lead_views,
          count(*) filter (where e.kind = 'quiz_done') quizzes,
          count(*) filter (where e.kind in ('share_link', 'share_card')) shares
        from public.events e where e.created_at >= since group by 1
      ) v on v.d = g.d
      left join (select (created_at at time zone tz)::date d, count(*) leads from public.leads where created_at >= since group by 1) l on l.d = g.d
    ),
    'totals', jsonb_build_object(
      'visits', (select count(*) from public.events where kind = 'visit' and created_at >= since),
      'visits_prev', (select count(*) from public.events where kind = 'visit' and created_at >= prev and created_at < since),
      'leads', (select count(*) from public.leads where created_at >= since),
      'leads_prev', (select count(*) from public.leads where created_at >= prev and created_at < since),
      'leads_all', (select count(*) from public.leads),
      'marketing_ok', (select count(*) from public.leads where marketing_ok),
      'lead_views', (select count(distinct session_id) from public.events where kind = 'lead_view' and created_at >= since),
      'lead_submits', (select count(*) from public.events where kind = 'lead_submit' and created_at >= since and meta ->> 'outcome' = 'delivered'),
      'quizzes', (select count(*) from public.events where kind = 'quiz_done' and created_at >= since),
      'shares', (select count(*) from public.events where kind in ('share_link', 'share_card') and created_at >= since),
      'daily_signups', (select count(*) from public.events where kind = 'daily_signup' and created_at >= since)
    ),
    'by_locale', coalesce((select jsonb_object_agg(k, c) from (select coalesce(locale, '?') k, count(*) c from public.events where kind = 'visit' and created_at >= since group by 1) s), '{}'::jsonb),
    'by_device', coalesce((select jsonb_object_agg(k, c) from (select coalesce(meta ->> 'dev', 'unknown') k, count(*) c from public.events where kind = 'visit' and created_at >= since group by 1) s), '{}'::jsonb),
    -- utm source wins over the referring host; no referrer but a device tag means a direct visit (typed, app or email client).
    'sources', coalesce((select jsonb_agg(jsonb_build_object('k', k, 'c', c) order by c desc) from (
      select coalesce(meta ->> 'source', meta ->> 'ref', case when meta ? 'dev' then 'direct' end, 'unknown') k, count(*) c
      from public.events where kind = 'visit' and created_at >= since group by 1 order by 2 desc limit 15) s), '[]'::jsonb),
    'top_pages', coalesce((select jsonb_agg(jsonb_build_object('k', k, 'c', c) order by c desc) from (
      select regexp_replace(path, '/\d{4}-\d{2}-\d{2}/', '/*/') k, count(*) c
      from public.events where kind = 'visit' and created_at >= since group by 1 order by 2 desc limit 20) s), '[]'::jsonb),
    'top_sections', coalesce((select jsonb_agg(jsonb_build_object('k', k, 'c', c) order by c desc) from (
      select coalesce(nullif(split_part(path, '/', 3), ''), '(home)') k, count(*) c
      from public.events where kind = 'visit' and created_at >= since group by 1 order by 2 desc limit 15) s), '[]'::jsonb),
    'leads_by_source', coalesce((select jsonb_object_agg(k, c) from (select s k, count(*) c from public.leads, unnest(sources) s where created_at >= since group by 1) s), '{}'::jsonb),
    'leads_by_locale', coalesce((select jsonb_object_agg(k, c) from (select locale k, count(*) c from public.leads where created_at >= since group by 1) s), '{}'::jsonb),
    'shares_by_via', coalesce((select jsonb_object_agg(k, c) from (select coalesce(meta ->> 'via', 'card') k, count(*) c from public.events where kind in ('share_link', 'share_card') and created_at >= since group by 1) s), '{}'::jsonb)
  );
end;
$$;

create or replace function public.admin_overview(days integer default 30)
returns jsonb language sql stable set search_path = '' as $$ select private.admin_overview(days) $$;

revoke all on function private.admin_overview(integer) from public, anon;
revoke all on function public.admin_overview(integer) from public, anon;
grant execute on function public.admin_overview(integer) to authenticated;
grant execute on function private.admin_overview(integer) to authenticated;
