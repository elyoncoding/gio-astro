-- Lets the site count how many visitors reach the lead form and how many send it.
alter table public.events drop constraint if exists events_kind_check;
alter table public.events add constraint events_kind_check
  check (kind = any (array['visit', 'quiz_done', 'compat_report', 'share_card', 'bond_check', 'lead_view', 'lead_submit']));
