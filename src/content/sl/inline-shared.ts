/**
 * Slovenian entries for shared multi-locale files that hold their `sr` entry inline. Each key below names the file and the
 * object in it; the value has exactly the shape of that file's `sr` entry, so wiring the locale in means adding `sl: …` next
 * to `sr` there (or importing from here). Nothing in this file is read yet.
 */
import type { PricingText } from "@/components/pricing/text";
import type { InviteCopy } from "@/lib/invite-copy";
import { sLoc } from "@/content/horoscope/sl-cases";

/** src/components/pricing/text.ts: `export const sl: PricingText`, then add `sl` to pricingText(). */
export const pricing: PricingText = {
  meta: { title: "Cene: zaenkrat je vse brezplačno", description: "Vsak test, horoskop, rojstna karta in poročilo o združljivosti na Horoscopu je zdaj brezplačen. Brez kartice. Tukaj je, kaj bi lahko stalo pozneje." },
  eyebrow: "Cene", title: ["Zaenkrat je vse ", "brezplačno"], sub: "Danes ni ničesar za kupiti in nobene kartice za vpis.",
  free: { name: "Brezplačno", line: "Vse na strani, že danes",
    features: ["Vsi testi s celotnimi rezultati", "Poglobljeno branje in Zrcalne igre", "Rojstna karta, kitajski horoskop in numerologija", "Dnevni, tedenski in mesečni horoskopi", "Združljivost za kateri koli dve osebi", "Preverba odnosa za dva", "Knjiga o tebi", "Izvoz v PDF"],
    note: "Testi takoj pokažejo kratek predogled. Ime in e-poštni naslov odpreta celoten rezultat, enkrat na napravo." },
  later: { eyebrow: "Morda pozneje", title: "Kaj bi lahko stalo pozneje", sub: "Načrtujemo neobvezne plačljive dodatke, datuma pa še ni. To so cene, ki jih imamo v mislih. Lahko se spremenijo, in nič od tega danes ni naprodaj.", planned: "V načrtu",
    perMonth: "/ mesec", orYear: (p) => `ali ${p} na leto`, once: "enkratno",
    plus: { name: "Plus", line: "Osebna branja, vsak dan" },
    items: {
      match: { name: "Združljivost v PDF", line: "Vajino ujemanje, pripravljeno za tisk" },
      year: { name: "Leto pred tabo 2027", line: "Mesec za mesecem, zate" },
      deep: { name: "Poročilo Poglobljenega branja", line: "Tvoj celoten notranji portret" },
    } },
  cta: "Začni test",
  faq: { eyebrow: "Vprašanja", title: "Dobro je vedeti", items: [
    ["Ali potrebujem kartico ali naročnino?", "Ne. Trenutno ni ničesar za plačati in na strani ni obrazca za kartico, zato se nič ne more podaljšati ali zaračunati."],
    ["Kaj ostane brezplačno?", "Vsak test s celotnim rezultatom, tvoja osnovna karta, osnovna ocena združljivosti in dnevni horoskop za tvoje znamenje."],
    ["Kdaj se začnejo plačljivi dodatki?", "Datuma nimamo. Preden bo kar koli stalo, bo cena najprej objavljena na tej strani."],
    ["Ali ostane moje, kar že imam?", "Da. Tvoj profil in rezultati ostanejo tvoji, karkoli bomo dodali pozneje."],
    ["V katerih jezikih?", "Stran je v slovenščini, angleščini, makedonščini, nemščini in srbščini. Jezik lahko kadar koli zamenjaš z zastavico na vrhu."],
    ["Ali bodo cene vključevale DDV?", "Da. Ko bodo plačljivi dodatki na voljo, bo cena, ki jo vidiš, tudi cena, ki jo plačaš, v evrih."],
  ] },
  bottom: { title: "Začni s testom", sub: "Brezplačno je, traja nekaj minut in ne potrebuješ računa." },
};

