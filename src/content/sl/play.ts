import type { PlayContent, DimText } from "../en/play";
import type { PlayDim, PlayFlag, PlayGameId, Emotion, CareMove } from "@/engine/play";
import { plural } from "@/content/horoscope/sl-cases";

const dims: Record<PlayDim, DimText> = {
  risk: {
    name: "Nagnjenost k tveganju", poles: ["Previdno", "Drzno"], word: { low: "previdnost", high: "drznost" },
    text: {
      low: "Vedno znova izbereš kamnito pot. Varno ti je ljubše od bleščečega: raje nabiraš majhne, zanesljive zvezde, namesto da vse staviš na steklo. Ljudje ti zaupajo načrt, ker vnaprej razmisliš, kako globoko je mogoče pasti.",
      mid: "Izbire mešaš: malo vrvi, malo kamna, kdaj pa kdaj steklo, ko se ti trenutek zdi pravi. Vsakič pretehtaš nagrado proti padcu, in to je dobra navada. Tveganja ne potrebuješ za občutek, da živiš, a se mu tudi ne izogibaš.",
      high: "Greš na steklo. Večje zvezde, večji padec, ti pa ga še vedno izbereš. Všeč ti je vznemirjenje prave stave in se učiš s poskusi. Le občasno preveri, ali so se tudi drugi na mostu strinjali z isto vožnjo.",
    },
    up: "Po odgovorih zveniš bolj previdno, kot igraš: na mostovih greš drzno.",
    down: "Po odgovorih zveniš bolj pogumno, kot igraš: na mostovih izbiraš varno pot.",
    said: "Iz testa Velikih pet: odprtost in vestnost.",
  },
  resilience: {
    name: "Okrevanje", poles: ["Pretreseno", "Odporno"], word: { low: "občutljivost po padcu", high: "hitro okrevanje" },
    text: {
      low: "Padec te ne izpusti zlahka. Ko most poči, upočasniš ali preideš na najbolj varno pot, in to je zelo človeški način, da se zaščitiš. Dobro je, da to veš o sebi: po neuspehu si vzemi trenutek, preden se odločiš, kaj pomeni.",
      mid: "Padec te malo upočasni, potem nadaljuješ. Vzameš si trenutek, se prilagodiš in znova stopiš na most. Ta premor je koristen: iz razpoke se učiš, ne pustiš pa ji, da bi izbirala namesto tebe.",
      high: "Padeš in se takoj vrneš, pogosto na isti most. Neuspehe zabeležiš, a te ne vodijo. To je moč pod pritiskom. Pazi samo na eno: ljudje okoli tebe morda potrebujejo dlje, da si opomorejo.",
    },
    up: "Po odgovorih te neuspehi pretresejo, po padcu pa se takoj vrneš na most.",
    down: "Po odgovorih pritisk zlahka preneseš, padec pa te v igri očitno upočasni.",
    said: "Iz testa Velikih pet: čustvena občutljivost.",
  },
  read: {
    name: "Branje obrazov", poles: ["Spregleda znake", "Bere obraze"], word: { low: "pozornost na besede", high: "oko za obraze" },
    text: {
      low: "Bliske je težko ujeti, posebno tiste subtilne. Mnogi bolje berejo besede kot obraze, in to je čisto v redu. V življenju preprosto „kako si, zares?“ zapolni tisto, kar hiter pogled spregleda.",
      mid: "Ujameš jasne izraze in del subtilnih. Opaziš več, kot misliš, najbolj takrat, ko je čustvo močno. Tihi izrazi (stisnjena čeljust, napol nasmeh) so naslednja plast, ki se je lahko naučiš.",
      high: "Ujameš celo mikroizraze, ki trajajo pol sekunde. Čustvo vidiš, preden je izrečeno, zato si dobra družba v težkih trenutkih. Zapomni si, da je branje vseeno ugibanje: nežno preveri, preden se odzoveš.",
    },
    up: "", down: "", said: "",
  },
  empathy: {
    name: "Sočutje", poles: ["Praktično", "Sočutno"], word: { low: "praktičnost", high: "sočutje" },
    text: {
      low: "Ko se prijatelj muči, sežeš po rešitvah ali po spremembi vzdušja. Tudi to je skrb: želiš, da bolečina preneha. A včasih ljudje najprej želijo, da jih kdo sliši, šele potem, da jim pomaga. Poskusi najprej poimenovati, kar čutijo, rešitev pa ponudi pozneje.",
      mid: "Izmenjuješ poslušanje in pomoč. Včasih poimenuješ čustvo, včasih greš naravnost k rešitvi. Nagon ti veleva, da pomagaš, kakor koli gre, naučiš pa se lahko, kaj kdo potrebuje.",
      high: "Ljudi sprejmeš tam, kjer so: poimenuješ čustvo in ostaneš ob njem, preden kar koli popravljaš. Zato se ljudje ob tebi počutijo varne. Pusti malo prostora tudi zase, da ne nosiš tujih neviht.",
    },
    up: "Po odgovorih zveniš bolj razumsko, kot igraš: v igri greš naravnost k čustvu.",
    down: "Po odgovorih zveniš topleje, kot igraš: v igri pogosteje sežeš po rešitvah kot po čustvih.",
    said: "Iz testa Velikih pet: sprejemljivost.",
  },
  trust: {
    name: "Zaupanje", poles: ["Zadržano", "Odprta roka"], word: { low: "zadržanost", high: "odprta roka" },
    text: {
      low: "Mosu pošiljaš majhne zneske, previdnost pa zraste, ko enkrat zadrži kovance. Svoje varuješ, dokler si kdo ne zasluži več. To te ščiti, lahko pa tudi dobre ljudi drži na razdalji malo dlje, kot je treba.",
      mid: "Mosu daš pošteno priložnost in se prilagodiš, ko gre kaj narobe. Zaupanje pri tebi sledi dokazom: dovolj odprto, da spustiš ljudi blizu, dovolj pozorno, da opaziš vzorec. Po slabem krogu ne zaloputneš vrat.",
      high: "Od začetka pošiljaš velikodušno in tako nadaljuješ, tudi ko Mos enkrat vse zadrži. Zaupanje ponudiš najprej, in večina ljudi odgovori enako. Tiste, ki ne vrnejo, pa si še enkrat oglej, preden jim daš tretjo priložnost.",
    },
    up: "Po odgovorih zveniš bolj zadržano, kot igraš: Mosu zelo zaupaš.",
    down: "Po odgovorih zveniš bolj odprto, kot igraš: ko so kovanci na mizi, umakneš roko.",
    said: "Iz testa stila navezanosti (ali iz sprejemljivosti).",
  },
  fairness: {
    name: "Pravičnost", poles: ["Obdrži več", "Deli na pol"], word: { low: "varovanje svojega", high: "pravičnost" },
    text: {
      low: "Ko si na vrsti, da deliš, obdržiš več kot polovico. Morda se ti zdi kot igra (in res je), morda Mosa vidiš kot tujca. Splača se opaziti, ali enako ravnaš pri pravih dogovorih in ali te to stane nekaj dobre volje.",
      mid: "Deliš, čeprav ne vedno na pol. Pomembna ti je pravičnost, a tudi to, da te nihče ne izigra. Večina ljudi je nekje tukaj.",
      high: "Ko si na vrsti, deliš na pol ali več, tudi ko imaš možnost vse obdržati. Pravičnost ti je pomembna tudi takrat, ko nihče ne gleda, in prav zato te ljudje želijo imeti na svoji strani.",
    },
    up: "V igri deliš bolj pravično, kot pravijo tvoji odgovori.",
    down: "Po odgovorih zveniš bolj radodarno, kot igraš: ko so kovanci tvoji, obdržiš večji del.",
    said: "Iz testa Velikih pet: sprejemljivost.",
  },
  detail: {
    name: "Slog pomnjenja", poles: ["Velika slika", "Drobne podrobnosti"], word: { low: "velika slika", high: "oko za podrobnosti" },
    text: {
      low: "Bolje si zapomniš celoto kot drobna dejstva. Najprej vidiš vzorec: bistvo prostora, tok zgodbe. Poveži se z nekom, ki si zapomni malenkosti, in bosta odlična ekipa.",
      mid: "Oblike in podrobnosti se ti vračajo približno enako. Lahko stopiš korak nazaj in vidiš vzorec, potem pa približaš, ko je pomembno, zato se zlahka učiš na različne načine.",
      high: "Barve, položaji, majhen trikotnik v kotu: vse to si zapomniš. Tvoj spomin ima rad konkretno. To je zlato za delo, ki zahteva natančnost. Občasno stopi korak nazaj in se vprašaj, kaj pove cela slika.",
    },
    up: "", down: "", said: "",
  },
  speed: {
    name: "Tempo", poles: ["Premišljeno", "Hitro"], word: { low: "premišljenost", high: "hitrost" },
    text: {
      low: "Preden odgovoriš, si vzameš čas. Počasi in temeljito je povsem pravi slog: preveriš, preden se zavežeš. V hitrih pogovorih mirno reci „daj mi sekundo“ in si jo vzemi.",
      mid: "Odgovarjaš v enakomernem tempu, hitro, ko veš, počasneje, ko ne veš. To je zdravo ravnovesje med hitrostjo in pozornostjo.",
      high: "Odgovarjaš hitro in večinoma pravilno. Od videnega do odločitve prideš v hipu. Drugi morda potrebujejo trenutek dlje, zato pusti malo prostora, preden zapolniš tišino.",
    },
    up: "", down: "", said: "",
  },
  lead: {
    name: "Vodenje", poles: ["Sledi", "Vodi"], word: { low: "sproščenost", high: "naravno vodenje" },
    text: {
      low: "Druge pustiš govoriti pred sabo in redko zgrabiš odločitev. Všeč ti je, da skupina sama najde pot, zato je s tabo lahko. Če si nečesa močno želiš, se splača to povedati prej.",
      mid: "Včasih glasuješ pred drugimi, včasih počakaš. Vodiš, ko ti je izid pomemben, in se umakneš, ko ni. Tako se zlahka vključiš v skupino.",
      high: "Glasuješ pred drugimi in stopiš naprej, ko se skupina zatakne. Ljudje lahko računajo nate, da stvari spraviš v tek. Pusti prostor tudi tišjim: njihove zamisli so pogosto prav tiste, ki bi ti bile všeč.",
    },
    up: "Po odgovorih zveniš bolj zadržano, kot igraš: v skupini se oglasiš pred drugimi in sprejmeš odločitev.",
    down: "Po odgovorih zveniš bolj družabno, kot igraš: v skupini pustiš, da odločijo drugi.",
    said: "Iz testa Velikih pet: ekstravertnost.",
  },
  conform: {
    name: "Vpliv skupine", poles: ["Neodvisno", "S skupino"], word: { low: "neodvisnost", high: "posluh za skupino" },
    text: {
      low: "Ko cela skupina izbere napačno črto, verjameš svojim očem. Pod pritiskom družbe ostaneš pri svojem. To je dragoceno, posebno ko je cela skupina korak od napake.",
      mid: "Včasih verjameš svojim očem, včasih skupini. To je iskreno: v klasičnih raziskavah Solomona Ascha s črtami večina ljudi vsaj enkrat popusti. Ta vlek čutiš, a mu ne podležeš vedno.",
      high: "Ko vsi drugi izberejo črto, jo pogosto izbereš tudi ti, celo ko ti oči pravijo drugače. Ceniš slogo in dobro bereš vzdušje. Poskusi tole: ko se naslednjič ne strinjaš, to povej enkrat, prijazno, in poglej, kaj se zgodi.",
    },
    up: "Po odgovorih zveniš bolj neodvisno, kot igraš: slediš napačnemu odgovoru skupine.",
    down: "Po odgovorih se bolj držiš pravil kot v igri: tam verjameš svojim očem proti vsej skupini.",
    said: "Iz testa Velikih pet: vestnost in odprtost.",
  },
  patience: {
    name: "Potrpežljivost", poles: ["Zdaj", "Vredno čakanja"], word: { low: "tukaj in zdaj", high: "potrpežljivost" },
    text: {
      low: "V večini krogov takoj vzameš majhno nagrado. Bolje vrabec v roki kot golob na strehi: rad imaš rezultate, ki se jih da otipati. Zato hitro ukrepaš in te je lahko razveseliti. Ko je na mizi nekaj velikega, preštej do deset, preden zgrabiš varno.",
      mid: "Počakaš, ko se ti nagrada zdi vredna, in vzameš hitro, ko se ne zdi. Računaš v glavi, krog za krogom. To je pameten način, kako porabiti svoj čas.",
      high: "Zdržiš do večjega lampijona, tudi pri dolgem čakanju. Čakanje te ne straši, ko je dobitek jasen, in to je tihi motor za varčevanjem, treningom in dolgimi projekti. Le poskrbi, da je čakanje tvoja izbira, ne navada.",
    },
    up: "Po odgovorih zveniš bolj impulzivno, kot igraš: počakaš na večjo nagrado.",
    down: "Po odgovorih zveniš bolj potrpežljivo, kot igraš: ko čas teče, zgrabiš varno.",
    said: "Iz testa Velikih pet: vestnost.",
  },
  control: {
    name: "Osredotočenost", poles: ["Hiter prst", "Mirna roka"], word: { low: "hiter prst", high: "mirna roka" },
    text: {
      low: "Palec ti je hitrejši od zavore: loviš zvezde, pa tudi kak polmesec. Hitrost je dar, prva poteza pa ti pogosto pride pred drugo mislijo. Pri velikih odločitvah namenoma vstavi premor.",
      mid: "Ujameš večino zvezd in izpustiš večino polmesecev. Včasih te ritem potegne v dotik, ki ga ne želiš. Povsem običajno, in znak, da ti zavore delujejo, ko je treba.",
      high: "Dotikaš se zvezd in pri polmesecu obstaneš, vedno znova. Zavore imaš dobre: navado lahko ustaviš na pol poti. Zato ohraniš mir v razgretem pogovoru. Spontanost ti še vedno ni prepovedana.",
    },
    up: "Po odgovorih deluješ bolj impulzivno, kot igraš: zavore ti primejo skoraj vsakič.",
    down: "Po odgovorih zveniš bolj umirjeno, kot igraš: ritem te potegne v dotike, ki jih ne želiš.",
    said: "Iz testa Velikih pet: vestnost.",
  },
};

