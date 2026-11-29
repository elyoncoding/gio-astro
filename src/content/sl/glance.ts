import type { Glance } from "../en/glance";

export const glance: Glance = {
  levels: { vlow: "zelo nizko", low: "nizko", mid: "uravnoteženo", high: "visoko", vhigh: "zelo visoko" },
  /** Nouns, not adjectives: the headline stays correct for every reader without knowing their gender. */
  words: {
    O: { hi: "radovednost", lo: "prizemljenost" },
    C: { hi: "zanesljivost", lo: "svobodomiselnost" },
    E: { hi: "družabnost", lo: "obrnjenost vase" },
    A: { hi: "toplina", lo: "odkritost" },
    N: { hi: "močna čustva", lo: "mirnost pod pritiskom" },
  },
  short: { O: "Odprtost", C: "Zanesljivost", E: "Družabna energija", A: "Toplina", N: "Občutljivost" },
  headline: (w: string[]) => {
    if (!w.length) return "Uravnoteženo v vsem: prilagodiš se družbi, v kateri si.";
    const s = w.length === 1 ? w[0] : `${w.slice(0, -1).join(", ")} in ${w[w.length - 1]}`;
    return s.charAt(0).toUpperCase() + s.slice(1) + ".";
  },
  shapeLabel: "Oblika tvoje osebnosti",
  tapTrait: "Tapni lastnost in poglej, kaj pomeni zate.",
  inLove: "V odnosih:",
  showMore: "Pokaži podrobnosti", showLess: "Skrij podrobnosti",
  showNumbers: "Pokaži natančne rezultate", hideNumbers: "Skrij natančne rezultate",
  // Attachment map
  closeness: "bližina", distance: "prostor", calm: "mir", worry: "skrb",
  attachMap: "Kje si: skrb glede bližine (zgoraj) in potreba po prostoru (desno).",
  // Nine
  nineWing: (t: number, w: number) => `Tip ${t}, s pridihom tipa ${w}`,
  nineArrows: (g: number, s: number) => `Raste proti tipu ${g} · stres vleče proti tipu ${s}`,
  // Care
  careHead: (a: string, b: string) => `Najbolj ti godi: ${a.toLowerCase()} in ${b.toLowerCase()}.`,
  careGives: (g: string) => `Ljubezen pokažeš takole: ${g.toLowerCase()}.`,
  // Shadow
  shadowHead: (light: string, shadow: string) => `Tvoja svetloba: ${light.toLowerCase()}. Senca, s katero se splača spoprijateljiti: ${shadow.toLowerCase()}.`,
  // Dosha
  doshaMix: "Tvoja mešanica",
  // Explorer
  explorerHead: { low: "Bolj samodejni pilot", mid: "Izmenjuješ oba načina", high: "Bolj raziskovalec" },
  // Compatibility
  pairHead: (sp: string, gr: string) => `Največja moč: ${sp.toLowerCase()}. Prostor za rast: ${gr.toLowerCase()}.`,
  pairDetails: "Moči in točke rasti", pairLenses: "Branje za branjem",
};