/** src/lib/invite-copy.ts: `const sl: InviteCopy`, then add `sl` to inviteCopy(). Uses sLoc from sl-cases instead of sr-cases. */
export const invite: InviteCopy = {
  card: {
    eyebrow: "Tvoje nebo danes",
    title: "Tvoja kartica neba",
    desc: "Današnje nebo, narejeno zate.",
    story: "Zgodba", square: "Kvadrat",
    share: "Deli", making: "Pripravljam…", saved: "Shranjeno med fotografije", done: "Deljeno",
    sun: (s: string) => `Sonce v ${sLoc(s)}`, moon: (s: string) => `Luna v ${sLoc(s)}`,
    day: (n: number) => `${n}. dan`, lit: (n: number) => `${n} % osvetljeno`,
    scan: "Skeniraj in poglej svoje nebo",
  },
  invite: {
    title: "Povabi prijatelja",
    desc: "Ko odpre povezavo, vidita vajino ujemanje.",
    share: "Deli mojo povezavo", copy: "Kopiraj", copied: "Kopirano",
    shareText: (n: string) => `${n} želi videti, kako se ujemata. Traja minuto:`,
    shareTitle: "Kako se ujemava?",
    joined: "Prijave prek tvoje povezave",
    seeMatch: "Poglej ujemanje",
    noneYet: "Še nihče. Pošlji jo nekomu, ki te zanima.",
    loading: "Odpiramo tvoje povabilo…",
    notFound: "Ta povezava za povabilo ne deluje več. Prosi za novo.",
    home: "Nazaj na začetek",
    eyebrow: "Osebno povabilo",
    headA: (n: string) => `${n} želi videti, `, headB: "kako se ujemata",
    sub: "Dodaj datum rojstva in Horoscop primerja vajini karti.",
    their: (s: string) => `Sonce v ${sLoc(s)}`,
    asMe: (n: string) => `Poglej najino ujemanje kot ${n}`,
    formTitle: "Tvoji podatki o rojstvu",
    submit: "Pokaži najino ujemanje",
    privacy: (n: string) => `Oseba ${n} bo videla tvoje ime in podatke o rojstvu, da imata enako primerjavo.`,
    working: "Beremo obe karti…",
    resultEyebrow: "Vajino ujemanje",
    resultTitle: (a: string, b: string) => `${a} in ${b}`,
    resultSent: (n: string) => `Vidi ga lahko tudi ${n}.`,
    resonance: "Resonanca", spark: "Iskra",
    full: "Preberi celotno Zgodbo o odnosu",
    join: "Ustvari račun",
    self: "To je tvoja povezava. Deli jo s prijateljem.",
    error: "Nekaj je šlo narobe. Poskusi znova.",
  },
};

/**
 * src/emails/templates.ts: the `sl` entry of T (add "sl" to EmailLang). The sign-in subject is `emailCodeSubject` below
 * (the `inline.codeSubject` branch in renderEmail, also in sl/inline.ts). Example names (Elena, Marko) stay as in every locale.
 */
