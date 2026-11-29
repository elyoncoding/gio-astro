// Deno entry point. Google Search Console numbers for the admin dashboard (/admin/#overview).
// Admins only: the caller's token must belong to a profile with role 'admin'.
// Secrets: GSC_SERVICE_ACCOUNT (the service account's JSON key, whole file) and optionally GSC_SITE
// (defaults to sc-domain:horoscop.si). The service account's email must be added as a user on the Search Console property.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED_ORIGINS = ["https://horoscop.si", "https://www.horoscop.si", "https://gio-astro-preview.vercel.app", "http://localhost:3000"];
function cors(origin: string | null) {
  const allow = origin && (ALLOWED_ORIGINS.includes(origin) || /^https:\/\/gio-astro[a-z0-9-]*\.vercel\.app$/.test(origin)) ? origin : ALLOWED_ORIGINS[0];
  return { "Access-Control-Allow-Origin": allow, "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
}
function adminKey(): string {
  const secretKeys = Deno.env.get("SUPABASE_SECRET_KEYS");
  return (secretKeys ? JSON.parse(secretKeys)["default"] : undefined) ?? Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
}

const b64url = (b: ArrayBuffer | Uint8Array | string) => {
  const bytes = typeof b === "string" ? new TextEncoder().encode(b) : new Uint8Array(b);
  let s = ""; for (const x of bytes) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

/** OAuth access token for the service account (JWT bearer grant, RS256 signed with WebCrypto). */
async function googleToken(sa: { client_email: string; private_key: string }): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (ch) => ch.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${head}.${claim}`));
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${claim}.${b64url(sig)}` }),
  });
  if (!r.ok) throw new Error(`google_token_${r.status}`);
  return (await r.json()).access_token;
}

type Row = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };
async function query(token: string, site: string, body: Record<string, unknown>): Promise<Row[]> {
  const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
    method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`gsc_${r.status}`);
  return (await r.json()).rows ?? [];
}
const round = (r: Row) => ({ k: r.keys?.[0] ?? "", clicks: r.clicks, impressions: r.impressions, ctr: Math.round(r.ctr * 1000) / 10, position: Math.round(r.position * 10) / 10 });

Deno.serve(async (req) => {
  const headers = { ...cors(req.headers.get("Origin")), "Content-Type": "application/json" };
  const out = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return out({ error: "method_not_allowed" }, 405);

  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return out({ error: "unauthorized" }, 401);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, adminKey(), { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: u } = await db.auth.getUser(token);
  if (!u?.user) return out({ error: "unauthorized" }, 401);
  const { data: p } = await db.from("profiles").select("role").eq("id", u.user.id).maybeSingle();
  if (p?.role !== "admin") return out({ error: "forbidden" }, 403);

  const raw = Deno.env.get("GSC_SERVICE_ACCOUNT");
  if (!raw) return out({ configured: false });
  const site = Deno.env.get("GSC_SITE") ?? "sc-domain:horoscop.si";
  let days = 28;
  try { const b = await req.json(); days = Math.max(1, Math.min(480, Number(b?.days) || 28)); } catch { /* default */ }

  // Search Console data lags about two days, so the window ends three days ago.
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const end = new Date(Date.now() - 3 * 864e5); const start = new Date(end.getTime() - (days - 1) * 864e5);
  const pStart = new Date(start.getTime() - days * 864e5); const pEnd = new Date(start.getTime() - 864e5);
  const range = { startDate: iso(start), endDate: iso(end) };
  try {
    const g = await googleToken(JSON.parse(raw));
    const [daily, queries, pages, countries, devices, prev] = await Promise.all([
      query(g, site, { ...range, dimensions: ["date"], rowLimit: 500 }),
      query(g, site, { ...range, dimensions: ["query"], rowLimit: 25 }),
      query(g, site, { ...range, dimensions: ["page"], rowLimit: 25 }),
      query(g, site, { ...range, dimensions: ["country"], rowLimit: 10 }),
      query(g, site, { ...range, dimensions: ["device"], rowLimit: 5 }),
      query(g, site, { startDate: iso(pStart), endDate: iso(pEnd), rowLimit: 1 }),
    ]);
    const sum = (rows: Row[]) => rows.reduce((a, r) => ({ clicks: a.clicks + r.clicks, impressions: a.impressions + r.impressions }), { clicks: 0, impressions: 0 });
    const tot = sum(daily);
    const avgPos = daily.length ? daily.reduce((a, r) => a + r.position * r.impressions, 0) / Math.max(1, tot.impressions) : 0;
    return out({
      configured: true, site, ...range,
      totals: { ...tot, ctr: tot.impressions ? Math.round(tot.clicks / tot.impressions * 1000) / 10 : 0, position: Math.round(avgPos * 10) / 10 },
      prev: prev[0] ? { clicks: prev[0].clicks, impressions: prev[0].impressions } : { clicks: 0, impressions: 0 },
      daily: daily.map((r) => ({ d: r.keys?.[0], clicks: r.clicks, impressions: r.impressions })),
      queries: queries.map(round), pages: pages.map((r) => ({ ...round(r), k: (r.keys?.[0] ?? "").replace(/^https?:\/\/(www\.)?horoscop\.si/, "") })),
      countries: countries.map(round), devices: devices.map(round),
    });
  } catch (e) {
    return out({ configured: true, error: String((e as Error).message ?? e) }, 502);
  }
});
