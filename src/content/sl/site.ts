import type { site as En } from "../en/site";
export const site: typeof En = {
  months: ["januar", "februar", "marec", "april", "maj", "junij", "julij", "avgust", "september", "oktober", "november", "december"],
  weekdays: ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"],
  themeOn: "Moje barve: vklopljene", themeOff: "Moje barve: izklopljene", themeHint: "Obarvaj celotno stran s svojo osebno paleto po elementu ali se vrni na privzeti videz.",
  datePicker: { day: "Dan", month: "Mesec", year: "Leto", done: "Končano", placeholder: "Izberi datum", title: "Tvoj datum", timePh: "Izberi uro", hour: "Ura", minute: "Minuta" },
  brand: "Horoscop",
  language: "Jezik", languages: { en: "English", mk: "Македонски", de: "Deutsch", sr: "Srpski", sl: "Slovenščina" },
  hero: { title: ["Poglej sebe in ljudi okoli sebe ", "v novih barvah."], sub: "Dnevni horoskop, kratki osebnostni testi in numerologija, pošteno in na enem mestu.", daily: "Preberi današnji horoskop", perks: ["Brezplačno", "Brez računa", "Testi se začnejo takoj"] },
  footerCols: { astro: "Astrologija", discover: "Testi in orodja", trust: "O nas", chart: "Ustvari svoj profil", quizzes: "Vsi testi", match: "Primerjaj dve osebi", bond: "Preverba odnosa za dva", notes: "Današnja misel po znamenjih", blurb: "Brezplačno, brez računa, in vedno jasno povemo, kaj podpirajo raziskave in kaj je tradicija." },
  tagline: "Pošteno ogledalo zate in za tvoje odnose",
  description: "Brezplačna rojstna karta, dnevni horoskop, osebnostni testi in združljivost za partnerje, prijatelje in družino. Brez računa in brez plačila.",
  footer: {
    privacy: "Zasebnost", terms: "Pogoji uporabe", promise: "Naša obljuba", learn: "Metodologija", credits: "Avtorstvo",
  },
  common: {
    start: "Dodaj datum rojstva", continue: "Nadaljuj", back: "Nazaj", next: "Naprej", save: "Shrani", cancel: "Prekliči", delete: "Izbriši",
    edit: "Uredi", loading: "Nalagam…", share: "Deli kartico", download: "Prenesi sliko", copy: "Kopiraj", copied: "Kopirano!",
    unknownTime: "Ne poznam ure rojstva", optional: "neobvezno", free: "Brezplačno", locked: "Še ni odklenjeno", unlock: "Odkleni",
    minutes: (n: number) => `${n} min`, retake: "Ponovi", you: "Ti",
  },
  /** Share links under public pages (components/share/ShareLinks). */
  shareLinks: { heading: "Pošlji komu", share: "Deli", copy: "Kopiraj povezavo", copied: "Kopirano" },
};
