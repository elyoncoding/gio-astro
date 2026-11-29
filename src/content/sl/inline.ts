/**
 * Slovenian text for the inline `locale === "mk" ? … : locale === "de" ? …` branches in code, which only compile once "sl" is a Locale.
 * The comment on each line names the call site, so wiring the locale in is a matter of using these values there.
 */
export const inline = {
  dateLocale: "sl-SI", // toLocaleString calls: AdminPanel, Auth, Beta, AdminPremium, story/systems, engine/rarity
  retrograde: "retrogradno", // pages/ChartPage.tsx
  pricing: "Cene", // pricing/RedirectToPricing.tsx
  timesPlaceholder: "npr. tor ali čet zvečer", // premium/Checkout.tsx, session times
  rangeTo: "do", // lib/horoscope.ts, lucky window
  codeSubject: "Tvoja koda za Horoscop: {{ .Token }}", // emails/templates.ts, sign-in code subject
  bigUnits: { 1e12: "bilijonov", 1e9: "milijard", 1e6: "milijonov" } as Record<number, string>, // engine/rarity.ts, bigNumber
};
