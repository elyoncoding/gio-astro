"use client";
import { useEffect, useState } from "react";
import { sb } from "@/lib/supabase";
import { useAdminText } from "./text";

type KC = { k: string; c: number };
type Day = { d: string; visits: number; leads: number; lead_views: number; quizzes: number; shares: number };
type Ov = {
  days: number; series: Day[];
  totals: Record<"visits" | "visits_prev" | "leads" | "leads_prev" | "leads_all" | "marketing_ok" | "lead_views" | "lead_submits" | "quizzes" | "shares" | "daily_signups", number>;
  by_locale: Record<string, number>; by_device: Record<string, number>; sources: KC[]; top_pages: KC[]; top_sections: KC[];
  leads_by_source: Record<string, number>; leads_by_locale: Record<string, number>; shares_by_via: Record<string, number>;
};
type GRow = { k: string; clicks: number; impressions: number; ctr: number; position: number };
type Gsc = {
  configured: boolean; error?: string; startDate?: string; endDate?: string;
  totals?: { clicks: number; impressions: number; ctr: number; position: number }; prev?: { clicks: number; impressions: number };
  daily?: { d: string; clicks: number; impressions: number }[]; queries?: GRow[]; pages?: GRow[]; countries?: GRow[]; devices?: GRow[];
};

const nf = (n: number) => n.toLocaleString("de-DE");
const pct = (a: number, b: number) => (b ? Math.round(((a - b) / b) * 100) : null);
const toKC = (o: Record<string, number>): KC[] => Object.entries(o).map(([k, c]) => ({ k, c })).sort((a, b) => b.c - a.c);

/** One KPI: the number, its label, and the change against the previous period of the same length. */
function Tile({ label, value, prev, hint }: { label: string; value: number; prev?: number; hint?: string }) {
  const d = prev === undefined ? null : pct(value, prev);
  return (
    <div className="card !p-4">
      <p className="text-xs leading-tight text-dim">{label}</p>
      <p className="mt-1.5 font-sans text-[1.9rem] font-semibold leading-none tabular-nums text-mist">{nf(value)}</p>
      {d !== null && <p className={`mt-1.5 text-xs tabular-nums ${d >= 0 ? "text-sage" : "text-rose"}`}>{d >= 0 ? "▲" : "▼"} {Math.abs(d)}%</p>}
      {hint && <p className="mt-1.5 text-[11px] text-dim">{hint}</p>}
    </div>
  );
}

/** Single-series daily columns with a hover readout. One measure, one axis. */
function Columns({ points, label }: { points: { d: string; v: number }[]; label: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...points.map((p) => p.v));
  const W = 640, H = 180, pad = 22, n = points.length, bw = (W - pad) / Math.max(1, n);
  const ticks = [0, Math.round(max / 2), max];
  const h = hover !== null ? points[hover] : null;
  return (
    <div className="card !p-4">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <p className="font-semibold">{label}</p>
        <p className="text-xs tabular-nums text-dim">{h ? `${h.d}: ${nf(h.v)}` : `max ${nf(max)}`}</p>
      </div>
      <svg viewBox={`0 0 ${W} ${H + 18}`} className="w-full" role="img" aria-label={label} onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => { const y = H - (t / max) * (H - 8); return <g key={t}><line x1={pad} x2={W} y1={y} y2={y} stroke="currentColor" className="text-white/10" strokeWidth="1" /><text x={0} y={y + 4} className="fill-current text-dim" fontSize="10">{t}</text></g>; })}
        {points.map((p, i) => {
          const bh = (p.v / max) * (H - 8); const x = pad + i * bw;
          return (
            <g key={p.d} onMouseEnter={() => setHover(i)} onTouchStart={() => setHover(i)}>
              <rect x={x} y={0} width={bw} height={H} fill="transparent" />
              <rect x={x + Math.min(2, bw * 0.15)} y={H - bh} width={Math.max(1, bw - Math.min(4, bw * 0.3))} height={Math.max(0, bh)} rx={Math.min(4, bw / 3)}
                fill="var(--color-gold, #e9c78a)" opacity={hover === null || hover === i ? 1 : 0.45} />
            </g>
          );
        })}
        {points.length > 0 && <>
          <text x={pad} y={H + 14} fontSize="10" className="fill-current text-dim">{points[0].d.slice(5)}</text>
          <text x={W} y={H + 14} fontSize="10" textAnchor="end" className="fill-current text-dim">{points[points.length - 1].d.slice(5)}</text>
        </>}
      </svg>
    </div>
  );
}

/** Ranked list with a proportional bar behind each row. */
function Ranked({ title, rows, cols }: { title: string; rows: { k: string; c: number; extra?: string }[]; cols?: [string, string] }) {
  const max = Math.max(1, ...rows.map((r) => r.c)); const total = rows.reduce((a, r) => a + r.c, 0);
  return (
    <div className="card !p-4">
      <div className="mb-2 flex justify-between gap-2"><p className="font-semibold">{title}</p>{cols && <p className="text-xs text-dim">{cols[0]} · {cols[1]}</p>}</div>
      {rows.length === 0 ? <p className="text-sm text-dim">–</p> : rows.map((r) => (
        <div key={r.k} className="relative mb-1 overflow-hidden rounded-md px-2 py-1 text-sm" title={r.k}>
          <div className="absolute inset-y-0 left-0 rounded-md bg-violet/20" style={{ width: `${(r.c / max) * 100}%` }} />
          <div className="relative flex justify-between gap-3"><span className="min-w-0 truncate">{r.k}</span>
            <span className="shrink-0 tabular-nums text-mist">{nf(r.c)}{r.extra ? <span className="text-dim"> · {r.extra}</span> : !cols && total ? <span className="text-dim"> · {Math.round((r.c / total) * 100)}%</span> : null}</span></div>
        </div>
      ))}
    </div>
  );
}

