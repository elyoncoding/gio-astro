"use client";
/**
 * Lightweight usage counts for the admin Stats tab (public.events). No cookies, no fingerprinting, no third parties:
 * a random id lives in sessionStorage only (gone when the tab closes), so we count sessions, not people.
 * Signed-in users' events carry their user id (RLS: you can only insert events for yourself).
 */
import { parsePath } from "./i18n-routes";
import { sb } from "./supabase";
import { getAccount } from "./sync";

export type EventKind = "visit" | "quiz_done" | "compat_report" | "share_card" | "bond_check" | "lead_view" | "lead_submit" | "share_link" | "daily_signup";
const SID = "horoscop:sid";
const sid = () => {
  try {
    let s = sessionStorage.getItem(SID);
    if (!s) { s = (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^a-zA-Z0-9-]/g, "").slice(0, 36); sessionStorage.setItem(SID, s); }
    return s;
  } catch { return null; }
};
const loc = () => parsePath(location.pathname)?.[0] ?? "en";
const recent = new Map<string, number>();

/** Crawlers that run scripts (Googlebot renders pages) would otherwise count as visits. */
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|inspectiontool|preview|facebookexternalhit|petalsearch|yandex|baidu|semrush|ahrefs|python|curl|wget/i;
const isBot = () => { try { return navigator.webdriver || BOT.test(navigator.userAgent); } catch { return false; } };

export function track(kind: EventKind, meta: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined" || isBot()) return;
  const c = sb(); if (!c) return;
  if (/^(localhost|127\.)/.test(location.hostname) && !localStorage.getItem("horoscop:track-local")) return;
  const key = kind + JSON.stringify(meta); const now = Date.now();
  if ((recent.get(key) ?? 0) > now - 3000) return; // double renders, double taps
  recent.set(key, now);
  const uid = getAccount().user?.id ?? null;
  void c.from("events").insert({ kind, user_id: uid, session_id: sid(), path: location.pathname.slice(0, 200), locale: loc(), meta }).then(() => {}, () => {});
}

/** One "visit" per tab session (sent once the session state is known, so it's tagged with the user when signed in). */
export function trackVisit() {
  try { if (sessionStorage.getItem("horoscop:visited")) return; sessionStorage.setItem("horoscop:visited", "1"); } catch { return; }
  track("visit", visitMeta());
}

/** Where the visit came from, coarse enough to stay anonymous: the referring site's host, utm tags, phone or desktop. */
function visitMeta(): Record<string, string> {
  const m: Record<string, string> = {};
  try {
    const host = (h: string) => h.replace(/^www\./, "");
    const r = document.referrer ? host(new URL(document.referrer).hostname) : "";
    if (r && r !== host(location.hostname)) m.ref = r.slice(0, 80);
    const q = new URLSearchParams(location.search);
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) { const v = q.get(k); if (v) m[k.slice(4)] = v.slice(0, 60); }
    m.dev = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "mobile" : "desktop";
  } catch { /* old browsers: the visit still counts */ }
  return m;
}