const games: Record<PlayGameId, { name: string; tagline: string; intro: string; how: string[]; measures: string; secs: number }> = {
  bridge: {
    name: "Most", tagline: "Prečkaj sotesko. Izberi most. Nekateri bodo počili.", secs: 75,
    intro: "Osem prehodov. Kamen je varen in da malo. Vrv se malo ziblje. Steklo da največ in včasih poči. Naberi, kolikor zvezd želiš, napačnega načina igranja ni.",
    how: ["Dotakni se mostu, da ga prečkaš", "Padec je del igre", "Po padcu se lahko ustaviš in končaš igro"],
    measures: "Koliko tvegaš in kako ravnaš takoj po padcu.",
  },
  faces: {
    name: "Soba čustev", tagline: "Ujemi čustvo v pol sekunde.", secs: 90,
    intro: "Obraz se za hip prikaže, kot pravi izraz med pogovorom. Izberi čustvo, ki je šlo čezenj. Potem trije prijatelji potrebujejo tvojo pozornost, ti pa izbereš, kako se odzoveš.",
    how: ["Glej obraz, hitro izgine", "Izberi čustvo", "Prijateljem odgovori iskreno, kot v življenju"],
    measures: "Kako dobro bereš obraze in kako sprejmeš nekoga, ki se muči.",
  },
  trust: {
    name: "Delitev", tagline: "Deli kovance z Mosom. Mos odloči, kaj se vrne.", secs: 80,
    intro: "Kar koli pošlješ Mosu, se potroji. Mos ti nato vrne del. Včasih se vlogi zamenjata in o vračilu odločaš ti. Pravi kovanci, izmišljeni vložki.",
    how: ["Izberi, koliko kovancev pošlješ", "Opazuj, kaj naredi Mos", "Tvoja izbira, v vsakem krogu"],
    measures: "Koliko zaupaš, kako se odzoveš, ko te kdo razočara, in kako pravično deliš.",
  },
  memory: {
    name: "Blisk", tagline: "Vidiš za sekundo. Potem poveš, kaj je bilo.", secs: 70,
    intro: "Deset hitrih bliskov. Včasih si moraš zapomniti obliko, včasih te vprašamo za drobno podrobnost. Odgovarjaj čim hitreje, a ne ugibaj na slepo.",
    how: ["Glej blisk", "Odgovori na vprašanje", "Hitrost malo šteje, natančnost bolj"],
    measures: "Ali si zapomniš veliko sliko ali drobno podrobnost in kako hitro obdeluješ.",
  },
  lead: {
    name: "Skupina", tagline: "Trije prijatelji, sedem odločitev. Vodiš ali slediš?", secs: 70,
    intro: "Ana, Teo in Lina se odločajo skupaj s tabo. Glasuj, kadar želiš: pred njimi, za njimi ali šele, ko vidiš vse.",
    how: ["Njihovi glasovi prihajajo drug za drugim", "Svoj odgovor lahko izbereš kadar koli", "Nekatera vprašanja imajo pravilen odgovor"],
    measures: "Kdaj se oglasiš in koliko izbira skupine vpliva na tvojo.",
  },
  wait: {
    name: "Lampijon", tagline: "Malo svetlobe zdaj ali več, če počakaš.", secs: 70,
    intro: "Šest lampijonov. Vsakič izbiraš: vzemi nekaj zvezd takoj ali počakaj, da se lampijon napolni, in dobi več. Med čakanjem si lahko premisliš in vzameš majhno nagrado.",
    how: ["Pritisni Takoj ali Čakaj", "Med polnjenjem lahko še vedno vzameš majhno", "Pravilnega odgovora ni, samo tvoj"],
    measures: "Kako zlahka počakaš na večjo nagrado, ko je manjša že tukaj.",
  },
  focus: {
    name: "Lov na zvezde", tagline: "Dotikaj se zvezd. Polmeseca se nikoli ne dotakni.", secs: 40,
    intro: "Zvezde in polmeseci utripajo v hitrem ritmu. Dotakni se vsake zlate zvezde, kakor hitro moreš. Ko se prikaže rdeč polmesec, drži palec pri miru.",
    how: ["Zlata zvezda: dotakni se", "Rdeč polmesec: ne dotikaj se", "Hitro je namenoma"],
    measures: "Kako dobro lahko hitro navado ustaviš na pol poti: osredotočenost in nadzor nad impulzi.",
  },
};