export const emailCodeSubject = "Tvoja koda za Horoscop: {{ .Token }}";
export const emails = {
  names: { code: "Koda za prijavo", welcome: "Dobrodošlica", daily: "Dnevni horoskop", weekly: "Tedenske novice", report: "Poročilo o združljivosti je pripravljeno", bond: "Opomnik za Preverbo odnosa" },
  footer: "To e-sporočilo prejemaš, ker imaš račun na Horoscopu.", unsubscribe: "Odjava", prefs: "Nastavitve e-pošte", privacy: "Zasebnost",
  code: { pre: "Tvoja koda za Horoscop je v sporočilu. Velja 1 uro.", title: "Tvoja koda za prijavo", lead: "Vpiši ali prilepi to kodo na strani za prijavo. Velja eno uro.", or: "Ali odpri to povezavo na isti napravi:", btn: "Prijavi se v Horoscop", ignore: "Ta zahteva ni od tebe? To e-sporočilo lahko prezreš. Brez kode se nihče ne more prijaviti." },
  welcome: { pre: "Tvoje nebo je pripravljeno. Tukaj je, kje začeti.", title: "Dobrodošla na Horoscopu, Elena", lead: "Si med našimi prvimi preizkuševalci in res nas veseli, da si tu. Tvoj profil, branja in primerjave te zdaj spremljajo na vsaki napravi.", steps: ["Odpri Knjigo o tebi, svoje osebno branje v 11 poglavjih", "Reši enega od 7 brezplačnih testov in odkleni globlje plasti", "Dodaj osebo, ki ti je pomembna, in preberi vajino Zgodbo o odnosu"], btn: "Odpri moj profil", ps: "P.S. Na to e-sporočilo lahko odgovoriš kadar koli. Vsako sporočilo prebere resničen človek." },
  daily: { pre: "Tehtnica · Luna v Ribah · mehak dan za iskrene pogovore", title: "Ponedeljek, 12. oktober", sign: "Tehtnica", moon: "Luna v Ribah, naraščajoči srp", body: "Mehak dan. Luna v vodnem znamenju olajša, da izrečeš tisto, kar že ves teden obhodiš po ovinkih. Povej preprosto, nato poslušaj dlje, kot se ti zdi naravno.", focus: "Poudarek", focusText: "En iskren pogovor", card: "Karta dneva", cardText: "Zvezda: upanje, ki pride iz skrbi zase", journal: "Vprašanje za dnevnik", journalText: "Za kaj želim prositi, če vem, da bo odgovor da?", btn: "Preberi dan v aplikaciji" },
  weekly: { pre: "Teden pred tabo: Merkur se upočasni, Venera se ogreje", title: "Tvoj teden, od 12. do 18. oktobra", lead: "Tri stvari na nebu ta teden, s preprostimi besedami.", items: [["Merkur se upočasni", "Pred četrtkom še enkrat preveri načrte in sporočila. Stari pogovori se lahko vrnejo po boljši konec."], ["Venera vstopi v Škorpijona", "Ljubezen postane globlja in bolj zasebna. Dober teden, da se pogovorita o tem, kar si res želita."], ["Prvi krajec, četrtek", "Spodbuda, da nadaljuješ tisto, kar se je začelo ob mlaju."]], tip: "Za Tehtnico", tipText: "Ta teden enkrat reci ne, prijazno in brez dolgega opravičevanja. Opazi, koliko energije ti to vrne.", btn: "Poglej moj teden" },
  report: { pre: "Vajina Zgodba o odnosu z Markom je pripravljena za branje", title: "Vajina Zgodba o odnosu je pripravljena", lead: "Tebe in Marka smo prebrali skozi 14 leč: zvezde, števila, elemente in psihologijo, ki zdrži.", score: "Skupna harmonija", bondType: "Vrsta odnosa", bondTypeText: "Graditelja: stanovitna, zvesta, počasna na začetku in težko omajana", strength: "Vajina najmočnejša leča", strengthText: "Stili skrbi: drug drugemu dajeta točno tisto, kar drugi potrebuje", btn: "Preberi najino Zgodbo o odnosu" },
  bond: { pre: "Tri minute, deset vprašanj, en iskren pregled", title: "Čas je za vajino Preverbo odnosa", lead: "Od vajine zadnje Preverbe odnosa z Markom je minil mesec. Vsak po osem kratkih vprašanj, na enem telefonu, približno tri minute.", why: "Pari, ki se redno preverjajo, opazijo drobne stvari, preden zrastejo. Zadnjič je bilo vajino najmočnejše področje zaupanje, paziti pa velja na počitek.", btn: "Začni Preverbo odnosa", later: "Ne zdaj? Opomnili te bomo čez teden dni." },
} as const;

/** src/components/ExportPdf.tsx: the `sl` row of T. */
export const exportPdf = { btn: "Izvozi PDF", pick: "Jezik PDF-ja", name: "Slovenščina" };

/** src/components/premium/Checkout.tsx: the `sl` row of COUNTRY_LABEL. (The session times placeholder is inline.timesPlaceholder in sl/inline.ts.) */
export const checkoutCountries = { MK: "Severna Makedonija", SI: "Slovenija", EU: "Druga država EU", XX: "Zunaj EU" };

