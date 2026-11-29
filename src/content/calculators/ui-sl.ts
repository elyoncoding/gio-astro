import type { CalcUi } from "./ui";
import { sAcc, sGen, sLoc } from "@/content/horoscope/sl-cases";

/** Labels of the calculator tools in Slovenian. Reaches the browser, so it stays as small as the rest of ./ui. */
export const calcUiSl: CalcUi = {
  go: { "rising-sign": "Izračunaj ascendent", "moon-sign": "Izračunaj lunino znamenje", "birth-chart": "Izriši rojstno karto" },
  privacy: "Izračun teče v tvojem brskalniku. Brez prijave, podatki se ne shranjujejo in ne pošiljajo nikamor.",
  errTime: "Za ascendent potrebuješ uro rojstva. Brez nje je mogoče katero koli od dvanajstih znamenj.",
  errPlace: "Izberi kraj rojstva. Vsak kraj ima svoje obzorje.",
  rising: "Tvoj ascendent", moon: "Tvoje lunino znamenje", moon2: "Ali to lunino znamenje",
  window: (from, to) => `To znamenje je tam vzhajalo od ${from} do ${to}, zato vsak čas rojstva v tem oknu da isti ascendent.`,
  near: (sign) => `Tvoj čas je manj kot deset minut od meje z znamenjem ${sign}. Če je bil zaokrožen, preberi tudi to znamenje.`,
  moonStill: "Luna je ves dan ostala v tem znamenju, zato za ta rezultat ure rojstva ne potrebuješ.",
  moonChanged: (from, to, at) => `Luna je ta dan zamenjala znamenje: do ${at} je bila v ${sLoc(from)}, nato je prešla v ${sAcc(to)}. Brez ure rojstva je tvoje lahko katero koli od obeh.`,
  moonChangedKnown: (from, to, at, sign) => `Luna je tisti dan ob ${at} prešla iz ${sGen(from)} v ${sAcc(to)}. Po tvoji uri rojstva je tvoje lunino znamenje ${sign}.`,
  sunChanged: (from, to, at) => `Tudi Sonce je ta dan zamenjalo znamenje, ob ${at} je iz ${sGen(from)} prešlo v ${sAcc(to)}. Brez ure rojstva je tvoje lahko katero koli od obeh.`,
  zone: (zone) => `Kraj ni vpisan, zato dan beremo v časovnem pasu tvoje naprave (${zone}).`,
  noTime: "Ure rojstva ni, zato so planeti postavljeni na poldne, brez ascendenta in hiš.",
  noPlace: "Dodaj kraj rojstva, da dobiš ascendent in hiše.",
  retro: "retrogradno",
  moreAbout: (sign) => `Več o znamenju ${sign}`,
  startTitle: "Želiš podrobnejše branje?", startText: "Osebno branje poveže tvojo karto z ostalimi deli tvojega profila.", startCta: "Začni osebno branje",
};