const emotions: Record<Emotion, string> = { joy: "Veselje", sadness: "Žalost", anger: "Jeza", fear: "Strah", surprise: "Presenečenje", disgust: "Gnus", contempt: "Prezir", calm: "Mir" };

const scenes: { who: string; says: string; moves: Record<CareMove, string> }[] = [
  { who: "Jure", says: "Nisem dobil službe. Res sem mislil, da je moja.", moves: { fix: "Daj, uredima tvoj življenjepis, še nocoj pa se prijavi na tri nova mesta.", name: "Oh, ne. To res boli, ko si že upal.", distract: "Pozabi, greva ven se malo zabavat!", leave: "Se zgodi. Boš že kaj našel.", stay: "Tukaj sem. Bi rad govoril o tem?" } },
  { who: "Nora", says: "Mama je spet v bolnišnici.", moves: { stay: "Pridem k tebi. Ni ti treba nič govoriti.", fix: "Ste vprašali za drugo mnenje?", leave: "Gotovo bo vse v redu, ne skrbi.", distract: "Greva gledat kaj, da se zamotiš?", name: "" } },
  { who: "Luka", says: "Vsi so pozabili na moj rojstni dan.", moves: { distract: "Greva takoj na torto, jaz častim!", leave: "Rojstni dnevi so itak precenjeni.", name: "To pa res zaboli. Boli, ko te vsi pozabijo.", fix: "Pošlji opomnik v skupinski klepet.", stay: "" } },
];

