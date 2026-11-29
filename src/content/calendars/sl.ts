import type { CalendarCopy } from "./types";
import { cap, dGen, dayAcc, mGen, mLoc, plural, sAcc } from "@/content/horoscope/sl-cases";

/** Datumi pridejo iz izračunanih podatkov v imenovalniku, sklon pa izberejo besede tukaj: "do 3. novembra", "v novembru". */
/** Every date in a list of dates, in the genitive: "9. november v Škorpijonu" to "9. novembra v Škorpijonu". */
const genAll = (s: string) => s.replace(/(\d{1,2})\.?\s+(\p{L}+)/gu, (_, n: string, m: string) => `${n}. ${mGen(m)}`);
/** A dated weekday after "v": "sobota, 14. november" to "v soboto, 14. novembra". */
const onDay = (s: string) => dGen(s).replace(/^(\p{L}+),/u, (_, d: string) => `v ${dayAcc(d)},`);
const many = (p: string) => (p.includes("Lun") ? "polnih Lun" : "mlajev");
const qLoc = (q: string) => (q.startsWith("Poln") ? "polni Luni" : q.startsWith("Mlaj") ? "mlaju" : q.toLowerCase());

export const sl: CalendarCopy = {
  dayShort: ["ned", "pon", "tor", "sre", "čet", "pet", "sob"], and: "in",
  signIn: { aries: "v Ovnu", taurus: "v Biku", gemini: "v Dvojčkih", cancer: "v Raku", leo: "v Levu", virgo: "v Devici", libra: "v Tehtnici", scorpio: "v Škorpijonu", sagittarius: "v Strelcu", capricorn: "v Kozorogu", aquarius: "v Vodnarju", pisces: "v Ribah" },
  signTo: { aries: "v Ovna", taurus: "v Bika", gemini: "v Dvojčka", cancer: "v Raka", leo: "v Leva", virgo: "v Devico", libra: "v Tehtnico", scorpio: "v Škorpijona", sagittarius: "v Strelca", capricorn: "v Kozoroga", aquarius: "v Vodnarja", pisces: "v Ribi" },
  quarter: { new: "Mlaj", "first-quarter": "Prvi krajec", full: "Polna Luna", "last-quarter": "Zadnji krajec" },
  eclipse: { "solar-total": "popolni Sončev mrk", "solar-annular": "kolobarni Sončev mrk", "solar-partial": "delni Sončev mrk", "lunar-total": "popolni Lunin mrk", "lunar-partial": "delni Lunin mrk", "lunar-penumbral": "polsenčni Lunin mrk" },
  span: (d, h) => `${d} ${plural(d, "dan", "dneva", "dni", "dni")} in ${h} ${plural(h, "uro", "uri", "ure", "ur")}`,
  pct: (n) => `${n} %`,
  times: (n) => ["", "enkrat", "dvakrat", "trikrat", "štirikrat"][n] ?? `${n}-krat`,
  when: (date, time, signIn) => `${onDay(date)} ob ${time} ${signIn}`,
  links: { daily: "Dnevni horoskop", dailySub: "Tvoje znamenje danes", monthly: "Mesečni horoskop", moonSign: "Izračunaj lunino znamenje", rising: "Izračunaj ascendent", zodiacOf: (n) => `Znamenje ${n}`, horoscopeOf: (n) => `Dnevni horoskop za ${sAcc(n)}`, moonYear: (y) => `Lunin koledar ${y}`, mercuryYear: (y) => `Retrogradni Merkur ${y}` },

  moon: {
    crumb: "Lunin koledar",
    hub: {
      h1: "Lunin koledar: mena danes in kaj sledi",
      title: "Lunin koledar: Luna danes, mlaj in polna Luna",
      description: "Lunina mena danes, naslednja polna Luna in naslednji mlaj s točnim časom in znamenjem ter koledar za vsak mesec do decembra 2027, dan za dnem.",
      blocks: [
        { id: "phases", title: "Osem luninih men po domače", paras: ["Luna nima svoje svetlobe. Skozi mesec se spreminja samo to, koliko njene osvetljene polovice je obrnjene proti nam. Štiri glavne mene je mogoče izračunati na minuto natančno, štiri vmesne pa trajajo po nekaj dni."], list: [
          "Mlaj: Luna stoji med Zemljo in Soncem in je ne vidimo. Tih trenutek, da izbereš eno stvar, ki jo želiš začeti.",
          "Naraščajoči srp: tanka črta na večernem nebu. Zdaj štejejo prvi majhni koraki.",
          "Prvi krajec: osvetljena je polovica. Pogosto prav tu načrt naleti na prvo oviro.",
          "Naraščajoča Luna: več kot polovica in še raste. Dober čas, da izpopolniš začeto.",
          "Polna Luna: Zemlja je med Soncem in Luno, zato je osvetljena vsa stran, ki jo vidimo. Stvari se zdijo jasnejše ali vsaj glasnejše.",
          "Pojemajoča Luna: svetloba se začne umikati. Naraven čas, da deliš naučeno.",
          "Zadnji krajec: spet polovica, a druga. Vprašaj se, kaj lahko pustiš za sabo.",
          "Pojemajoči srp: tanka črta pred zoro. Počitek, pospravljanje, malo praznega prostora.",
        ] },
        { id: "sign", title: "Kaj doda znamenje Lune", paras: [
          "Tvoje horoskopsko znamenje pokaže, kje je bilo Sonce na tvoj rojstni dan. Luna je veliko hitrejša: zodiak obkroži v nekaj več kot 27 dneh in v vsakem znamenju ostane približno dva dni in pol. Zato se tabele po dnevih na mesečnih straneh tako pogosto spreminjajo.",
          "Mlaj pade vedno v znamenje, v katerem je tudi Sonce, ker sta takrat v isti črti. Polna Luna pade v nasprotno znamenje, zato vsaka poveže dve temi, na primer Bika in Škorpijona ali Dvojčka in Strelca. Zato na mesečnih straneh vsako meno beremo za njeno znamenje.",
        ] },
        { id: "use", title: "Kako koledar uporabiš za razmislek", list: [
          "Ob mlaju zapiši en stavek o tem, kaj želiš začeti. En sam, da si ga zapomniš.",
          "Ob prvem krajcu zabeleži, kaj se ti je postavilo na pot. Tam je navadno pravo delo.",
          "Ob polni Luni stavek preberi še enkrat in se vprašaj, kaj vidiš zdaj, prej pa nisi.",
          "Ob zadnjem krajcu opusti eno stvar, ki ti ne pomaga več.",
          "Po treh krogih preberi vse zapiske naenkrat. Vzorci se vidijo laže kot posamezni trenutki.",
        ] },
        { id: "method", title: "Od kod so ti datumi", paras: [
          "Vsak datum in vsak čas tukaj je izračunan, ne prepisan iz tabele. Uporabljamo knjižnico astronomy-engine, isto kodo, ki poganja naš dnevni horoskop, test pa vse datume še enkrat preračuna po drugi poti. Časi so po ljubljanskem času, ki je enak kot v Zagrebu, na Dunaju in v Berlinu. Če si v drugem pasu, ure prištej ali odštej.",
          "Lunin koledar pove, kje je Luna. Ne more povedati, kaj se bo zgodilo, in takemu koledarju ne bi zaupali. Nekateri koledarji, tudi priljubljeni setveni, ocenjujejo dneve za striženje ali sajenje fižola. To puščamo ob strani, ker tega ne moremo dokazati. Ponujamo natančno nebo in dobro vprašanje zraven.",
        ] },
      ],
      faq: [
        ["Koliko traja en lunin cikel?", "Približno 29 dni in pol od enega mlaja do drugega. Točna dolžina niha za nekaj ur, ker Lunina pot ni popoln krog. Na vsaki mesečni strani je zapisana dejanska dolžina cikla, ki se tam začne."],
        ["Zakaj drugi koledarji kažejo malo drugačen čas?", "Razlika je najpogosteje v časovnem pasu ali v zaokroževanju na minute. Mi kažemo ljubljanski čas: pozimi UTC+1, poleti UTC+2."],
        ["Zakaj se znamenje Lune razlikuje od mojega znamenja?", "Merita različni stvari. Tvoje znamenje je položaj Sonca na tvoj rojstni dan, Luna pa zamenja znamenje na vsaka dva do tri dni. Kje je bila Luna v trenutku tvojega rojstva, ti pokaže kalkulator luninega znamenja."],
        ["Ali polna Luna vpliva na spanec in razpoloženje?", "Nekateri pravijo, da vpliva, mi pa ne moremo obljubiti ne enega ne drugega. Če te zanima, tri cikle vodi kratke zapiske in poglej svoj lastni vzorec."],
      ],
    },
    today: (date, phase, n, signIn) => `Danes, ${dGen(date)}: ${phase}, osvetljenost ${n} %, Luna je ${signIn}.`,
    todayLabel: "Danes", nowTitle: "Luna danes in naslednje mene", monthsTitle: "Lunin koledar po mesecih",
    head: { phase: "Mena", date: "Datum", time: "Čas", sign: "Znamenje", day: "Dan", moon: "Luna", moonSign: "Lunino znamenje", horoscope: "Horoskop", month: "Mesec", newMoon: "Mlaj", fullMoon: "Polna Luna", note: "Opomba" },
    faqNext: { qFull: "Kdaj je naslednja polna Luna?", qNew: "Kdaj je naslednji mlaj?", a: (when) => `Naslednjič ${when}. Stran se osveži vsako noč, zato odgovor ostane točen.` },
    zone: { winter: "Časi so po ljubljanskem času, UTC+1, ki velja tudi v Zagrebu, na Dunaju in v Berlinu.", summer: "Časi so po ljubljanskem času, UTC+2, ki velja tudi v Zagrebu, na Dunaju in v Berlinu.", change: (d) => `Časi so po ljubljanskem času. Ure se premaknejo ${dGen(d)}.` },
    month: {
      h1: (m, y) => `Lunin koledar ${m} ${y}`,
      title: (m, y) => `Lunin koledar ${m} ${y}: mlaj in polna Luna`,
      description: ({ newMoon, full, m, y }) => `Mlaj ${genAll(newMoon)}, polna Luna ${genAll(full)}. Vse lunine mene v ${mLoc(m)} ${y} s točnim časom in znamenjem Lune za vsak dan.`,
      lead: ({ newMoons, fulls, m, y }) => `${cap(m)} ${y}: mlaj ${genAll(newMoons)}, polna Luna ${genAll(fulls)}.`,
      phasesTitle: (m, y) => `Lunine mene v ${mLoc(m)} ${y}`, factsTitle: (m, y) => `Nebo v ${mLoc(m)} ${y}`, daysTitle: (m, y) => `Luna dan za dnem v ${mLoc(m)} ${y}`,
      lunationTitle: (q, signIn, date) => `${q} ${signIn}, ${dGen(date)}`,
      daysCaption: "Čas pove, kdaj Luna zamenja znamenje. Povezava odpre dnevni horoskop za znamenje, v katerem je Luna opoldne. Dnevi, ki še niso objavljeni, vodijo na tekočo stran znamenja.",
      cycle: (start, length, next) => `Lunin cikel, ki se začne ${dGen(start)}, traja ${length}, do naslednjega mlaja ${dGen(next)}.`,
      sun: (date, signTo) => `Sonce vstopi ${signTo} ${dGen(date)}.`,
      changes: (m, y, n, from, to) => `Luna v ${mLoc(m)} ${y} zamenja znamenje ${n}-krat: začne ${from}, konča pa ${to}.`,
      mercury: (m, y, from, to) => `Retrogradni Merkur od ${dGen(from)} do ${dGen(to)} zajame tudi ${m} ${y}.`,
      eclipse: (q, date, e) => `${cap(e)} ${dGen(date)}, ob ${qLoc(q)}, je viden samo z dela Zemlje.`,
      qFull: (m, y) => `Kdaj je polna Luna v ${mLoc(m)} ${y}?`, qNew: (m, y) => `Kdaj je mlaj v ${mLoc(m)} ${y}?`, qHalf: (m, y) => `Kdaj sta prvi in zadnji krajec v ${mLoc(m)} ${y}?`,
      aFull: (m, y, list) => `Polna Luna v ${mLoc(m)} ${y} pade takole: ${list}.`, aNew: (m, y, list) => `Mlaj v ${mLoc(m)} ${y} pade takole: ${list}.`,
      aHalf: (first, last) => `Prvi krajec: ${first}. Zadnji krajec: ${last}.`,
    },
    plural: { new: "dva mlaja", full: "dve polni Luni" },
    twoInMonth: (p, m, y, dates) => `V ${mLoc(m)} ${y} sta ${p}: ${genAll(dates)}.`,
    year: {
      h1: (y) => `Lunin koledar ${y}: vse polne Lune in mlaji`,
      title: (y) => `Polna Luna ${y}: koledar vseh polnih Lun in mlajev`,
      description: (y, f, n) => `Vseh ${f} polnih Lun in ${n} mlajev v letu ${y} z datumom, časom in znamenjem ter mrki tega leta. Dve pregledni tabeli, ki si ju lahko shraniš.`,
      lead: (y, f, n) => `Leta ${y} je ${f} polnih Lun in ${n} mlajev, tukaj po vrsti, vsak s svojim znamenjem.`,
      aboutTitle: (y) => `Lunino leto ${y}`, fullTitle: (y) => `Koledar polne Lune ${y}`, newTitle: (y) => `Mlaj ${y}: vsi datumi`, eclipseTitle: (y) => `Mrki ${y}`,
      intro: {
        2026: ["Tukaj je vsaka polna Luna in vsak mlaj leta 2026 z datumom, časom in znamenjem. Zadnja dva meseca imata svoji strani z vsemi štirimi menami, znamenjem Lune za vsak dan in besedilom za vsako meno. Zgodnejši datumi ostanejo tu za tvoje zapiske ali za pogled nazaj.", "Pogled nazaj je pri luninem koledarju posebej koristen. Izberi polno Luno z začetka leta in poglej zapiske ali fotografije iz tistega tedna. Lahko te preseneti, kaj te je takrat skrbelo in koliko tega ni več."],
        2027: ["Celo leto 2027 na enem mestu. Vsak datum vodi na svojo mesečno stran z vsemi štirimi menami, znamenjem Lune dan za dnem in besedilom, napisanim prav za znamenje tiste mene.", "Leto luninih men je preprost načrtovalnik. Označi mlaje za stvari, ki jih želiš začeti, polne Lune pa za preverjanje, kako so stekle. V dvanajstih mesecih vidiš, kako znamenja krožijo in katere dele tvojega življenja osvetli vsako od njih."],
      },
      twice: (p, signIn, y, dates) => `Leta ${y} padeta ${p} ${signIn}: ${genAll(dates)}.`,
      eclipseLine: (date, e, q, signIn) => `${dGen(date)}: ${e}, ob ${qLoc(q)} ${signIn}.`,
      tableCaption: "Časi so po ljubljanskem času. Datum vodi na mesečno stran, kjer ta obstaja.",
      qFull: (y) => `Koliko polnih Lun je leta ${y}?`, qNew: (y) => `Koliko mlajev je leta ${y}?`, qEclipse: (y) => `Kateri mrki so leta ${y}?`,
      aCount: (y, n, p, first, last) => `Leta ${y} je ${n} ${many(p)}. Prvi datum je ${dGen(first)}, zadnji pa ${dGen(last)}.`,
      aEclipse: (list) => `Vsak od teh mrkov je viden samo z dela Zemlje: ${genAll(list)}.`,
    },
    reflect: {
      "last-quarter:leo": [
        "Z Luno v Levu in Soncem v Škorpijonu ponos in zasebnost vlečeta vsak na svojo stran. Spomni se nečesa, kar je bilo narejeno za aplavz, vrnila pa se je tišina. To lahko odložiš, ne da bi se pretvarjal, da ti ni bilo nikoli mar. Vprašaj se, kaj bi počel še naprej, tudi če ti nihče ne bi ploskal.",
        "Ta krajec pade na sam konec Leva, ko želja, da bi te videli, skoraj dogori. Opazi, kje še igraš vlogo: veselo sporočilo v skupinskem klepetu, šala, ki prekrije utrujenost. Ta teden odloži eno majhno vlogo in poglej, kdo vseeno ostane blizu.",
      ],
      "new:scorpio": [
        "Mlaj v Škorpijonu je naklonjen stvarem, ki jih nikoli ne bi objavil. Poimenuj eno breme, ki ga nosiš sam: dolg, zamero, strah za nekoga, ki ga imaš rad. Nocoj ga ni treba rešiti. Zapiši ga, nato pa zapiši, kaj bi si želel, če ti to breme ne bi krojilo dni. Ta kratek, zaseben stavek je dober začetek cikla.",
        "Zgodnji Škorpijon ima preprost način, da vpraša, kaj si zares želiš, brez vljudne različice. Izberi eno mesto, kjer vedno znova rečeš, da je vse v redu. V naslednjih dveh tednih poskusi z iskreno različico pri eni osebi, ki ji zaupaš. Bližina navadno raste skozi majhna razkritja, zato začni z malim in jim daj čas za odgovor.",
      ],
      "first-quarter:aquarius": [
        "Vodnar tu stoji v kvadratu s Soncem v Škorpijonu: glava proti trebuhu. Nekaj, kar se je začelo ob mlaju, zdaj zahteva odločitev, prijatelji pa imajo morda svoje mnenje. Poslušaj jih, nato preveri, kako se odzove telo. Če načrt deluje le, ko občutek preslišiš, spremeni načrt.",
        "Zdaj je Luna že v Vodnarju in v sobi išče zrak. Če se je zasebna skrb zavrtela v krog, jo pelji ven: sprehod s prijateljem po Tivoliju, preprosto vprašanje nekomu, ki stvar vidi od daleč. Širši pogled je morda ne bo rešil, lahko pa pokaže naslednji korak.",
      ],
      "full:gemini": [
        "Polna Luna v Dvojčkih stoji nasproti Sonca v Strelcu, zato se drobna dejstva srečajo z velikimi prepričanji. Morda zgodba, ki jo pripoveduješ o svojem življenju, ne ustreza več podrobnostim. Poglej sporočila, poslana ta mesec, prepir, ki ga v glavi kar naprej vadiš, govorico, ki je šla naprej. Kaj je bilo res znanega in kaj ti je bilo le všeč povedati? Izreci eno resnično stvar na glas in pusti, da se pogovor konča, ne da bi moral zmagati.",
        "Ta polna Luna v Dvojčkih osvetli decembrski hrup: sezname, skupinske klepete, mnenja vseh sorodnikov. Preden odgovoriš na naslednje sporočilo, preštej, koliko niti držiš in katere tri so pomembne. Verjetno že veš dovolj. Izberi en pogovor, okoli katerega krožiš, in ga opravi toplo, s telefonom v drugi sobi.",
      ],
      "last-quarter:virgo": [
        "Zadnji krajec v Devici je dober trenutek za pošteno urejanje. Poglej svoj seznam in prečrtaj, kar je na njem samo zato, ker misliš, da mora biti. Obdrži opravila, ki olajšajo naslednji teden. Pospravljen predal lahko prenatrpano glavo umiri bolj kot velik načrt.",
        "Tu Luna preizkuša merila, ki si jih postaviš sam. Kdaj je dovolj dobro prenehalo biti dovolj dobro? Izberi eno opravilo, ki ga vedno znova popravljaš, in ga razglasi za končano. Čas, ki ga dobiš nazaj, je tvoj, ljudje okoli tebe pa verjetno ne bodo opazili, da manjka zadnji lesk.",
      ],
      "new:sagittarius": [
        "Mlaji v Strelcu si želijo obzorja. Za to ne potrebuješ letalske karte: dovolj je tečaj, jezik ali vprašanje, na katero že leta želiš odgovoriti. Vprašaj se, v kaj verjameš danes, pred petimi leti pa nisi. Nato izberi en majhen korak proti tistemu, kamor kaže to prepričanje, in ga naredi do konca tedna.",
        "Pod tem mlajem opazi, kje ti je življenje postalo pretesno. Lahko je rutina, mesto ali način, kako opisuješ sebe. Zapiši tri kraje, kamor bi šel, če bi denar in obveznosti za en dan utihnili. Eden od njih navadno skriva namig, po čem si lačen, in ta namig zadošča za začetek cikla.",
      ],
      "first-quarter:pisces": [
        "Luna v Ribah stoji v kvadratu s Soncem v Strelcu: veliki načrti srečajo utrujeno srce. Če je navdušenje malo popustilo, najprej prisluhni in šele nato pritisni. Nekateri cilji potrebujejo vero, drugi dremež. Vprašaj se, kaj potrebuje ta.",
        "Proti koncu leta lahko prvi krajec v Ribah zabriše mejo med tem, kar želiš ti, in tem, kar želijo vsi okoli tebe. Vzemi si deset tihih minut in to na papirju loči. Seznam, ki je tvoj, je morda krajši, in to je olajšanje.",
      ],
      "full:cancer": [
        "Polna Luna v Raku, nasproti Sonca v Kozorogu, postavi dom in dolžnost iz oči v oči. Kdo je vse držal skupaj in kdo je to opazil? Če si to ti, povej. Če je to kdo drug, se mu zahvali z navadnimi besedami. Poglej mizo, za katero ješ, obiske, ki jih odlagaš, ljudi, zaradi katerih vse odložiš. Odgovor na vprašanje, kam spadaš, navadno sedi prav tam, morda ob kosu božične potice.",
      ],
      "last-quarter:libra": [
        "Konec leta pod zadnjim krajcem v Tehtnici vabi k poštenemu pogledu na tvoje odnose. Kateri so bili enakovredni in v katerih je seštevanje ostalo na tebi? Zdaj ti ni treba ničesar reševati. Poimenuj eno stvar, ki jo želiš prihodnje leto uravnotežiti drugače, preostalo pa pusti za januar.",
      ],
      "new:capricorn": [
        "Mlaj v Kozorogu ima čist, mrzel zrak prvega delovnega dne. Veliko novoletno zaobljubo preskoči. Izberi eno stvar, ki jo želiš graditi počasi: navado varčevanja, veščino, mejo v službi. Vprašaj se, kako bi bilo videti čez dvanajst mesecev, če bi ji dal deset minut na dan. Dolgočasen, vztrajen trud je tisto, kar to znamenje spoštuje, in navadno se ti najprej vrne kot samospoštovanje.",
        "Zadnji mlaj v letu pade v Kozoroga in lahko prebudi željo, da bi do petka prečesal vse življenje. Poskusi z manjšim vprašanjem: kaj je letos viselo na tebi, čeprav nikoli ni bilo tvoje delo? Eno od teh stvari vrni. Čist začetek se pogosto začne z jasnim opisom tega, s čim nehaš.",
      ],
      "first-quarter:aries": [
        "Oven tu pritiska proti Soncu v Kozorogu, zato potrpežljivost in nestrpnost delita sobo. Če se ti novi cilj že zdi počasen, si na pravem mestu. Danes naredi eno stvar, ne da bi prosil za dovoljenje, nato se vrni k dolgemu načrtu.",
      ],
      "full:leo": [
        "Pod polno Luno v Levu, nasproti Sonca v Vodnarju, se tvoje želje srečajo s potrebami skupine. Morda čutiš nagib, da vstaneš in poveš svoje, in hkrati strah, da te je preveč. Poglej, kje se pomanjšaš, da bi bilo drugim udobno. Nato poglej, kje zavzemaš prostor, ki ga potrebuje nekdo drug. Vredno je videti oboje. Naredi eno velikodušno stvar, ki nosi tudi tvoje ime.",
      ],
      "last-quarter:scorpio": [
        "Luna v Škorpijonu vpraša, česa se še oklepaš. Zadnji krajec je za spuščanje, to znamenje pa ne spušča zlahka. Začni pri majhnem: izbriši sporočilo, ki ga vedno znova bereš, ali nehaj šteti, kdo ti kaj dolguje, in opazi, kakšen je občutek.",
      ],
      "new:aquarius": [
        "Mlaj v Vodnarju je dober čas, da premisliš, s kom preživljaš ure. Katere skupine ti dajejo zamisli in katere samo obveznosti? Zapiši eno stvar, ki bi jo v svoji druščini spremenil, če nihče ne bi mogel biti užaljen. Morda se boš hotel pridružiti nečemu novemu ali vljudno oditi iz nečesa starega. V obeh primerih začni z enim sporočilom in pusti, da preostalo pride ob svojem času.",
      ],
      "first-quarter:taurus": [
        "Bik stoji v kvadratu s Soncem v Vodnarju, zato ima pri tvojih zamislih besedo tudi telo. Načrt je lahko na zaslonu videti čudovito, v torek zjutraj pa se zdi napačen. Vprašaj, koliko stane v spancu, denarju in obrokih. Nato naredi eno praktično spremembo, da bo zamisel res lahko zaživela v tvojem tednu.",
      ],
      "full:virgo": [
        "Polna Luna v Devici, nasproti Sonca v Ribah, postavi urejen seznam ob večji občutek. Morda popravljaš drobnarije, da bi se izognil nečemu velikemu, ali sanjariš, da bi se izognil nečemu majhnemu. Poglej svoje dnevne navade, kot da bi bile prijateljeve. Na kaj bi ga nežno opozoril? Izberi eno rutino za popravilo in eno skrb za izpustitev, in naj bosta to dve ločeni opravili.",
      ],
      "last-quarter:sagittarius": [
        "Zadnji krajec v Strelcu lahko pokaže, koliko tvojega načrta je bilo optimizma. To ni slabo. Obdrži smer in izpusti rok, ki si si ga izmislil. Vprašaj se, katero obljubo lahko tiho na novo dogovoriš, najprej s sabo.",
      ],
      "new:pisces": [
        "Mlaj v Ribah je mehak in ga je lahko spregledati. Cilj ni potreben. Privošči si eno počasno uro brez zaslona in poglej, kaj pride na plan: pesem, ime, stara žalost. Zapiši to in ne poskušaj razlagati. Če je tu kaj, kar je vredno začeti, je to morda navada, da prisluhneš sebi, preden dan postane glasen.",
      ],
      "first-quarter:gemini": [
        "Dvojčka stojita v kvadratu s Soncem v Ribah: čustva srečajo potrebo, da bi jih razložili. Ta teden boš morda veliko govoril in malo povedal. Poskusi napisati tri stavke o tem, kaj si zares želiš, in jih preberi nekomu, ki jih ne bo poskušal popravljati.",
      ],
      "full:libra": [
        "Polna Luna v Tehtnici, nasproti Sonca v Ovnu, poveže jaz z midva. Morda boš opazil, kako pogosto odločaš sam ali kako pogosto čakaš, da odloči kdo drug. Poglej eno zvezo in se vprašaj, čemu se je vsak od vaju odpovedoval. Pravičnost tu pomeni več kot delitev na pol. Povej, kaj potrebuješ, v enem mirnem stavku, nato vprašaj isto še drugo stran.",
      ],
      "last-quarter:capricorn": [
        "Zadnji krajec v Kozorogu je praktičen glede tega, kaj je treba opustiti. Poglej eno obveznost, ki vzame več, kot da. Jo lahko končaš, zmanjšaš ali predaš naprej? Ta teden uredi neprijetno papirologijo in morda najdeš malo prostora za dihanje.",
      ],
      "new:aries": [
        "Mlaj v Ovnu je nekaj najbližjega startnemu strelu, kar premore nebo. Če čakaš na pravi trenutek, se vprašaj, na kaj v resnici čakaš. Izberi nekaj, kar lahko začneš pred kosilom: en klic, eno stran, en krog okoli bloka. Naj bo letvica nizka, začetek pa resničen. Pogum navadno zraste, ko se premakneš, redko prej.",
      ],
      "first-quarter:cancer": [
        "Rak stoji v kvadratu s Soncem v Ovnu, zato tvoj zagon sreča potrebo po varnosti. Če se nekaj na novo začetega zdaj zdi izpostavljeno, preveri, kaj potrebuješ, da nadaljuješ. Znan obrok, pogovor z družino ali zgodnje spanje lahko štejejo kot napredek.",
      ],
      "full:scorpio": [
        "Ta polna Luna stoji na samem začetku Škorpijona, nasproti Sonca, ki je pravkar vstopilo v Bika. Kar imaš, se sreča s tem, kar ima tebe. Poglej nekaj, kar trdno držiš: denar, osebo, zgodbo o preteklosti. Vprašaj se, česa se bojiš, če bi stisk popustil za en prst. Ničesar ti ni treba dati. Da jasno vidiš strah, je delo te noči.",
        "Mesec pozneje polna Luna znova pade v Škorpijona, tokrat v njegove zadnje stopinje, s Soncem na samem koncu Bika. Nekaj, kar se je pokazalo aprila, je morda pripravljeno na konec. Spomni se, kaj se je od takrat spremenilo in kaj je bilo samo prestavljeno. Če poglavje prosi za konec, ga zapri prijazno: en iskren pogovor, en poravnan račun, ena stvar, ki je ne boš več omenjal.",
      ],
      "last-quarter:aquarius": [
        "Luna v Vodnarju te malo dvigne nad teden. Kaj se od tam zdi nepotrebno? Skupina, na katero hodiš samo iz navade, razprava, za katero ti ni več mar. Umakni se iz ene od njiju in poglej, ali ima kdo kaj proti.",
      ],
      "new:taurus": [
        "Mlaj v Biku se začne pri telesu in stanju na računu. Kaj ti daje varnost in kaj je samo videti, kot da bi jo moralo dajati? Pojdi skozi svoj dom in izberi eno stvar, ki ti prinaša pravo veselje, in eno, ki jo hraniš iz slabe vesti. Ta teden kaj posadi, skuhaj kaj počasi ali odpri varčevalni račun z majhnim, dolgočasnim zneskom. Stalno udobje je čisto dober cilj.",
      ],
      "first-quarter:leo": [
        "Luna v Levu stoji v kvadratu s Soncem v Biku: želja, da zasijaš, sreča željo, da ostaneš na udobnem. Če projekt zahteva, da pokažeš obraz, je to dober teden za to. Objavi ga, zapoj pesem, začni pogovor o plači.",
      ],
      "last-quarter:pisces": [
        "Zadnji krajec v Ribah prosi za manj hrupa. Eno obveznost spusti brez dolgega opravičila, čas pa daj počitku ali nekomu, ki te potrebuje. Solze, dremeži in dolge kopeli tu štejejo kot koristne, karkoli že piše v koledarju.",
      ],
      "new:gemini": [
        "Mlaj v Dvojčkih ima rad svežo zamisel, do zajtrka pa jih imaš lahko pet. Zapiši vse in obkroži tisto, ki bi jo jutri z veseljem razložil prijatelju. Radovednost potrebuje mesto za pristanek. Prijavi se na tečaj, pošlji prvo sporočilo, postavi vprašanje, za katero misliš, da je preveč preprosto. V naslednjem mesecu sledi tej eni niti in poglej, kam vodi.",
      ],
      "first-quarter:virgo": [
        "Devica stoji v kvadratu s Soncem v Dvojčkih, zato vse te zamisli srečajo koledar. Katero lahko zares stlačiš vanj? Daj ji datum in prvo majhno nalogo. Tiste, ki jih pustiš, so še vedno tu, kratek seznam pa pride dlje od dolgega.",
      ],
      "full:sagittarius": [
        "Polna Luna v Strelcu stoji nasproti Sonca v Dvojčkih: dolg pogled proti zadnji podrobnosti. Morda imaš dovolj drobnih pogovorov in si lačen smisla, ali pa imaš dovolj velikih zamisli in potrebuješ dejstvo. Pojdi ven, če lahko, in poglej nekaj daleč, recimo Triglav z razgledne točke. Nato se vprašaj, katero prepričanje te je vodilo letos in ali si to še zasluži. Obdrži del, zaradi katerega si prijaznejši in pogumnejši.",
      ],
      "last-quarter:aries": [
        "Luna v Ovnu lahko prebudi željo, da bi vse dramatično vrgel stran. Najprej se ustavi. Zadnjemu krajcu bolj ustreza čist rez kot predstava. Poimenuj prepir, s katerim si končal, in svoj del zaključi brez govora.",
      ],
      "new:cancer": [
        "Mlaj v Raku se začne doma, karkoli ti dom zdaj pomeni. Poglej, koga pokličeš, ko gre kaj narobe, in kdo pokliče tebe. Izberi en način, da svoj prostor ali družinsko življenje narediš malo nežnejše: skupen obrok, popravljena polica, pogovor, ki se začne z vprašanjem, kako si, zares. Skrb, ki jo načrtuješ, navadno traja dlje od tiste, ki jo samo čutiš.",
      ],
      "first-quarter:libra": [
        "Tehtnica stoji v kvadratu s Soncem v Raku: kar dolguješ svojim ljudem, proti temu, kar dolguješ vsem drugim. Če si za mir doslej plačeval visoko ceno, je to dober teden, da to opaziš. Ponudi eno iskreno željo, še tako majhno, in poglej, kaj se zgodi.",
      ],
      "full:capricorn": [
        "Polna Luna v Kozorogu, nasproti Sonca v Raku, postavi delo in dom na isto tehtnico. Morda boš jasno videl, kaj tvoje ambicije zahtevajo od ljudi, ki jih imaš rad, in kaj tvoje družinske navade zahtevajo od tvojih ciljev. Nobeni strani ni treba izgubiti. Iskreno poglej zadnja dva tedna: kam so šle tvoje ure? Premakni eno uro, eno nedeljo, k strani, ki te pogreša.",
      ],
      "last-quarter:taurus": [
        "Zadnji krajec v Biku vpraša, kaj imaš ti in kaj ima tebe. Lahko je omara, polna stvari, ki bi ti morda prišle prav, ali navada, da kupuješ tolažbo. Ta teden podari eno stvar in poglej, ali jo boš pogrešal.",
      ],
      "new:leo": [
        "Ta mlaj v Levu pride s Soncem in Luno tako natančno poravnanima, da Sončev mrk preide čez del Zemlje. Astronomija na stran, znamenje ima jasno vprašanje: kaj bi počel, če bi te nehalo skrbeti, da boš videti smešen? Naredi nekaj s svojimi rokami in s svojim imenom. Pokaži eni osebi. Veselje, ki ga ustvariš, seže dlje od pohvale, ki jo zbereš.",
      ],
      "first-quarter:scorpio": [
        "Škorpijon stoji v kvadratu s Soncem v Levu: kar pokažeš, proti temu, kar skrivaš. Nekaj, kar se je začelo v dobrem razpoloženju, lahko zdaj odkrije občutljivo mesto. Vprašaj se, česa ne bi rad, da kdo izve, in premisli, ali bi to povedal eni zaupni osebi. Olajšanje je lahko večje od tveganja.",
      ],
      "full:aquarius": [
        "Polna Luna v Vodnarju, nasproti Sonca v Levu, meri tvojo zgodbo ob zgodbi skupine. Si del nečesa večjega ali samo stojiš zraven? Spomni se prijateljev, ciljev in skupnosti, ki jim pripadaš. Kateri poznajo pravega tebe? Pošlji sporočilo nekomu, ki te je videl v najslabši izdaji in ostal. Nato se vprašaj, kaj lahko vrneš, česar ne more dati nihče drug.",
      ],
      "last-quarter:gemini": [
        "Zadnji krajec v Dvojčkih pride s preveč odprtimi zavihki, včasih tudi dobesedno. Nekaj jih zapri. Odjavi se s seznamov, izbriši osnutke, odgovori ali arhiviraj. Vprašaj se, kateri pogovor je trajal dovolj dolgo, in ga pripelji do prijaznega konca.",
      ],
      "new:virgo": [
        "Drugi mlaj v enem mesecu ti da drugo priložnost za začetek, tokrat v Devici. Pozabi na velike geste. Poglej svoja jutra, svojo mizo, način, kako ravnaš s telesom. Katera majhna navada bi olajšala vse drugo? Začni jutri in naj bo dolgočasna. Napredek po meri Device je niz drobnih popravkov, ti pa se seštevajo hitreje, kot bi pričakoval.",
      ],
      "first-quarter:sagittarius": [
        "Strelec stoji v kvadratu s Soncem v Devici, zato tvoj skrben načrt prosi za malo prostora za tek. Če si obtičal v podrobnostih, za eno uro poglej na stvari od daleč. Vprašaj se, čemu služi vse to urejanje. Malo širši namen lahko olajša drobna opravila.",
      ],
      "full:pisces": [
        "Polna Luna v Ribah, nasproti Sonca v Devici, postavi nadzor ob predajo. Morda si trdo delal na podrobnostih, pa vseeno čutiš, da ti nekaj polzi med prsti. Pusti. Vzemi si en večer premora od reševanja in opazi, kaj čutiš, ko se ustaviš. Žalost, olajšanje in utrujenost so vse koristni podatki. Vprašaj se, kje bi lahko bolj zaupal procesu in kje bi te jasna meja res zaščitila.",
      ],
      "last-quarter:cancer": [
        "Ta zadnji krajec pade na sam začetek Raka, ko se poletni tempo umirja. Katero staro družinsko vlogo še igraš iz navade? Lahko imaš rad, ne da bi bil ves čas dežuren. Izberi eno majhno obveznost, ki jo boš ta teden vrnil.",
        "Tokrat Luna pride do konca Raka, zato je razpoloženje pripravljeno iti naprej. Uredi škatlo starih papirjev ali fotografij in obdrži samo tisto, kar te pogreje. Spomin je dober gost, ti pa odločaš, koliko prostora mu daš.",
      ],
      "new:libra": [
        "Mlaj v Tehtnici se začne z vprašanjem o tem, kako ravnaš z drugimi. Kje rečeš ja, misliš pa ne? Izberi eno zvezo, ki jo želiš spraviti v boljše ravnovesje, in začni pri nečem majhnem in konkretnem: kdo načrtuje, kdo plača, kdo se prvi opraviči. Nato poglej lepo plat tega znamenja. Bolj pospravljena soba ali en lep predmet lahko olajšata, da si do ljudi pravičen.",
      ],
      "first-quarter:capricorn": [
        "Kozorog stoji v kvadratu s Soncem v Tehtnici: ugajanje drugim sreča dokončanje dela. Odločitev, ki jo odlagaš, da bi ohranil mir, je morda zdaj treba sprejeti. Določi si rok, povej ga eni osebi in sprejmi, da je lahko kdo malo razočaran.",
      ],
      "full:aries": [
        "Polna Luna v Ovnu, nasproti Sonca v Tehtnici, potegne na plan razliko med tem, kar želiš, in tem, kar vse osreči. Živci so lahko tanki, zato se pred odgovorom sprehodi. Kaj požiraš zaradi miru v hiši? Povej preprosto, brez obtoževanja, in začni z besedo jaz. Jeza je pogosto znak, da je bila meja prestopljena, in to je vredno vedeti.",
      ],
      "full:taurus": [
        "Polna Luna v Biku, nasproti Sonca v Škorpijonu, vpraša, kaj ti zares daje varnost. Poglej, kaj imaš: prihranke, zdravje, prijatelja, ki se oglasi ob polnoči. Nato poglej, česa se bojiš izgubiti. Oboje je lahko res v isti noči. Pred spanjem naredi nekaj počasnega in telesnega, kot je kuhanje, raztezanje ali dolg sprehod, in pusti telesu, da te spomni, kaj je trdno.",
      ],
    },
  },

  mercury: {
    crumb: "Retrogradni Merkur",
    hub: {
      h1: "Ali je Merkur zdaj retrograden?",
      title: "Retrogradni Merkur: ali je zdaj? Datumi 2026 in 2027",
      description: "Ali je Merkur danes retrograden? Odgovor z datumom, vsako obdobje v letih 2026 in 2027 s senco in znamenji ter kaj narediti, brez strahu.",
      blocks: [
        { id: "what", title: "Kaj retrogradno v resnici pomeni", paras: [
          "Merkur se ne obrne nazaj. Retrogradnost je navidezno gibanje, nekaj, kar vidimo z Zemlje. Merkur obkroži Sonce v približno 88 dneh, veliko hitreje od nas, in nas trikrat ali štirikrat na leto prehiti po notranji strani. Medtem je videti, kot da se ustavi, se približno tri tedne glede na zvezde premika nazaj, se znova ustavi in nadaljuje pot.",
          "Predstavljaj si dva tekača na stezi. Ti tečeš po zunanjem pasu, Merkur po notranjem in je veliko hitrejši. Večino časa je videti, kot da drsi v eni smeri čez daljno tribuno. Vsakič, ko te prehiti za cel krog, nekaj časa prečka tribuno v nasprotni smeri. Nikoli se ni obrnil. Spremenil se je le kot med vama. Astronomi tema točkama obrata pravijo postaji, datumi na tej strani pa so izračunani iz dejanskega položaja planeta.",
        ] },
        { id: "shadow", title: "Kaj so obdobja sence", paras: [
          "Preden se ustavi, Merkur prepotuje isti del zodiaka, po katerem se bo pozneje vrnil. Ta uvod je senca pred retrogradnostjo. Ko spet krene naprej, isti teren prečka še tretjič, dokler ne preide točke, kjer se je prvič ustavil. Ta zaključek je senca po retrogradnosti. Astronomsko so to čisto navadni dnevi. Astrologi z njimi označijo čas pred retrogradnostjo in po njej, datume pa je preprosto izračunati, zato jih navajamo.",
        ] },
        { id: "people", title: "Kaj ljudje povezujejo z njim", paras: [
          "V astrologiji Merkur predstavlja sporočila, potovanja, trgovino in način, kako mislimo, zato je Merkur, ki gre nazaj, postal okrajšava za zmešane niti: izgubljeno pošiljko, vlak z zamudo, narobe razumljeno sporočilo, bivšega, ki se pojavi od nikoder. Zamisel je stara in je dobra za šale.",
          "A vlaki zamujajo vsak mesec, spomin pa ima raje trenutke, ki se ujemajo z zgodbo. Ne poznamo nobenega resnega dokaza, da bi telefoni odpovedovali ali posli propadali zaradi Merkurjevega navideznega gibanja, in ne bi ti svetovali, da zaradi tega preurejaš življenje. Izročilo v resnici ponuja reden opomnik, da upočasniš in stvari preveriš. To je koristno in nič ne stane.",
        ] },
        { id: "do", title: "Kaj se splača narediti", list: [
          "Preberi, preden pošlješ, še posebej tisto, kar je nastalo v jezi.",
          "Naredi varnostno kopijo telefona in prenosnika. Naredi jo zato, ker so kopije dobre, koledar pa naj bo le opomnik.",
          "Pred potjo dvakrat preveri rezervacije, ure in naslove.",
          "Vrni se k nečemu nedokončanemu: osnutku, popravilu, tečaju, sporočilu, ki ga dolguješ.",
          "Vprašaj se, kaj si morda narobe razumel. Ponovi, kar si slišal.",
          "Nadaljuj z resničnim življenjem. Če moraš kaj podpisati, kupiti ali rezervirati, preberi pozorno in naredi to, tako kot vsak drug mesec.",
        ] },
        { id: "houses", title: "Kako ga beremo za tvoje znamenje", paras: [
          "Vsaka letna stran ima tabelo za vseh 12 znamenj. Hiše štejemo od tvojega sončnega znamenja, eno celo znamenje na hišo, tako kot v dnevnem horoskopu. Merkurjevo znamenje nato pade na eno področje tvojega življenja: denar, dom, partnerje, delo. Če poznaš svoj ascendent, preberi tabelo tudi zanj, ker ti morda bolj ustreza.",
        ] },
      ],
      faq: [
        ["Ali je retrogradni Merkur slab?", "Ni. Gre za ponavljajoč se prizor na nebu, ki traja približno tri tedne. Nekaterim je koristna priložnost, da stvari premislijo. Če opaziš več zmede kot običajno, to vzemi kot razlog, da preveriš dvakrat, brez vsakega strahu."],
        ["Ali lahko podpišem pogodbo ali potujem, ko je Merkur retrograden?", "Lahko. V teh tednih se sprejme veliko dobrih odločitev. Preberi, kar podpisuješ, in preveri rezervacije, z enako pozornostjo kot sicer. Ne odlagaj nečesa, kar potrebuješ, zaradi datuma v koledarju."],
        ["Kako pogosto je Merkur retrograden?", "Leta 2026 in leta 2027 po trikrat, v nekaterih koledarskih letih pa tudi štirikrat. Vsako obdobje traja približno tri tedne. Na straneh za posamezno leto so natančni datumi."],
        ["Ali se Merkur res premika nazaj?", "Ne. Sonce ves čas obkroža v isti smeri. Z Zemlje je le videti, kot da gre nazaj, ko nas prehiteva po svoji manjši, hitrejši poti."],
        ["Zakaj nekatere strani navajajo drug dan?", "Postaje se zgodijo v enem točnem trenutku, zato je koledarski datum odvisen od časovnega pasu. Mi kažemo ljubljanski čas, enak kot v Berlinu ali na Dunaju. Dlje proti zahodu ali vzhodu se datum lahko premakne za en dan."],
      ],
    },
    answer: {
      retrograde: (d) => `Da. Merkur je retrograden od ${dGen(d.since)}, ${d.signIn}. Naprej se spet obrne ${dGen(d.direct)}, senca pa se konča ${dGen(d.shadowEnd)}.`,
      "pre-shadow": (d) => `Še ne. Merkur je ${dGen(d.since)} vstopil v senco pred retrogradnostjo, retrograden pa postane ${dGen(d.retro)}, ${d.signIn}.`,
      "post-shadow": (d) => `Ne. Merkur se je ${dGen(d.since)} obrnil naprej. V senci po retrogradnosti ostane do ${dGen(d.shadowEnd)}.`,
      clear: (d) => `Ne. Merkur se giblje naprej. Naslednja retrogradnost se začne ${dGen(d.retro)}, ${d.signIn}, senca pred njo pa ${dGen(d.shadowStart)}.`,
    },
    asOf: (date) => `Preverjeno po izračunanem položaju planeta za ${date}. Stran se osveži vsako noč.`,
    live: { question: "Ali je Merkur retrograden prav zdaj?", note: "Določi se za današnji datum, ko odpreš stran. Datumi so po uri v Ljubljani, Berlinu in na Dunaju." },
    nowTitle: "Merkur trenutno", nextTitle: "Naslednji datumi retrogradnega Merkurja",
    head: { stage: "Faza", date: "Datum", time: "Čas", position: "Položaj", period: "Retrogradno", signs: "Znamenja", shadow: "S senco", sign: "Znamenje", house: "Hiša", focus: "Vredno pogleda" },
    stage: { preShadow: "Začetek sence pred retrogradnostjo", retro: "Postane retrograden", direct: "Krene naprej", postShadow: "Konec sence po retrogradnosti", moves: (signTo) => `Vrne se ${signTo}` },
    clock: "Časi so po ljubljanskem času, ki velja tudi v Zagrebu, na Dunaju in v Berlinu.",
    range: (from, to) => `od ${dGen(from)} do ${dGen(to)}`,
    year: {
      h1: (y) => `Retrogradni Merkur ${y}: vsi datumi in obdobja sence`,
      title: (y) => `Retrogradni Merkur ${y}: datumi, senca in znamenja`,
      description: (y, n) => `Merkur je leta ${y} retrograden ${n}. Vsi datumi postaj, obdobja sence in znamenja ter kaj vsako obdobje lahko pomeni za tvoje znamenje, hišo za hišo.`,
      lead: (y, n, list) => `Merkur je leta ${y} retrograden ${n}: ${list}.`,
      overviewTitle: (y) => `Datumi retrogradnega Merkurja ${y}`,
      periodTitle: (range, signs) => `${cap(range)}: ${signs}`, bySignTitle: (signs) => `Za vsako znamenje: ${signs}`,
      bySignCaption: "Hiše se štejejo od tvojega sončnega znamenja, eno celo znamenje na hišo. Dve številki pomenita, da Merkur med obdobjem zamenja znamenje.",
      intro: {
        2026: ["Leta 2026 vsaka retrogradnost ostane znotraj enega znamenja: Ribi, Rak in nato Škorpijon. Vsa tri so vodna znamenja, zato se pregledovanje bolj kot papirjev dotika čustev, spominov in zaupanja. To je razlaga, ne napoved. Datumi so astronomija, kaj boš z njimi naredil, pa je odvisno od tebe."],
        2027: ["Leta 2027 se vsaka retrogradnost začne v vodnem znamenju in zdrsne nazaj v zračno znamenje pred njim: iz Rib v Vodnarja, iz Raka v Dvojčka, iz Škorpijona v Tehtnico. Tako ima vsako obdobje dve poglavji, čustva pa se navadno pretresejo v pogovoru, še preden se pregled konča. Tvoja hiša se med potjo zamenja, zato tabele kažejo dve številki."],
      },
      qWhen: (y) => `Kdaj je Merkur retrograden leta ${y}?`, aWhen: (y, list) => `Leta ${y} je Merkur retrograden ${list}.`,
      qShadow: (y) => `Kdaj so obdobja Merkurjeve sence leta ${y}?`, aShadow: (list) => `S senco pred retrogradnostjo in po njej obdobja trajajo ${list}.`,
      qSigns: (y) => `Skozi katera znamenja gre retrogradni Merkur leta ${y}?`, aSigns: (list) => `Medtem ko je retrograden, gre Merkur skozi ta znamenja: ${list}.`,
    },
    periods: {
      "2026:pisces": {
        paras: ["V Ribah Merkur zamenja natančnost za razpoloženje. Misli prihajajo kot podobe in napol zapomnjene pesmi, ne kot seznami, zato je to naravno okno, da znova prebereš, kaj si čutil, ne le, kaj je bilo izrečeno. Zvezek imej pri roki. Stare sanje in nedokončana ustvarjalna dela se lahko vrnejo in si zaslužijo uro tvojega časa.", "S praktične strani dvakrat preveri tisto, kar Ribi rade zameglijo: ure, zneske, kdo je pristal na kaj. Kratek pisni povzetek po pogovoru prihrani veliko poznejšega ugibanja."],
        bySign: ["Tih čas. Stare skrbi lahko pridejo na plan, zato jih zapiši, namesto da jih ponoči prežvekuješ.", "Prijatelji in skupine. Zaspanemu skupinskemu klepetu ali skupnemu načrtu bi prišla prav iskrena osvežitev.", "Delo in ugled. Preveri, kaj je bilo obljubljeno šefu ali stranki, preden obljubiš še kaj.", "Učenje in potovanja. Znova preveri rezervacije in se vrni k tečaju, ki je obstal.", "Skupni denar in zaupanje. Znova preberi skupni račun ali kredit in vprašaj, kaj še dolguješ.", "Partnerji. Ponovi, kar si slišal, preden odgovoriš. Stari pogovori morda potrebujejo drugi krog.", "Dnevna rutina. Preglej navade, ki te utrujajo, in popravi en majhen sistem v službi.", "Veselje in romantika. Stara ljubezen ali star konjiček se lahko vrne. Odloči, kaj želiš od tega.", "Dom in družina. Znova odprite stanovanjsko vprašanje in poiščite manjkajoče papirje.", "Sporočila in kratke poti. Upočasni odgovore in naslov preveri dvakrat.", "Denar in vrednote. Preglej naročnine in se vprašaj, kaj v resnici plačuješ.", "Ti, v ogledalu. Premisli, kako deluješ na druge, in si daj prostor, da spremeniš mnenje."],
      },
      "2026:cancer": {
        paras: ["Ko se Merkur vrača skozi Raka, glavno besedo prevzame spomin. Stare fotografije, družinske zgodbe in vonj neke kuhinje so lahko bližje od letošnjega seznama opravil. Mnogi retrogradnost v Raku izkoristijo, da pokličejo starša, uredijo škatlo papirjev ali končno odgovorijo na sporočilo od doma.", "Če se družinski pogovor ponavlja, opazi čustvo pod besedami. Kako se odzoveš, lahko spremeniš, tudi ko tema ostane ista."],
        bySign: ["Domači teren. Družinski pogovori se lahko vrtijo v krogu, zato poslušaj, kaj stoji pod staro pritožbo.", "Sosedje, bratje in sestre, dnevna sporočila. Pošlji prijazno sporočilo, ki ga v glavi pišeš že ves teden.", "Tvoje navade pri denarju. Poglej, za kaj zapravljaš zaradi tolažbe in ali te to še tolaži.", "Tvoja razpoloženja. Dovoli si, da si ta mesec počasnejši, in premisli odločitev, sprejeto v naglici.", "Ozadje tvojega uma. Spanec, sanje in stara obžalovanja prosijo za tiho uro z zvezkom.", "Tvoja druščina. Nekdo iz stare skupine se lahko oglasi. Poglej, ali ti vez še ustreza.", "Kariera in družina trčita. Znova poglej, kako deliš čas med njima.", "Prepričanja od doma. Preveri, katera mnenja so tvoja in katera si podedoval.", "Skupna sredstva. Družinski denar ali dolgovi lahko zahtevajo jasen, miren pogovor.", "Tesne vezi. Stare zamere lahko pridejo na dan. Vprašaj, preden domnevaš, kaj je kdo mislil.", "Dnevna skrb. Vrni se k obrokom, spancu in opravilom, ki vedno znova padejo nate.", "Igra in otroci. Znova odpri nekaj, kar ti je bilo všeč v otroštvu, samo iz veselja."],
      },
      "2026:scorpio": {
        paras: ["Škorpijon bere med vrsticami, retrogradnost pa tu izostri sum enako kot uvid. Morda boš opazil, kaj je izpuščeno iz pogodbe, zgodbe ali opravičila. Preden kaj ukreneš, se vprašaj: ali to vem ali se tega bojim?", "To je močno obdobje za raziskovanje, za soočenje s številko, ki se ji izogibaš, in za iskrene pogovore o denarju ali zaupanju. Z obtožbami pojdi počasi. Vprašanje odpre več vrat."],
        bySign: ["Dolgovi in zaupanje. Preberi drobni tisk pri vsem skupnem in postavi neposredno vprašanje.", "Partnerjeve skrbi. Nekaj skritega lahko pride na plan. Pusti, da pove do konca, preden odgovoriš.", "Delovne navade. Izkoplji pravi vzrok težave, ki se ponavlja, namesto da jo krpaš.", "Ljubezen in ustvarjalnost. Stara simpatija ali opuščen projekt te lahko potegne nazaj. Vprašaj, zakaj ravno zdaj.", "Družinske zadeve in popravila doma. Poglej pod deske, dobesedno ali ne.", "Besede z ostrino. Preberi ostro sporočilo še enkrat, preden ga pošlješ.", "Tvoji prihranki. Ugotovi, kam denar v resnici odteka, brez sramotenja sebe.", "Tvoji nagibi. Morda se boš videl jasneje, kot je prijetno. Uporabi to nežno.", "Kar obdržiš zase. Zasebnemu strahu daj eno uro na papirju.", "Zavezništva. Preveri, komu v svoji skupini res zaupaš in koga držiš iz navade.", "Moč v službi. Poteza v karieri naj bo najprej premišljena na samem, šele nato objavljena.", "Poglobljeno učenje. Vrni se k vprašanju, ki te muči že leta, in preberi nekaj zahtevnega."],
      },
      "2027:pisces>aquarius": {
        paras: ["To obdobje se začne v Ribah in sredi poti zdrsne nazaj v Vodnarja. Prvi del je notranji: čustva, sanje, stvari, ki bi jih težko spravil v elektronsko pošto. Drugi je hladnejši in bolj družaben, dober za preverjanje zamisli s prijatelji ali za premislek o svojem mestu v skupini.", "Spremljaj predajo. Kar je v prvem tednu ostalo zasebni občutek, lahko v tretjem postane nekaj, kar končno znaš razložiti. Tabela pokaže dan, ko Merkur zamenja znamenje."],
        bySign: ["Od zasebnih skrbi do prijateljev, ki jih lahko slišijo. Spusti eno osebo noter.", "Skupinski načrti preidejo v vprašanja o delu. Preveri, kdo zares kaj dela.", "Premislek o karieri lahko pripelje do tečaja ali poti. Primerjaj zapiske, preden se zavežeš.", "Velike zamisli srečajo proračun. Vprašaj, koliko načrt stane in kdo deli račun.", "Skupni denar postane pogovor s partnerjem. Prinesi številke in ohrani miren ton.", "Pogovor s partnerjem preide v dnevne navade. Dogovorita se, kdo opravi katero delo.", "Rutina se umakne igri. Spusti eno obveznost in se vrni h konjičku, ki ga pogrešaš.", "Romantika in dom se srečata. Premisli, koga spuščaš v svoj zasebni prostor.", "Vprašanje doma je treba izreči na glas. Pokliči brata ali soseda, ki ga zadeva.", "Besede postanejo denar. Znova preberi račun, ponudbo, pogoje dela.", "Tvoje vrednote se ti vračajo. Vprašaj se, ali so tvoji stroški še podobni tebi.", "Začneš v svojem znamenju in končaš za kulisami. Počitek je del pregleda."],
      },
      "2027:cancer>gemini": {
        paras: ["Najprej dom, nato naslovi. Merkur vrnitev začne skozi Raka, kjer ton dajeta spomin in družina, nato pa zdrsne v Dvojčka, eno od svojih znamenj, kjer se kopičijo novice, opravki in sporočila. Dvojčka imata rada tudi dvojni pomen, zato preberi, preden odgovoriš.", "Ker sta Dvojčka Merkurjev dom, je to obdobje lahko bolj natrpano od drugih. Seznami naj bodo kratki, načrte potrdi pisno in pusti dodaten dan za vse, kar je odvisno od tujih odgovorov."],
        bySign: ["Družinski pogovor preide v navadno logistiko. Dogovorite se za datume, prevoz in ključe.", "Sporočila vodijo k denarju. Opomni na neplačano uslugo ali pošlji račun.", "Merkur vlada tvojemu znamenju in se vrača domov. Preglej proračun, nato še svoje načrte.", "Obdobje se začne pri tebi, nato pa se obrne navznoter. Pusti prostor za dremež in zasebno razmišljanje.", "Stara čustva pridejo na plan, prijatelji pa jih pomagajo urediti. Pokliči tistega, ki pozna zgodbo.", "Tvoj vladajoči planet gre od skupnosti h karieri. Cilj predelaj, preden ga predstaviš.", "Delovne obveznosti se umaknejo večjim vprašanjem. Vprašaj, kaj te to delo uči.", "Prepričanje se preizkusi z resničnim vložkom. Preveri dejstva, kjer sta v igri denar ali zaupanje.", "Skupne finance preidejo v pogovor s partnerjem. Številko izreci na glas.", "Tema zveze pade v tvoj koledar. Popravi majhno dnevno navado za trenjem.", "Delovni ritem popusti. Preglej, koliko dela imaš, nato pusti čas za nekaj zabavnega.", "Ustvarjalno delo sreča domače življenje. Pospravi kot, v katerem lahko star projekt spet zaživi."],
      },
      "2027:scorpio>libra": {
        paras: ["Resen začetek in diplomatski konec. V Škorpijonu Merkur koplje za tistim, kar je pod površjem. Ko se vrne v Tehtnico, se vprašanje premakne s tega, kaj je res, na to, kaj je pošteno, dogovori s partnerji ali sodelavci pa pridejo na preverjanje.", "To je koristen vrstni red. Najprej si iskren do sebe, nato premisliš, kako to povedati, da te druga stran lahko sliši. Odložen pogovor, ki se zgodi ob pravem trenutku, je redko zaman."],
        bySign: ["Vprašanja zaupanja pridejo na plan. Pogovori se s partnerjem, namesto da ugibaš.", "Napet pogovor se lahko poleže v boljše dnevne dogovore. Zapiši, kdo je pristal na kaj.", "Merkur vodi tvoje znamenje. Uredi sisteme v službi, nato se vrni k temu, kar rad ustvarjaš.", "Želja sreča dom. Pogovori se o tem, kaj si želiš od družinskega časa to jesen.", "Zasebna družinska zadeva prosi za preproste besede. Izberi eno osebo, ki ji boš povedal najprej.", "Tvoj vladajoči planet gre skozi pogovor in denar. Zneske potrdi pisno, dvakrat.", "Najprej pride proračun, nato podoba. Odloči, po čem želiš, da te poznajo.", "Žaromet namenoma ugaša. Premisli, kako se predstavljaš, nato si vzemi en tih teden.", "Zasebni dvomi najdejo prostor med prijatelji. Prosi za eno iskreno mnenje.", "Znanci pomagajo pri vprašanju kariere. Poišči nekdanjega sodelavca, preden se odločiš.", "Vprašanje kariere postane filozofsko. Poglej dolgi rok, preden zamenjaš smer.", "Velika zamisel prosi za pozoren pogled na stroške in obveznosti. Vprašaj, koga še zadeva."],
      },
    },
  },
};