export function Overview() {
  const T = useAdminText(); const O = T.ov;
  const [days, setDays] = useState(30);
  const [s, setS] = useState<Ov | null>(null); const [err, setErr] = useState(false);
  const [g, setG] = useState<Gsc | null>(null);
  useEffect(() => {
    let alive = true;
    void sb()!.rpc("admin_overview", { days }).then(({ data, error }) => { if (!alive) return; setErr(!!error); setS(data as Ov); });
    void sb()!.functions.invoke("search-console", { body: { days: Math.max(7, days) } }).then(({ data, error }) => { if (alive) setG(error ? { configured: true, error: String(error.message ?? error) } : (data as Gsc)); });
    return () => { alive = false; };
  }, [days]);

  return (
    <div className="space-y-4" data-testid="admin-overview">
      <div className="flex flex-wrap gap-1.5">{[7, 30, 90, 365].map((d) => <button key={d} onClick={() => { if (d !== days) { setS(null); setG(null); setDays(d); } }} className={`chip !min-h-[36px] ${d === days ? "!border-gold text-gold" : "text-dim"}`}>{T.range(d)}</button>)}</div>
      {err && <p className="text-sm text-rose">{T.error}</p>}
      {!s ? <p className="text-dim">{T.loading}</p> : <>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Tile label={O.visits} value={s.totals.visits} prev={s.totals.visits_prev} />
          <Tile label={O.leads} value={s.totals.leads} prev={s.totals.leads_prev} hint={O.leadsAll(s.totals.leads_all, s.totals.marketing_ok)} />
          <Tile label={O.conversion} value={s.totals.lead_views ? Math.round((s.totals.lead_submits / s.totals.lead_views) * 100) : 0} hint={O.conversionHint(s.totals.lead_submits, s.totals.lead_views)} />
          <Tile label={O.quizzes} value={s.totals.quizzes} hint={`${O.shares}: ${nf(s.totals.shares)}`} />
        </div>
        <Columns label={O.visitsPerDay} points={s.series.map((p) => ({ d: p.d, v: p.visits }))} />
        <div className="grid gap-3 lg:grid-cols-2">
          <Ranked title={O.sources} rows={s.sources} />
          <Ranked title={O.languages} rows={toKC(s.by_locale)} />
          <Ranked title={O.sections} rows={s.top_sections} />
          <Ranked title={O.devices} rows={toKC(s.by_device)} />
        </div>
        <Ranked title={O.pages} rows={s.top_pages} />
        <div className="grid gap-3 lg:grid-cols-3">
          <Ranked title={O.leadSources} rows={toKC(s.leads_by_source)} />
          <Ranked title={O.leadLangs} rows={toKC(s.leads_by_locale)} />
          <Ranked title={O.shareVia} rows={toKC(s.shares_by_via)} />
        </div>
        <p className="text-xs text-dim">{O.note}</p>
      </>}

      <h2 className="h-display pt-4 text-2xl">{O.gsc}</h2>
      {!g ? <p className="text-dim">{T.loading}</p>
        : !g.configured ? <div className="card space-y-1 text-sm"><p className="font-semibold">{O.gscOff}</p><p className="text-dim">{O.gscHow}</p></div>
        : g.error ? <p className="card text-sm text-rose">{O.gscErr} ({g.error})</p>
        : g.totals && <>
          <p className="text-xs text-dim">{g.startDate} → {g.endDate} · {O.gscLag}</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Tile label={O.clicks} value={g.totals.clicks} prev={g.prev?.clicks} />
            <Tile label={O.impressions} value={g.totals.impressions} prev={g.prev?.impressions} />
            <div className="card !p-4"><p className="text-xs text-dim">CTR</p><p className="mt-1.5 text-[1.9rem] font-semibold leading-none tabular-nums">{g.totals.ctr}%</p></div>
            <div className="card !p-4"><p className="text-xs text-dim">{O.position}</p><p className="mt-1.5 text-[1.9rem] font-semibold leading-none tabular-nums">{g.totals.position}</p></div>
          </div>
          <Columns label={O.clicksPerDay} points={(g.daily ?? []).map((p) => ({ d: p.d, v: p.clicks }))} />
          <Columns label={O.imprPerDay} points={(g.daily ?? []).map((p) => ({ d: p.d, v: p.impressions }))} />
          <div className="grid gap-3 lg:grid-cols-2">
            <Ranked title={O.queries} cols={[O.clicks, O.position]} rows={(g.queries ?? []).map((r) => ({ k: r.k, c: r.clicks, extra: `${nf(r.impressions)} · #${r.position}` }))} />
            <Ranked title={O.gscPages} cols={[O.clicks, O.position]} rows={(g.pages ?? []).map((r) => ({ k: r.k, c: r.clicks, extra: `${nf(r.impressions)} · #${r.position}` }))} />
            <Ranked title={O.countries} rows={(g.countries ?? []).map((r) => ({ k: r.k.toUpperCase(), c: r.clicks }))} />
            <Ranked title={O.devices} rows={(g.devices ?? []).map((r) => ({ k: r.k.toLowerCase(), c: r.clicks }))} />
          </div>
        </>}
    </div>
  );
}