export const play: PlayContent = {
  meta: { title: "Zrcalne igre", description: "Sedem hitrih miniiger, ki pokažejo, kako zares igraš: tveganje, zaupanje, obrazi, spomin, vodenje, potrpežljivost in osredotočenost. Vedenje, ne samoocena." },
  brand: "Zrcalne igre",
  hub: {
    eyebrow: "Zrcalne igre", titleA: "Kako ", titleB: "zares igraš",
    sub: "Vprašalniki pokažejo, kako vidiš sebe. Teh sedem miniiger opazuje, kaj narediš: tvoje izbire, tvoj tempo, kaj se zgodi po padcu. Skupaj približno devet minut.",
    honest: "Nekaj minut igre da signal o vedenju, ne diagnoze. Utrujenost, raztresenost ali čisto veselje do igre? Vse se pokaže, zato igraj znova, kadar želiš.",
    progress: (n: number) => `Odigrano ${n} od 7`,
    short: "Sedem hitrih iger, ki pokažejo, kako se zares vedeš.",
    play: "Igraj", replay: "Igraj znova", secs: (s: number) => `približno ${Math.round(s / 10) * 10} s`,
    resultTitle: "Kako zares igraš", resultEmpty: "Odigraj prvo igro in tvoja kartica se začne polniti.",
    playNext: "Igraj naslednjo igro", allDone: "Vseh sedem je odigranih. To je tvoja polna kartica.",
    compare: "Primerjaj se s kom", compareText: "Ko kdo drug igra na tvojem telefonu (ali na svojem, s skupnim profilom), se igre pokažejo v vajini združljivosti.",
    forOther: (n: string) => `Igraš za osebo: ${n}`, needProfile: "Najprej ustvari profil, da se rezultati shranijo.", start: "Začni",
    behaviours: "Kaj smo opazili", sayPlay: "Kaj praviš in kako igraš", sayPlayIntro: "Tvoji odgovori iz vprašalnikov ob tem, kar narediš v igrah.",
    sayPlayNone: "Opravi test Velikih pet in tukaj se bo pokazalo, kje se tvoja podoba o sebi in tvoja igra ujemata in kje se razhajata.", takeBigFive: "Opravi Velikih pet",
    matches: (list: string) => `Tvoja igra se ujema s tem, kar praviš o: ${list}.`, saidLabel: "praviš", playedLabel: "igraš",
    gameTitle: "Igre", detail: "Preberi več", flags: { erratic: "Opazili smo nekaj zelo hitrih nizov dotikov. Če je bilo vmes kaj stresa ali naglice, so rezultati lahko malo nezanesljivi.", quit: "Po padcu izbereš počitek. To je čisto v redu in se vidi v delu Okrevanje.", rushed: "Odgovarjaš zelo hitro. Če ti je bilo pomembno le, da končaš, igraj znova za natančnejše branje." } as Record<PlayFlag, string>,
    share: "Deli kartico", backHub: "Vse igre", levels: { low: "nizko", mid: "srednje", high: "visoko" },
    headline: (w: string[]) => (w.length ? w.map((x, i) => (i === 0 ? x[0].toUpperCase() + x.slice(1) : x)).join(", ") : "Uravnoteženo na vseh straneh"),
    reduced: "Zmanjšano gibanje je vklopljeno, zato igre namesto velikih premikov uporabljajo nežne prehode.",
  },
  games, dims, emotions, scenes,
  ui: {
    begin: "Začni", next: "Naprej", done: "Poglej rezultat", round: (i: number, n: number) => `${i} / ${n}`, stars: "skupaj", ready: "Gremo",
    bridge: { names: ["Kamnita pot", "Viseči most", "Stekleni most"], hints: ["varno", "ziblje se", "lahko poči"], pick: "Izberi most", made: "Na drugi strani si!", broke: ["", "Vrv se je strgala!", "Krc! Steklo je popustilo."], gust: "Sunek vetra te je zrušil!", again: "Spet si na pečini. Izberi naslednji most.", rest: "Odpočij si in končaj igro" },
    faces: { watch: "Glej obraz", what: "Katero čustvo je to?", scene: "Prejmeš sporočilo:", how: "Kako odgovoriš?" },
    trust: { moss: "Mos", have: (n: number) => `Imaš ${n} ${plural(n, "kovanec", "kovanca", "kovance", "kovancev")}`, send: "Pošlji", sendQ: "Koliko pošlješ Mosu? Na poti se potroji.", got: (sent: number, back: number) => `Pošlješ ${sent}. Mos dobi ${sent * 3} in vrne ${back}.`, kept: (sent: number) => `Pošlješ ${sent}. Mos obdrži vse: ${sent * 3}.`, backQ: (pot: number) => `Mos ti pošlje 4 kovance. Potrojili so se na ${pot}. Koliko mu jih vrneš?`, splitQ: (pot: number) => `Na poti najdeš ${pot} ${plural(pot, "kovanec", "kovanca", "kovance", "kovancev")}. Mos je takoj zraven. Koliko mu jih daš?`, thanks: "Mos se nasmehne.", total: "Tvoji kovanci", none: "Ne pošlješ ničesar? Tudi to je izbira." },
    memory: { shape: "Zapomni si obliko", details: "Zapomni si podrobnosti", whichShape: "Kateri vzorec je bil to?", colourOf: (s: string) => `Kakšne barve je ${s === "zvezda" ? "bila" : "bil"} ${s}?`, shapes: { circle: "krog", triangle: "trikotnik", square: "kvadrat", star: "zvezda" }, colours: { gold: "Zlata", rose: "Rožnata", aqua: "Turkizna", violet: "Vijolična" } },
    wait: { now: (n: number) => `Vzemi ${n} takoj`, wait: (n: number) => `Čakaj ${n}`, filling: "Lampijon se polni…", grab: (n: number) => `Vseeno vzemi ${n}`, got: (n: number) => `+${n} ${plural(n, "zvezda", "zvezdi", "zvezde", "zvezd")}`, round: "Lampijon", pick: "Malo zdaj ali več pozneje?", secs: (s: number) => `${s} s` },
    focus: { ready: "Zlata zvezda: dotakni se. Rdeč polmesec: ne premikaj se.", go: "Dotakni se!", hold: "Stoj", start: "Začni", tapZone: "Dotakni se tukaj", caught: "Ujeto", oops: "Polmesec!" },
    lead: { friends: ["Ana", "Teo", "Lina"], taste: [{ q: "Filmski večer. Kaj gledamo?", o: ["Komedijo", "Triler", "Dokumentarec"] }, { q: "Izlet za vikend. Kam gremo?", o: ["Na Pohorje", "Na morje", "V mesto"] }, { q: "Kaj bomo jedli za večerjo?", o: ["Pico", "Suši", "Štruklje"] }], line: "Katera črta je enako dolga kot prva?", stuck: "Nihče ne zna izbrati kavarne. Vsi se spogledujejo.", stuckOpts: ["Naj izbere kdo drug", "Odločim jaz"], volunteer: "Teo: prav, izberem jaz.", you: "Ti", waiting: "…" },
  },
  result: { eyebrow: "Tvoj rezultat", nextGame: "Naslednja igra", hub: "Poglej celo kartico", again: "Igraj znova" },
  pair: {
    title: "Kako igrata vidva", noteIntro: "Iz miniiger:", none: "Odigrajta vsak nekaj iger, da to vidita.",
    notes: {
      bothTrust: "Oba odprto zaupata. To da odnosu mirno oporo.",
      trustGap: "Eden zaupa zgodaj, drugi čaka na dokaz. Povejta to na glas, da ne bo zvenelo osebno.",
      bothFair: "Oba delita pošteno, ko sta na vrsti. Pri denarju in gospodinjskih opravilih je navadno ravnovesje.",
      fairGap: "Delita različno. Pravočasno se dogovorita, kaj vama pomeni „pošteno“.",
      bothCare: "Ko nekoga boli, oba najprej gresta k čustvom. Težki dnevi so v dvoje lažji.",
      readGap: "Eden hitro bere obraze, drugi potrebuje besede. Stvari izgovorita na glas pogosteje, kot se vama zdi potrebno.",
      riskGap: "Eden igra drzno, drugi varno. Odlično za ravnovesje, utrujajoče, če nihče ne prilagodi tempa.",
      bothBold: "Oba gresta na steklo. Pričakujta pustolovščino in med sabo ohranita eno varnostno mrežo.",
      bothBounce: "Oba se po padcu hitro vrneta. Prepiri hitro minejo.",
      bothTender: "Neuspehi ostanejo z vama obema. Po težkem trenutku si dajta čas, preden kar koli odločita.",
      twoLeaders: "Oba sežeta po vodenju. Živahno je, včasih pa spominja na vlečenje vrvi. Odločajta izmenično.",
      leadFollow: "Eden stopi naprej, drugi rad sledi. Odločitve pridejo zlahka.",
      tempoGap: "Različen tempo: eden odgovori hitro, drugi najprej premisli. Počasnejšemu pustita prostor.",
      patienceGap: "Eden čaka na večjo nagrado, drugi jo hoče takoj. Velike stvari načrtujta skupaj in pustita prostor za majhne radosti.",
      memoryMix: "Eden vidi veliko sliko, drugi hrani podrobnosti. Naravna ekipa.",
    } as Record<string, string>,
  },
  timing: {
    title: "Kako zanesljivo odgovarjaš", certainty: "Gotovost",
    instant: (n: number, total: number) => `Takoj odgovorjeno: ${n} od ${total}`,
    changed: (n: number) => `${n} ${plural(n, "sprememba odgovora", "spremembi odgovora", "spremembe odgovora", "sprememb odgovora")}`,
    instantLead: "Na to odgovoriš takoj. Hitri odgovori navadno pokažejo najjasnejše plati tvoje osebnosti:",
    slowLead: "Tukaj se ustaviš najdlje. Sivine so normalne in so pogosto najzanimivejši del:",
    careless: "Skozi to greš zelo hitro. Če je bil cilj le priti do konca, ponovi pozneje za natančnejše branje.",
    note: "Izmerjeno na tej napravi med odgovarjanjem; shrani se samo skupaj s tvojimi rezultati.",
    levels: { low: "kar nekaj sivin", mid: "precejšnja gotovost", high: "velika gotovost" },
  },
  share: { eyebrow: "Zrcalne igre", sub: "Kako zares igram", footer: "horoscop.si · igraj tudi ti" },
  book: { title: "Kako igraš", kicker: "Kaj tvoje izbire pokažejo v Zrcalnih igrah", lead: "Vprašalniki pokažejo, kako vidiš sebe. Miniigre opazujejo, kaj narediš. Tole so opazile.", none: "Odigraj nekaj Zrcalnih iger in to poglavje se bo napolnilo s tem, kar pokaže tvoje vedenje.", gapTitle: "Kaj praviš in kaj narediš" },
};
