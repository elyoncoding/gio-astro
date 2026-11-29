"use client";
import { useEffect, useId, useState } from "react";
import { SITE_URL } from "@/lib/site-url";
import { track } from "@/lib/track";

/**
 * Plain share links for public pages people land on from search: Viber and WhatsApp first (the Balkan audience lives there),
 * then Facebook, Telegram, copy link, and the phone's own share sheet where the browser has one.
 * Every link carries utm_source=<app>&utm_medium=share&utm_campaign=<page>, so the admin Stats tab can count the visits shares bring.
 * No scripts from the networks, no new packages: links, a clipboard call and navigator.share.
 */
type Via = "viber" | "whatsapp" | "facebook" | "telegram" | "copy" | "native";
export interface ShareLabels { heading: string; share: string; copy: string; copied: string }

const pill = "inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.05] px-3.5 text-[13px] text-mist/90 hover:border-gold/45";
const ico = "h-4 w-4 shrink-0";
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

const Bubble = ({ fill }: { fill: string }) => <svg viewBox="0 0 24 24" className={ico} aria-hidden><path fill={fill} d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" /></svg>;
const Fb = () => <svg viewBox="0 0 24 24" className={ico} aria-hidden><circle cx="12" cy="12" r="10" fill="#1877F2" /><path fill="#fff" d="M13.4 22v-7.2h2.3l.4-2.8h-2.7v-1.8c0-.8.3-1.4 1.4-1.4h1.4V6.3c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V12H8.5v2.8h2.3V22z" /></svg>;
const Tg = () => <svg viewBox="0 0 24 24" className={ico} aria-hidden><circle cx="12" cy="12" r="10" fill="#2AABEE" /><path fill="#fff" d="M6.5 11.8l9.6-3.9c.5-.2.9.1.8.7l-1.6 7.6c-.1.5-.5.7-.9.4l-2.5-1.8-1.2 1.2c-.1.1-.3.2-.5.2l.2-2.6 4.6-4.2c.2-.2 0-.3-.3-.1l-5.7 3.6-2.4-.8c-.5-.2-.5-.5.1-.7z" /></svg>;
const Chain = () => <svg viewBox="0 0 24 24" className={ico} aria-hidden><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;

async function copyText(t: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(t); return true; } catch { /* http or an old browser: fall back below */ }
  try {
    const a = document.createElement("textarea"); a.value = t; a.setAttribute("readonly", ""); a.style.position = "fixed"; a.style.opacity = "0";
    document.body.appendChild(a); a.select(); const ok = document.execCommand("copy"); a.remove(); return ok;
  } catch { return false; }
}

/** `path` is the page's canonical path ("/en/horoscope/aries/"), `page` a short tag for the stats ("daily", "pair", "2027", "angel"). */
export function ShareLinks({ path, title, page, L, className = "" }: { path: string; title: string; page: string; L: ShareLabels; className?: string }) {
  const id = useId();
  const [native, setNative] = useState(false);
  const [copied, setCopied] = useState(false);
  // After hydration only, so the server HTML and the first client render match.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- browser capability, known only after mount
  useEffect(() => { setNative(typeof navigator !== "undefined" && typeof navigator.share === "function"); }, []);

  const base = /^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`;
  const link = (via: Via) => `${base}?utm_source=${via}&utm_medium=share&utm_campaign=${encodeURIComponent(page)}`;
  const e = encodeURIComponent;
  const msg = (via: Via) => e(`${title} ${link(via)}`);
  const hit = (via: Via) => track("share_link", { via, page });

  return (
    <section aria-labelledby={id} className={className} data-testid="share-links">
      <p id={id} className="mb-2.5 text-[11px] font-semibold uppercase leading-tight tracking-[.16em] text-gold">{L.heading}</p>
      <div className="flex flex-wrap gap-1.5 lg:gap-2">
        <a className={pill} href={`viber://forward?text=${msg("viber")}`} rel="nofollow" onClick={() => hit("viber")}><Bubble fill="#7360F2" />Viber</a>
        <a className={pill} href={`https://wa.me/?text=${msg("whatsapp")}`} {...ext} onClick={() => hit("whatsapp")}><Bubble fill="#25D366" />WhatsApp</a>
        <a className={pill} href={`https://www.facebook.com/sharer/sharer.php?u=${e(link("facebook"))}`} {...ext} onClick={() => hit("facebook")}><Fb />Facebook</a>
        <a className={pill} href={`https://t.me/share/url?url=${e(link("telegram"))}&text=${e(title)}`} {...ext} onClick={() => hit("telegram")}><Tg />Telegram</a>
        <button type="button" className={pill} onClick={async () => { hit("copy"); if (await copyText(link("copy"))) { setCopied(true); setTimeout(() => setCopied(false), 2000); } }}>
          {copied ? <span aria-hidden className="text-gold">✓</span> : <Chain />}{copied ? L.copied : L.copy}
        </button>
        {native && (
          <button type="button" className={pill} onClick={() => { hit("native"); navigator.share({ title, url: link("native") }).catch(() => {}); }}>
            <span aria-hidden>⇪</span>{L.share}
          </button>
        )}
      </div>
      <span role="status" aria-live="polite" className="sr-only">{copied ? L.copied : ""}</span>
    </section>
  );
}
