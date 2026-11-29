import type { ZodiacLang } from "./types";
import { sAcc, sLoc } from "../horoscope/sl-cases";
import { aries } from "./sl/aries";
import { taurus } from "./sl/taurus";
import { gemini } from "./sl/gemini";
import { cancer } from "./sl/cancer";
import { leo } from "./sl/leo";
import { virgo } from "./sl/virgo";
import { libra } from "./sl/libra";
import { scorpio } from "./sl/scorpio";
import { sagittarius } from "./sl/sagittarius";
import { capricorn } from "./sl/capricorn";
import { aquarius } from "./sl/aquarius";
import { pisces } from "./sl/pisces";

export const sl: ZodiacLang = {
  hub: {
    metaTitle: "Horoskopska znamenja: datumi, lastnosti, elementi",
    description: "Vseh 12 horoskopskih znamenj z datumi in elementi, kratek vodnik po ognju, zemlji, zraku in vodi ter kako najdeš svoje znamenje.",
    h1: "Horoskopska znamenja: lastnosti vseh 12 znamenj",
    crumb: "Horoskopska znamenja",
    lead: "Dvanajst znamenj, štirje elementi in trije načini, kako se lotiti stvari. Poišči svoje, potem pa poglej, kaj se skriva za njim.",
    intro: [
      "Zodiak razdeli leto na dvanajst enakih delov in Sonce v vsakem preživi približno mesec dni. Tvoje znamenje pove, v katerem delu je bilo Sonce na dan tvojega rojstva. Zgoraj so vsa znamenja po vrsti, od Ovna do Rib, vsako z datumi in elementom. Vsako ime vodi na celoten profil: značaj, močne in občutljive točke, ljubezen, moški in ženska v znamenju, prijateljstvo, delo in denar ter znamenja, s katerimi gre navadno lažje ali pa zahteva več truda.",
      "Znamenja tu beremo kot ogledalo, kot skupni jezik za razmišljanje o sebi in o ljudeh, ki jih imaš rad. Ne napovedujejo tvojega življenja in ga ne sodijo. Obdrži, kar ti pomaga nekaj bolje razumeti, ostalo pa mirno pusti ob strani.",
    ],
    elementsTitle: "Štirje elementi: kaj žene posamezno znamenje",
    elementsIntro: "Vsako znamenje pripada enemu od štirih elementov, vsak element pa ima tri znamenja, enakomerno razporejena skozi leto. Element pove, od kod znamenje črpa moč in kako se odzove, še preden utegne premisliti.",
    elements: {
      fire: "hitra, topla in ustvarjena za dejanja. Ognjena znamenja mislijo med gibanjem, moč dobivajo iz začetkov in ovenijo, ko se nič ne dogaja.",
      earth: "praktična, potrpežljiva in telesna. Zemeljska znamenja zaupajo temu, kar se da otipati, prešteti in zgraditi, za svoje najboljše delo pa potrebujejo čas in zanesljivost.",
      air: "radovedna, zgovorna in lahkotna. Zračna znamenja vidijo povezave med ljudmi in zamislimi, energijo pa si napolnijo v pogovoru z drugimi.",
      water: "občutljiva, zvesta in z dolgim spominom. Vodna znamenja razpoloženje preberejo, še preden kdo spregovori, in potrebujejo bližino, ki ji lahko zaupajo.",
    },
    modalitiesTitle: "Tri modalnosti: kako se znamenje loti dela",
    modalitiesIntro: "Če element pove, kakšna je energija, modalnost pove, kaj ta energija počne s časom. Vsaka od treh se pojavi štirikrat, enkrat v vsakem elementu, in sledi letnim časom: kardinalna znamenja letni čas odprejo, fiksna držijo njegovo sredino, spremenljiva pa ga prenesejo v naslednjega.",
    modalities: {
      cardinal: "odpirajo letne čase in začenjajo stvari. Premaknejo se prva in pokažejo smer, dokončanje pa včasih prepustijo drugim.",
      fixed: "stojijo na vrhuncu letnega časa in vztrajajo. So zvesta in zdržijo dolgo, prav ta lastnost pa jih naredi tudi zelo težko premakljiva.",
      mutable: "zapirajo letne čase in se prilagajajo. Zlahka spremenijo načrt in povezujejo ljudi, težje pa se ustalijo pri eni sami stvari.",
    },
    more: [
      {
        title: "Zakaj se datumi znamenja lahko premaknejo za dan",
        paras: [
          "Leto nima natanko 365 dni, zato Sonce meje med dvema znamenjema ne doseže vsako leto ob isti uri. Zato so datumi na teh straneh približni in zato revije pogosto natisnejo nekoliko drugačne. Rojstvo blizu prehoda ti ne da mešanega znamenja. Sonce je bilo bodisi še v enem znamenju bodisi že v naslednjem. Rojstna karta z letnico, uro in krajem rojstva pokaže, kje točno.",
        ],
      },
      {
        title: "Sončevo znamenje je šele začetek",
        paras: [
          "Ko te kdo vpraša, v katerem znamenju si, te sprašuje po Soncu. Luna pokaže, kaj čutiš in kaj ti daje občutek varnosti, ascendent pokaže, kako te ljudje doživijo ob prvem srečanju, drugi planeti pa dodajo vsak svojo temo. Zato sta si lahko dva Kozoroga tako zelo različna. Če ti kakšen opis sploh ne sede, je odgovor najbrž v teh drugih plasteh, izračun ascendenta in luninega znamenja pa ti jih pokaže v nekaj minutah.",
        ],
      },
    ],
    faq: [
      ["Katera so horoskopska znamenja po vrsti?", "Oven, Bik, Dvojčka, Rak, Lev, Devica, Tehtnica, Škorpijon, Strelec, Kozorog, Vodnar in Ribi. Vrstni red se začne z Ovnom, ker Sonce v to znamenje vstopi ob pomladnem enakonočju na severni polobli, kar je tradicionalni začetek astrološkega leta."],
      ["Kako najdem svoje horoskopsko znamenje?", "Poišči svoj rojstni dan na seznamu na vrhu strani. To je tvoje sončevo znamenje, in prav to večina ljudi misli, ko reče „moje znamenje“. Če rojstni dan pade točno na prehod med dvema znamenjema, vnesi letnico, uro in kraj rojstva v izračun rojstne karte."],
      ["Ali je Kačenosec 13. znamenje?", "Kačenosec je resnično ozvezdje in Sonce gre vsako leto tudi skozenj. Zahodna astrologija pa uporablja tropski zodiak, ki leto razdeli na dvanajst enakih delov, vezanih na letne čase in ne na ozvezdja. Znamenje in ozvezdje sta dve različni stvari, zato tvoje znamenje ostane isto."],
      ["Kakšna je razlika med sončevim znamenjem in ascendentom?", "Sončevo znamenje je odvisno od datuma rojstva in opisuje tvoje jedro. Ascendent je odvisen od natančne ure in kraja rojstva ter opisuje prvi vtis, ki ga pustiš, in to, kako se lotevaš novega. Lahko sta v povsem različnih znamenjih."],
      ["Katera znamenja se dobro ujemajo?", "Znamenja istega elementa se navadno najlažje najdejo, ogenj in zrak ter zemlja in voda pa si pogosto pomagajo naprej. Več trenja je navadno med znamenji, ki so tri mesta narazen, in tudi to trenje je lahko koristno. Naše strani o združljivosti vsak par obravnavajo posebej."],
      ["Ali znamenje določa moj značaj?", "Ne. Znamenje je podoba, s katero lahko razmišljaš, ne pa znanstveni opis človeka. Družina, izkušnje in odločitve te oblikujejo veliko bolj. Mnogi uporabljajo astrologijo, ker jim da lažji način za pogovor o sebi, in v tem duhu jo ponujamo tudi mi."],
    ],
  },
  labels: {
    to: "do",
    factsTitle: (name) => `${name} na kratko`,
    dates: "Datumi",
    element: "Element",
    modality: "Modalnost",
    ruler: "Vladajoči planet",
    opposite: "Nasprotno znamenje",
    traditional: "tradicionalni",
    modern: "sodobni",
    bestMatch: "Najboljše ujemanje",
    hardestMatch: "Najzahtevnejše ujemanje",
    profileLink: (name) => `Vse o ${sLoc(name)}`,
    daily: (name) => `Dnevni horoskop za ${sAcc(name)}`,
    weekly: (name) => `Tedenski horoskop za ${sAcc(name)}`,
    monthly: (name) => `Mesečni horoskop za ${sAcc(name)}`,
    yearly: (name) => `Horoskop 2027 za ${sAcc(name)}`,
    compatHub: "Združljivost znamenj",
    compatHubSub: "Vsak par v zodiaku",
    dailyHub: "Dnevni horoskop",
    dailyHubSub: "Vsak dan za vsako znamenje",
    rising: "Izračun ascendenta",
    risingSub: "Kako te vidijo drugi",
    moon: "Izračun luninega znamenja",
    moonSub: "Kaj ti daje občutek varnosti",
    chart: "Rojstna karta",
    chartSub: "Vsi planeti na dan tvojega rojstva",
    numerology: "Numerologija",
    numerologySub: "Življenjska pot, osebno leto, angelske številke",
  },
  signs: { aries, taurus, gemini, cancer, leo, virgo, libra, scorpio, sagittarius, capricorn, aquarius, pisces },
};