/** src/app/global-not-found.tsx: the `sl` row of T. The `pick` script regex and its localStorage check also need "sl", and a <Block l="sl" /> plus its CSS selector. */
export const notFound = { eye: "Napaka 404", h: ["Te strani ni ", "na našem nebu"], p: "Povezava je morda stara ali napačno vpisana. Vse drugo je tam, kjer je bilo.", home: "Nazaj na začetek", today: "Današnje nebo" } as const;

/** src/app/[lang]/credits/page.tsx: the `sl` row of T. */
export const credits = {
  title: "Avtorstvo", images: "Posnetki vesolja",
  imagesNote: "Iz knjižnice slik in videov NASA. Gradivo ESA/Hubble in ESA/Webb je objavljeno pod licenco CC BY 4.0. Slike so pomanjšane in pretvorjene v WebP. To ne pomeni, da NASA, ESA, CSA ali STScI podpirajo to stran.",
  id: "Oznaka vira", art: "Izvirne ilustracije",
  artText: "Ilustracije znamenj, emblemi, zodiakalno kolo, podobe Lune, prikaz avre, logotip in okraski so izvirna dela, narejena za Horoscop.",
  data: "Podatki in pisave",
  dataText: ["Podatki o krajih © GeoNames, pod licenco CC BY 4.0 (geonames.org).", "Pisave: Cormorant Garamond, Unbounded in Inter (SIL Open Font License).", "Postavke o osebnosti iz International Personality Item Pool (javna last)."],
};

/** src/app/[lang]/invite/page.tsx: the `sl` row of COPY. */
export const invitePage = { title: "Kako se ujemava?", description: "Osebno povabilo: primerjajta svoji rojstni karti." };

/** src/content/home-meta.ts: the `sl` row of HOME_META (title 54 characters, description 156). Check it against the meta of src/app/sl/page.tsx when wiring. */
export const homeMeta = {
  title: "Horoscop: dnevni horoskop, rojstna karta, numerologija",
  description: "Tvoj dnevni horoskop za vseh 12 znamenj, rojstna karta iz pravih položajev planetov, angelske številke, življenjska pot in združljivost. Pošteno in zastonj.",
};

/**
 * supabase/functions/_shared/lead-email.ts: the `sl` name of each test in TESTS, and the `sl` entry of TEXT.
 * Deno runs that file without a build step and cannot import from here, so copy the values in.
 */
export const leadTests: Record<string, string> = {
  "big-five": "Velikih pet",
  "big-five-long": "Velikih pet, celotna različica",
  attachment: "Stil navezanosti",
  nine: "Devet motivacij",
  care: "Stili skrbi",
  shadow: "Senca in svetloba",
  dosha: "Tip telesa",
  explorer: "Samodejni pilot ali raziskovalec",
  "four-letter": "Tip s štirimi črkami",
};
export const leadEmail = {
  subject: "Tvoja pot nazaj na Horoscop",
  pre: "Tvoji rezultati ostanejo na tej napravi. Tako prideš nazaj do njih.",
  hello: (n: string | null) => (n ? `Živijo, ${n}!` : "Živijo!"),
  lead: "Hvala, ker preizkušaš Horoscop.",
  leadTest: (t: string) => `Hvala za test „${t}“ na Horoscopu.`,
  device: "Tvoji rezultati ostanejo na tej napravi. V tem e-sporočilu jih ni, tvojih odgovorov pa nikoli ne vidimo.",
  openHint: "Povezavo odpri v istem brskalniku, v katerem je bil rešen test.",
  open: "Odpri moje rezultate", test: "Nazaj na test", tests: "Poglej vse teste",
  confirmTitle: "En klik za novice",
  confirmText: "Polje za občasne novice s Horoscopa je označeno. Potrdi, da je to tvoja izbira. Brez tega klika ti ne pošiljamo novic, tvoji rezultati pa od tega v nobenem primeru niso odvisni. Povezava velja 30 dni.",
  confirm: "Da, pošiljajte mi novice",
  notYou: "Ta zahteva ni od tebe? Potem je nekdo po pomoti vpisal tvoj naslov. To e-sporočilo lahko prezreš.",
  footer: "To e-sporočilo prejemaš, ker je bil ta naslov vpisan na horoscop.si.",
  unsubscribe: "Odjava", privacy: "Zasebnost",
};
