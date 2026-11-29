import type { Nav } from "../en/nav";

export const nav: Nav = {
  aria: { utility: "Jezik in račun", quick: "Hitra dejanja", tabs: "Glavni deli" },
  more: "Več", menu: "Meni", close: "Zapri", account: "Račun", language: "Jezik",
  start: "Začni test", login: "Prijava", profile: "Moj profil",
  tabs: { horoscope: "Horoskop", tests: "Testi", match: "Ujemanje", numbers: "Števila" },
  trust: [
    { icon: "🔒", text: "Privzeto zasebno", href: "/privacy/" },
    { icon: "✦", text: "Brezplačna uporaba", href: "/promise/" },
    { icon: "↺", text: "Brez računa", href: "/promise/" },
  ],
  trustLabel: "Naša obljuba tebi",
  method: "Kako to merimo",
  today: { label: "Moj dan", desc: "Tvoje nebo, karta in vprašanje za danes" },
  horoscope: { label: "Dnevni horoskop", desc: "Vseh dvanajst znamenj, po današnjem nebu" },
  pricing: { label: "Cene", desc: "Zaenkrat je vse brezplačno" },
  groups: {
    astrology: {
      label: "Horoskop", linksTitle: "Horoskopi, znamenja in kalkulatorji",
      items: [
        { href: "/weekly-horoscope/", icon: "sun", title: "Tedenski horoskop", desc: "Tvojih naslednjih sedem dni, znamenje za znamenjem" },
        { href: "/monthly-horoscope/", icon: "moon", title: "Mesečni horoskop", desc: "Mesec pred nami za vseh dvanajst znamenj" },
        { href: "/horoscope-2027/", icon: "eye", title: "Horoskop 2027", desc: "Velike teme leta, po znamenjih" },
        { href: "/zodiac/", icon: "explorer", title: "Horoskopska znamenja", desc: "Datumi, lastnosti, ljubezen in delo za vsako znamenje" },
        { href: "/birth-chart/", icon: "chart", title: "Izračun rojstne karte", desc: "Planeti in hiše iz tvojih podatkov o rojstvu" },
        { href: "/rising-sign/", icon: "yinyang", title: "Izračun ascendenta", desc: "Poišči svoj ascendent po uri in kraju" },
        { href: "/moon-sign/", icon: "moon", title: "Izračun luninega znamenja", desc: "Kje je bila Luna ob tvojem rojstvu" },
        { href: "/moon-calendar/", icon: "moon", title: "Lunin koledar", desc: "Mlaji, ščipi in vse lunine mene" },
        { href: "/mercury-retrograde/", icon: "vedic", title: "Retrogradni Merkur", desc: "Datumi in kaj pomenijo" },
      ],
    },
    tests: {
      label: "Testi",
      allHref: "/quizzes/", allTitle: "Vsi testi", allDesc: "Izberi enega, vsak traja največ tri minute",
      play: { href: "/play/", title: "Zrcalne igre", desc: "Vedenje, ne samoocena: tveganje, zaupanje, potrpežljivost, zbranost" },
      deep: { href: "/deep/", title: "Poglobljeno branje", desc: "Težke izbire in prvi odzivi, prilagodi se tebi" },
    },
    bonds: {
      label: "Združljivost",
      items: [
        { href: "/sign-compatibility/", icon: "bond", title: "Ujemanje znamenj", desc: "Kako se ujemata kateri koli dve znamenji" },
        { href: "/match/", icon: "care", title: "Primerjaj dve osebi", desc: "Po datumih rojstva, s predlogi, kaj poskusiti" },
        { href: "/bond/", icon: "attachment", title: "Preverba odnosa", desc: "Vsak po deset vprašanj, odgovarjata skupaj" },
      ],
    },
    numerology: {
      label: "Numerologija",
      items: [
        { href: "/numerology/", icon: "number", title: "Numerologija", desc: "Angelske številke, življenjska pot in kalkulatorji" },
        { href: "/numerology/angel-numbers/", icon: "eye", title: "Angelske številke", desc: "Kaj lahko pomenijo številke, ki se ponavljajo" },
        { href: "/numerology/calculator/life-path/", icon: "yinyang", title: "Izračun življenjske poti", desc: "Tvoje število iz datuma rojstva" },
        { href: "/numerology/life-path/", icon: "sun", title: "Števila življenjske poti", desc: "Kaj pomeni posamezno število" },
        { href: "/numerology/mirror-hours/", icon: "moon", title: "Zrcalne ure", desc: "Ko se ti 11:11 in 22:22 kar naprej prikazujeta" },
        { href: "/numerology/compatibility/", icon: "bond", title: "Združljivost števil", desc: "Kako se ujemata dve življenjski poti" },
      ],
    },
    me: {
      label: "Moj profil",
      items: [
        { href: "/me/", icon: "sun", title: "Moj profil", desc: "Znamenja, števila in rezultati na enem mestu" },
        { href: "/today/", icon: "moon", title: "Moj dan", desc: "Tvoje nebo, karta in vprašanje za danes" },
        { href: "/book/", icon: "eye", title: "Knjiga o tebi", desc: "Tvoje osebno branje, poglavje za poglavjem" },
        { href: "/chart/", icon: "chart", title: "Rojstna karta", desc: "Celotno kolo s planeti in hišami" },
        { href: "/people/", icon: "care", title: "Ljudje", desc: "Shranjene osebe, pripravljene na primerjavo" },
        { href: "/account/", icon: "yinyang", title: "Račun", desc: "Prijava, varnostna kopija in usklajevanje" },
      ],
    },
    more: {
      label: "Več",
      items: [
        { href: "/blog/", icon: "palette", title: "Blog", desc: "Zgodbe o znamenjih, ljubezni in notranjem življenju" },
        { href: "/how-it-works/", icon: "number", title: "Kako deluje", desc: "Kako nastane vsako branje" },
        { href: "/learn/", icon: "eye", title: "Metode in viri", desc: "Izračuni, raziskave in poštenost" },
        { href: "/promise/", icon: "temperament", title: "Naša obljuba", desc: "Jasna pravila, pošteni rezultati" },
      ],
    },
  },
};
