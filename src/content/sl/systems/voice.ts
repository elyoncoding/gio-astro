import type * as En from "../../en/systems/voice";
import { sLoc } from "../../horoscope/sl-cases";

/** Stands alone on the Chiron card and always follows a colon in voice sentences, so each theme is a nominative phrase or a clause. */
export const chironTheme: typeof En.chironTheme = {
  aries: "tvoja pravica, da zavzameš prostor", taurus: "občutek varnosti in tega, da imaš dovolj", gemini: "da te slišijo in jemljejo resno", cancer: "pripadnost in to, da kdo skrbi zate",
  leo: "da te vidijo, ne da bi te bilo sram", virgo: "da je dovolj to, kar si", libra: "da v odnosu ne izgubiš sebe", scorpio: "zaupanje v bližino",
  sagittarius: "smisel, ki mu lahko zaupaš", capricorn: "počitek, ki si ga ni treba zaslužiti", aquarius: "pripadnost, pri kateri ohraniš svojo drugačnost", pisces: "da ohraniš svoje robove, medtem ko čutiš vse",
};
/** Second subject of chironAttach, in the nominative. */
export const attachLens: typeof En.attachLens = {
  secure: "tvoj večinoma varen slog navezanosti", anxious: "tvoj slog navezanosti, ki se nagiba k tesnobi", avoidant: "tvoj slog navezanosti, ki se nagiba k izogibanju", fearful: "tvoj vzorec privlačenja in odrivanja",
};
export const attachNervous: typeof En.attachNervous = {
  secure: "Tvoj živčni sistem bližino večinoma bere kot varno. To je vir, ki ga lahko posodiš drugim.",
  anxious: "Tvoj živčni sistem se je naučil iskati znake oddaljevanja, kar je nekoč imelo smisel. Počasen izdih, daljši od vdiha, mu lahko pomaga, da se umiri, preden odgovoriš.",
  avoidant: "Tvoj živčni sistem se je naučil, da je najvarneje zanašati se nase. Prostor ti pomaga, da se umiriš; ko poveš, kdaj se vrneš, so mirni tudi drugi.",
  fearful: "Del tebe seže proti ljudem, del se zakrči. Oba dela te poskušata zaščititi. Ko poimenuješ, kateri od njiju trenutno govori, lahko to vzame vročino.",
};

