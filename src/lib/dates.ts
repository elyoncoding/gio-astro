/** Slovenian month names in the genitive, the form after a day number. */
const SL_GEN = ["januarja", "februarja", "marca", "aprila", "maja", "junija", "julija", "avgusta", "septembra", "oktobra", "novembra", "decembra"];
/** Human dates everywhere: "12 October 1995" (en) / "12 октомври 1995" (mk) / "12. oktobar 1995." (sr) / "12. oktobra 1995" (sl). Month names come from content. */
export function formatDate(iso: string | null | undefined, months: string[], opts: { year?: boolean; weekday?: string[] } = {}): string {
  if (!iso) return "";
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return iso;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const wd = opts.weekday ? `${opts.weekday[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()]}, ` : "";
  // German writes "13. Oktober" and Serbian "13. oktobar 2026.", with a closing dot after a year. Slovenian writes "13. oktobra 2026": the month after a day is genitive, no closing dot.
  // Detected from the month list so every caller stays unchanged.
  const sr = months[2] === "mart"; const sl = months[2] === "marec"; const ordinal = sr || sl || months[2] === "März";
  const month = sl ? SL_GEN[mo - 1] : months[mo - 1];
  return `${wd}${d}${ordinal ? "." : ""} ${month}${opts.year === false ? "" : ` ${y}${sr ? "." : ""}`}`;
}
export const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
export const isoOf = (y: number, m: number, d: number) => `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
/** Local calendar date of a JS Date as ISO yyyy-mm-dd. */
export const localIso = (d: Date) => isoOf(d.getFullYear(), d.getMonth() + 1, d.getDate());
