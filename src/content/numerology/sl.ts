import type { NumContent } from "./en";
import { chars } from "./sl-chars";
import { angel } from "./sl-angel";
import { years, karmic, explain as explain1 } from "./sl-more";
import { explain2 } from "./sl-p2";
import { days, p3, explain3 } from "./sl-p3";
const explain = { ...explain1, ...explain2, ...explain3 };

/** The title and meta functions give the page h1 and a fallback. Search snippets per page live in ./snippets/sl.ts, as in English, so there is no sl-seo.ts. */
const ui: NumContent["ui"] = {
  section: "Numerologija",
  crumbHome: "Domov",
  angelHub: "Angelske številke", lifePathHub: "Življenjska pot", yearHub: "Osebno leto", calcHub: "Kalkulatorji", karmicHub: "Karmični dolg", masterHub: "Mojstrska števila",
  angelTitle: (n) => `Angelska številka ${n}: pomen v ljubezni in življenju`,
  angelMeta: (n, tag) => `Kaj pomeni ${n}, ko jo vedno znova vidiš: ${tag.toLowerCase()}. Ljubezen, delo, kaj storiti in pogosta vprašanja o tej številki.`,
  lifePathTitle: (n) => `Življenjska pot ${n}: pomen, ljubezen in delo`,
  lifePathMeta: (n, name) => `Življenjska pot ${n}, ${name}: značaj, močne plati, senca, ljubezen, delo in vprašanja, ki si jih je vredno zastaviti.`,
  yearTitle: (n) => `Osebno leto ${n}: kaj leto zahteva od tebe`,
  yearMeta: (n) => `Osebno leto ${n} v numerologiji: teme leta, ljubezen, delo, zdravje in kako meseci običajno tečejo od januarja do decembra.`,
  number: "Število", digits: "Števke v številu", digitsSum: (sum, root) => `Vsota je ${sum}, kar se zmanjša na ${root}.`,
  sec: { mood: "Razpoloženje leta", scene: "Kje jo lahko opaziš", meaning: "Kaj pomeni", love: "V ljubezni", work: "Delo in denar", act: "Kaj storiti zdaj", why: "Zakaj se vedno znova pojavlja", questions: "Vprašanja za razmislek", faq: "Pogosta vprašanja", story: "Značaj", gifts: "Darovi", money: "Denar", shadow: "Senca", week: "Kako je videti v enem tednu", growth: "Rast", practices: "Vaje", strengths: "Močne plati", shadows: "Pazi na", focus: "Poudarek", caution: "Previdno pri", months: "Kako teče leto", body: "Energija in zdravje", close: "Do konca leta", related: "Sorodna števila", explore: "Razišči naprej", also: "Še več angelskih številk" },
  faq: {
    angelMean: (n) => `Kaj pomeni številka ${n}?`, angelLove: (n) => `Kaj pomeni ${n} v ljubezni?`, angelDo: (n) => `Kaj naj naredim, ko vidim ${n}?`, angelWhy: (n) => `Zakaj vedno znova vidim ${n}?`,
    lpMean: (n) => `Kaj pomeni življenjska pot ${n}?`, lpLove: (n) => `S kom se ujema življenjska pot ${n}?`, lpWork: (n) => `Kateri poklici ustrezajo življenjski poti ${n}?`, lpCalc: (n) => `Kako vem, ali je moja življenjska pot ${n}?`,
    lpCalcA: "Zmanjšaj mesec, dan in leto rojstva, jih seštej in zmanjšaj še vsoto, pri čemer 11, 22 in 33 ostanejo. Brezplačni kalkulator pokaže vsak korak.",
    yrMean: (n) => `Kaj je osebno leto ${n}?`, yrCalc: "Kako najdem svoje osebno leto?", yrCalcA: "Mesec in dan rojstva seštej s tekočim letom, nato vsoto zmanjšaj na eno števko. Kalkulator to naredi namesto tebe.",
  },
  calc: {
    birth: "Datum rojstva", name: "Polno ime", namePh: "npr. Ana Kovačič", year: "Leto", go: "Izračunaj", invalid: "Vnesi veljaven datum.", nameInvalid: "Ime vnesi s črkami.",
    lifePath: "Tvoja življenjska pot", expression: "Število izraza", soul: "Število duše", personality: "Število osebnosti", personalYear: (y) => `Tvoje osebno leto za ${y}.`,
    read: "Preberi", steps: "Kako se izračuna", tryLife: "Kalkulator življenjske poti", tryName: "Kalkulator imena", private: "Izračuna se na tvoji napravi, nič se ne shrani.",
  },
  pickNumber: "Izberi število", lifePathShort: (n) => `Življenjska pot ${n}`, yearShort: (n) => `Leto ${n}`,
  prev: "Prejšnje", next: "Naslednje", allAngel: "Vse angelske številke", allLife: "Vse življenjske poti", calcCta: "Poišči svoje število", calcCtaSub: "Brezplačno, v desetih sekundah.",
  readFull: "Preberi več", see: "Odpri",
  homeEyebrow: "Numerologija", homeTitle: "Kaj povedo tvoja števila", homeSub: "Angelske številke, življenjska pot in brezplačni kalkulatorji.",
  navTitle: "Numerologija", navDesc: "Angelske številke, življenjska pot, kalkulatorji",
  method: "Numerologija je izročilo za razmislek, ne znanost. Beri jo kot ogledalo.",
};

export const numerology: NumContent = { ui, chars, angel, years, karmic, explain, days, p3 };