export const voice: typeof En.voice = {
  why: "Zakaj to pravimo",
  whyClose: "Skrij",
  whyLead: "Ta stavek izhaja iz:",
  opener: (name: string, sun: string, sunEss: string, moon: string, moonEss: string) => `${name}, tvoje Sonce je v ${sLoc(sun)} (${sunEss}), Luna pa v ${sLoc(moon)} (${moonEss}).`,
  chironAttach: (sign: string, attach: string, theme: string) => `Tvoj Hiron v ${sLoc(sign)} in ${attach} kažeta na isto občutljivo mesto: ${theme}.`,
  chironMoon: (sign: string, moon: string, theme: string) => `Tvoj Hiron v ${sLoc(sign)} stoji ob Luni v ${sLoc(moon)} in oba prosita za pozornost pri isti temi: ${theme}.`,
  echoLikert: (item: string, strong: boolean) => (strong ? `Trditev „${item}“ te po tvojem odgovoru povsem opisuje. To jemljemo resno.` : `Trditev „${item}“ te po tvojem odgovoru sploh ne opisuje. Tudi to nam nekaj pove.`),
  echoAura: (weather: string, wish: string) => `Ko smo te vprašali, kakšno je tvoje čustveno vreme, je bila izbira „${weather}“, želja, česa naj bo v življenju več, pa „${wish}“.`,
  echoAuraCare: (weatherKey: string): string => (["stormy", "foggy", "cloudy"].includes(weatherKey) ? "Danes ravnaj s sabo nežno. Slabo vreme mine in ni ti treba vsega popravljati brez pomoči." : "Opazi, kaj ti je pomagalo, da se tako počutiš, da to lahko spet najdeš."),
  nodeValidate: (sign: string, trait: string) => `Tvoj severni vozel v ${sLoc(sign)} kliče k temu: ${trait}, tvoji odgovori pa kažejo, da to mišico že imaš. Ta mesec jo uporabljaj namenoma.`,
  nodeChallenge: (sign: string, trait: string, step: string) => `Tvoj severni vozel v ${sLoc(sign)} kliče k temu: ${trait}, po tvojih odgovorih pa ti to ne gre zlahka. Prav temu je namenjena točka rasti. Začni čisto majhno: ${step}`,
  nodePlain: (sign: string, north: string) => `Tvoj severni vozel je v ${sLoc(sign)}: ${north}`,
  compassion: (practice: string) => `Prijaznost do sebe tu ne pomeni, da si vse spregledaš. Zaradi nje sprememba ostane trajna. ${practice}`,
  /** Follows "kliče k temu:", so every value is a nominative phrase or an infinitive. */
  traitName: { O: "radovednost in odprtost", C: "stanoviten red", E: "pokazati se in spregovoriti", A: "dajanje in sprejemanje z drugimi", N: "mirno središče", lowC: "spuščanje nadzora" },
  lvl: { low: "nizko", mid: "srednje", high: "visoko" },
  // Why-chips
  w: {
    sun: (s: string, deg: string) => `Sonce ${deg} ${s}`, moon: (s: string, deg: string) => `Luna ${deg} ${s}`, chiron: (s: string, deg: string) => `Hiron ${deg} ${s}`,
    node: (s: string) => `Severni vozel v ${sLoc(s)}`, attach: (name: string, ax: number, av: number) => `Test navezanosti: ${name} (tesnoba ${ax}, izogibanje ${av})`,
    item: (quiz: string, ans: string) => `${quiz}: tvoj odgovor je „${ans}“`, aura: "Tvoje preverjanje avre", trait: (t: string, v: number) => `Big Five, ${t}: ${v}/100`,
    birth: (place: string) => `Ura in kraj rojstva: ${place}`, noTime: "Ura rojstva ni znana (vzeto je poldne)", bio: (p: number, e: number, i: number) => `Bioritem danes: telo ${p}, čustva ${e}, um ${i}`,
    feast: (f: string) => `Cerkveni in ljudski koledar: ${f}`, transit: (t: string) => `Nebo danes: ${t}`, care: (n: string, c: string) => `${n}, način skrbi: ${c}`,
    personalDay: (n: number) => `Osebni dan številka ${n}`,
  },
  day: {
    bioHigh: (cycle: string) => `Tvoj ${cycle} val je danes blizu vrha. Izkoristi ga, a ga ne porabi vsega do poldneva.`,
    bioLow: (cycle: string) => `Tvoj ${cycle} val je danes nizko. To je ritem, ne razsodba: načrtuj lažji dan.`,
    /** `f` may be plural (Mladenci, Cveti), so the verb must not agree with it. */
    feastToday: (f: string, custom: string) => `V koledarju danes piše: ${f}. ${custom}`,
    nameDayToday: "Danes imaš god. Pusti, da te ljudje pogostijo.",
    weatherEcho: (weather: string) => `Ob zadnjem preverjanju je bilo tvoje notranje vreme „${weather}“. Se je spremenilo?`,
  },
  book: {
    love: (venus: string, care?: string) => (care ? `Tvoja Venera v ${sLoc(venus)} in tvoj glavni način skrbi, ${care}, opisujeta isto z dveh strani: kako ljubezen pride do tebe.` : `Tvoja Venera v ${sLoc(venus)} je tu izhodišče: kako želiš, da te imajo radi.`),
    mind: (merc: string, extra?: string) => `Razmišljaš z Merkurjem v ${sLoc(merc)}${extra ? `, zraven pa je še ${extra}` : ""}. To poglavje govori o tem, kako deluje tvoja glava.`,
    shadow: (lilith: string, shadow?: string) => (shadow ? `Tvoja Lilit v ${sLoc(lilith)} in tvoja glavna senca, ${shadow}, zaznamujeta dele tebe, ki so jim rekli, naj sedejo. To niso napake, to je energija, ki čaka na boljšo službo.` : `Tvoja Lilit v ${sLoc(lilith)} zaznamuje del tebe, ki se je morda naučil skrivati. To poglavje beri prijazno do sebe.`),
    heals: (chiron: string, theme: string) => `Zdravljenje se začne tam, kamor kaže tvoj Hiron v ${sLoc(chiron)}: ${theme}.`,
    path: (node: string, lp: number) => `Tvoj severni vozel v ${sLoc(node)} in življenjska pot ${lp} opisujeta smer, ne usode. Pot izbiraš ti.`,
    year: (sr: string) => `Tvoja sončeva vrnitev za to leto kaže to temo: ${sr}`,
  },
  /** Names are not declined: each stands in the nominative, and the care or attachment word follows "kot" or sits in quotes. */
  bond: {
    care: (a: string, ca: string, b: string, cb: string) => (ca === cb ? `${a} in ${b}: pri obeh skrb najlaže pride kot ${ca}. To si lahko zlahka dajeta.` : `${a}: skrb najlaže pride kot ${ca}. ${b}: kot ${cb}. Prevajajta drug drugemu, ne domnevajta.`),
    attach: (a: string, sa: string, b: string, sb: string) => `${a} se nagiba k slogu „${sa}“, ${b} pa k slogu „${sb}“. Ko to vesta, se „ti vedno …“ spremeni v „opažam, da jaz …“`,
    chiron: (a: string, ch: string, b: string, moon: string) => `${a} ima Hirona v ${sLoc(ch)}, ${b} pa Luno v ${sLoc(moon)}. Povezuje ju isti element, zato ${b} morda brez razlage razume staro boleče mesto, ki ga nosi ${a}.`,
    nodes: (a: string, node: string, b: string, sun: string) => `${a} ima severni vozel v ${sLoc(node)}, ${b} pa je po sončevem znamenju ${sun}. V astrologiji je to „stik rasti“: ${b} je morda prav to, česar se ${a} uči.`,
  },
};
