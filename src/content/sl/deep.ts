/** Slovenian frame for the long-form Bond Story (narrative snippets live in ./deep/bond.ts). */
import type { bondUi as EnBondUi } from "../en/deep/bond";
import { sLoc } from "../horoscope/sl-cases";

/** Care style names arrive lowercased in the nominative; after "skozi" and "daje" only this one changes. */
const CARE_ACC: Record<string, string> = { "telesna nežnost": "telesno nežnost" };
const careAcc = (s: string) => CARE_ACC[s] ?? s;

export const bondUi: typeof EnBondUi = {
  eyebrow: "Zgodba vajine vezi",
  title: (a: string, b: string) => `${a} in ${b}`,
  chapters: {
    meet: { title: "Prvi vtisi", kicker: "Kako se srečata in kaj vidita drug v drugem" },
    talk: { title: "Kako se pogovarjata", kicker: "Umi, besede in odločitve" },
    heart: { title: "Srci in občutki", kicker: "Lunini znamenji, navezanost in čustveni ritem" },
    closeness: { title: "Bližina in kemija", kicker: "Želja, skrb in tisto, kar vaju privlači" },
    conflict: { title: "Ko trčita", kicker: "Vajine točke trenja in pot do popravila" },
    growth: { title: "Kako rasteta drug ob drugem", kicker: "Vajine supermoči in točke rasti" },
    path: { title: "Dolga pot", kicker: "Kam ta vez sčasoma vodi" },
    flags: { title: "Na kaj paziti", kicker: "Iskreni opozorilni znaki in kaj storiti" },
    rituals: { title: "Obredi za dva", kicker: "Majhne navade, ki ohranjajo to vez živo" },
  },
  sunsLine: (a: string, sa: string, b: string, sb: string) => `${a} ima Sonce v ${sLoc(sa)}, ${b} pa v ${sLoc(sb)}.`,
  moonsLine: (a: string, sa: string, b: string, sb: string) => `${a} ima Luno v ${sLoc(sa)}, ${b} pa v ${sLoc(sb)}.`,
  mercLine: (a: string, sa: string, b: string, sb: string) => `${a} razmišlja z Merkurjem v ${sLoc(sa)}, ${b} pa z Merkurjem v ${sLoc(sb)}.`,
  venusMars: (a: string, va: string, b: string, mb: string) => `${a} prinaša Venero v ${sLoc(va)}, ${b} Mars v ${sLoc(mb)}, in ta dva planeta se srečata.`,
  aspectsTitle: "Najmočnejše povezave med vajinima kartama",
  attachTitle: (a: string, sa: string, b: string, sb: string) => `${a}: ${sa} slog; ${b}: ${sb} slog.`,
  careTitle: "Kako skrbita drug za drugega",
  careLine: (a: string, ra: string, ga: string) => `${a} se najbolj ljubljeno počuti skozi ${careAcc(ra)}, naravno pa daje ${careAcc(ga)}.`,
  nineLine: (a: string, ta: string, b: string, tb: string) => `${a} v sebi nosi željo, ${ta}; ${b} željo, ${tb}.`,
  nineTip: "Ko poznata najglobljo motivacijo drug drugega, se veliko prepirov spremeni v razumevanje: redko se prepirata zaradi posode, pogosteje zaradi tega, kaj ta posoda pomeni.",
  traitsTitle: "Vajini osebnosti druga ob drugi",
  superTitle: "Vajine skupne supermoči",
  edgeTitle: "Vajine točke rasti",
  scores: (h: number, s: number) => `V vseh vajinih branjih je vajina Harmonija ${h}, Iskra pa ${s}.`,
  needQuiz: "Opravita še več testov, vsak zase, da bo to poglavje globlje.",
  vedicLine: (n: number) => `Tradicionalno vedsko ujemanje vama da ${String(n).replace(".", ",")} od 36 točk.`,
  cardLine: (n: string, t: string) => `Vajina skupna tarot karta je ${n}. ${t}`,
};
