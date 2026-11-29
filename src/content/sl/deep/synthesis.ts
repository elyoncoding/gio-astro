import type { Element } from "@/engine/zodiac";
import type { AttachStyle, Dosha } from "@/engine/quizzes";
import type { Temperament } from "@/engine/bigfive";

type E4 = Record<Element, string>;

/** Sun element × Moon element: how your core self and your emotional self speak to each other. */
export const sunMoon: Record<Element, E4> = {
  fire: {
    fire: "Tvoje jedro in tvoj čustveni jaz goreta z istim ognjem. Tisto, kar si želiš, in tisto, kar čutiš, si redko nasprotujeta. Poznaš svoje srce in ravnaš po njem. Dar je ogromna življenjska moč in iskrenost; tveganje je, da v tebi ni vode, ki bi te ohladila, zato moraš počitek in razmislek izbrati namenoma.",
    earth: "Tvoje ognjeno jedro si želi pustolovščin in dejanj, tvoje zemeljsko srce pa varnosti, udobja in stvari, ki trajajo. Morda začutiš vlečenje drzne zamisli, potem pa potrebuješ čas, da se prepričaš, da je trdna. Skupaj iz tebe naredita redek tip: navdihnjenega graditelja, ki sanje dejansko dokonča.",
    air: "Ogenj in zrak se hranita: tvojo voljo razpihujejo zamisli in pogovori, občutki pa hitro potujejo skozi besede. Si živahen, prepričljiv in optimističen. Tvoja rast je, da se dovolj upočasniš, da občutiš, kar misliš, in ne le misliš, kar čutiš.",
    water: "Tvoje ognjeno jedro je drzno in obrnjeno navzven, srce pa je globoko, občutljivo morje. Tisti od zunaj vidijo morda le samozavest; bližnji vedo, koliko čutiš. Para nastane, ko ogenj sreča vodo. Zmoreš silovito strast, lahko pa te tudi preplavi. Spoštuj oboje: dejanja za ogenj, tišino za vodo.",
  },
  earth: {
    fire: "Tvoje jedro je stanovitno in praktično, tvoje čustveno življenje pa ima iskro ognja. Čutiš drzno in se odzivaš hitro, včasih presenetiš ljudi, ki so mislili, da si miren. Zemlja da tvojemu ognju ognjišče, ogenj tvoji zemlji toplino in zagon.",
    earth: "Tvoje jedro in tvoje srce sta oba iz zemlje: prizemljena, zvesta, praktična in potrpežljiva. Veš, kaj ceniš, in k temu vztrajno gradiš. Ljudem daješ občutek varnosti, kot luč, ki ostane prižgana pred vrati. Tvoje tveganje je, da se zatakneš: izbiraj majhne odmerke novosti, da prst ostane rodovitna.",
    air: "Tvoje praktično jedro sreča srce, ki predeluje skozi zamisli in pogovor. Svoje občutke morda analiziraš in okoli njih nato zgradiš smiselne načrte. Združuješ zdravo pamet in radovednost: odlično za reševanje resničnih težav, če le pustiš občutkom, da se jih čuti, ne le razvrsti.",
    water: "Zemlja in voda naredita vrt. Tvoje jedro je praktično in stanovitno, srce globoko, skrbno in intuitivno. Naravno neguješ ljudi in stvari, najvarneje pa se počutiš ob zvestih ljudeh in v pravem domu. Varuj se skrbi in pretirane skrbnosti: ti si prst, ne ves gozd.",
  },
  air: {
    fire: "Tvoje misleče jedro prižge ognjeno srce. Strastno čutiš do idej, ljudi in stvari, v katere verjameš, in občutke hitro izrečeš. Navdihuješ, greješ in si malo nestrpen. Pusti, da nekateri občutki malo povrejo, preden postanejo izjave.",
    earth: "Tvoje zračno jedro obožuje ideje, srce pa si želi trdnih tal. Morda sanjaš na veliko, varno pa se počutiš šele, ko je načrt praktičen. To ti da nenavaden dar: zamisli spremeniš v resničnost. Ne pozabi pustiti srcu, da uživa v preprostih udobjih, ne le v načrtih.",
    air: "Tvoje jedro in srce živita v zraku: občutke razumeš tako, da o njih razmišljaš in govoriš, in da se počutiš blizu, potrebuješ miselno povezanost. Odprt si, družaben in pošten. Tveganje je življenje v glavi. Tudi tvoje telo in globlji občutki si zaslužijo glas.",
    water: "Tvoje misleče jedro sreča globoko, čustveno srce. Ljudi lahko razumeš z umom in jih začutiš z intuicijo: močna mešanica za pisanje, svetovanje ali umetnost. Včasih um poskuša razložiti stran tisto, kar srce ve; pusti, da se pogovarjata.",
  },
  water: {
    fire: "Tvoje jedro je globoko in čuteče, srce pa se odziva z ognjem: hitro, strastno, včasih divje. Morda si občutljiv, potem pa nenadoma drzen. Tvoja strast varuje tvojo mehkobo, tvoja mehkoba pa tvoji strasti daje smisel.",
    earth: "Tvoje vodno jedro je intuitivno in čuteče, srce pa išče trdna tla. Čutiš globoko, potem pa se pomiriš z rutino, udobjem in praktično skrbjo. Skrbiš za ljudi in ostajaš stanoviten, zato te drugi doživljajo kot svoj varen kraj.",
    air: "Tvoje jedro je globoko in čustveno, srce pa predeluje z nekaj razdalje, skozi razumevanje in pogovor. Stvari lahko čutiš silovito, potem pa stopiš korak nazaj, da jih analiziraš. To ti da hkrati empatijo in razgled.",
    water: "Tvoje jedro in tvoje srce sta oba oceana. Čutiš vse, zaznaš neizrečeno in ljubiš z vsem bitjem. Vodi te intuicija. Izziv so meje: vedeti, kateri občutki so tvoji. Tudi voda potrebuje strugo, da lahko teče močno.",
  },
};

/** Attachment × Venus element: how your attachment pattern colours your style of love. */
export const attachVenus: Record<AttachStyle, E4> = {
  secure: {
    fire: "Tvoja varna osnova da ognjeni Veneri nekaj dragocenega: strast brez panike. Lahko osvajaš, se spogleduješ in oboževaš, ne da bi v zameno potreboval nenehne dokaze.",
    earth: "Varnost in zemeljska Venera iz tebe naredita enega najbolj zanesljivih ljubimcev v zodiaku: zvestega, čutnega in mirnega. Ne pozabi dodati presenečenj.",
    air: "Tvoje varno srce in zračna Venera naredita, da je ljubezen podobna dobremu prijateljstvu: iskrena, lahka in enakopravna.",
    water: "Tvoja varna osnova vodni Veneri omogoči, da ljubi z vsem srcem in se v tem ne utopi. Lahko si nežen in vseeno ohraniš svojo obliko.",
  },
  anxious: {
    fire: "Tvoja ognjena Venera ljubi drzno, tesnobna navezanost pa lahko to drznost spremeni v lovljenje. Ko si negotov, se ustavi, preden greš za kom: strast pristane bolje, ko ni preoblečen strah.",
    earth: "Tvoja zemeljska Venera si želi stanovitne zvestobe, tesnobna navezanost pa opazi vsak njen tresljaj. Najbolj te pomirijo konkretni, dosledni partnerji; povej jim, da je zate predvidljivost romantika.",
    air: "Tvoja zračna Venera ljubi z besedami, tesnoba pa te lahko žene, da vsako sporočilo bereš znova in znova. Prosi za pogovor, ki ga potrebuješ, namesto da razvozlavaš tistega, ki si ga dobil.",
    water: "Tvoja vodna Venera ljubi s popolno predanostjo, tesnoba pa lahko sproži strah pred oseko. Če se zasidraš v prijateljstvih in rutinah, ljubezen ne postane ves tvoj ocean.",
  },
  avoidant: {
    fire: "Tvoja ognjena Venera močno čuti privlačnost, izogibajoči vzorec pa jo lahko nenadoma ohladi, ko postane resno. Opazi trenutek, ko bi rad zbežal. Pogosto pride tik pred pravo bližino.",
    earth: "Tvoja zemeljska Venera je zvesta, izogibajoči vzorec pa ljubezen kaže z dejanji namesto z občutki. Partnerji morda potrebujejo tudi besede; že nekaj jih naredi veliko.",
    air: "Zračna Venera in izogibajoča navezanost naredita, da imaš v ljubezni rad svobodo in prijateljstvo, občutke pa držiš na ravni misli. Da nekomu pokažeš svojo mehkejšo plat, je tvoja naslednja pustolovščina.",
    water: "Tvoja vodna Venera čuti zelo veliko, izogibajoči vzorec pa to morda skrije. Nekoga lahko ljubiš silovito, s previdne razdalje. Počasi spusti k sebi eno osebo.",
  },
  fearful: {
    fire: "Tvoja ognjena Venera drvi proti ljubezni, strah pa te vleče nazaj: privlačenje in odrivanje, ki se lahko zdi dramatično. Počasni, stanovitni partnerji dajo tvojemu ognju varno ognjišče.",
    earth: "Tvoja zemeljska Venera hrepeni po stabilnosti, strah pa ji otežuje zaupanje. Zaupanje gradi z majhnimi izpolnjenimi obljubami in pusti času, da naredi svoje tiho delo.",
    air: "Tvoja zračna Venera si želi povezanosti skozi pogovor, strah pa te lahko žene v preizkušanje ali umik. Most je pogosto to, da svoje mešane občutke poimenuješ na glas.",
    water: "Tvoja vodna Venera močno ljubi in močno skrbi. Nežni, dosledni ljudje in podporna prijateljstva pomagajo tvojemu srcu, da se nauči, da je ljubezen lahko varna.",
  },
};

/** Big Five emotional sensitivity (N band) × Moon element. */
export const sensitivityMoon: Record<"low" | "mid" | "high", E4> = {
  low: { fire: "Ognjena Luna in miren živčni sistem pomenita, da hitro začutiš in si hitro opomoreš: odporen duh.", earth: "Zemeljska Luna in mirni živci te naredijo nenavadno stanovitnega; v krizah se ljudje naslonijo nate.", air: "Zračna Luna in stanovitni živci ti omogočajo, da o občutkih govoriš jasno in mirno.", water: "Tvoja vodna Luna čuti vse, živčni sistem pa ostaja stanoviten: globina brez utapljanja." },
  mid: { fire: "Tvoja ognjena Luna vzplamti in se umiri; zmerna občutljivost pomeni, da stres čutiš, a se pobereš.", earth: "Zemeljska Luna in uravnotežena občutljivost ti dajeta mir, pod katerim so resnični občutki.", air: "Zračna Luna ti pomaga, da se o stresu pogovoriš, in navadno najdeš ravnovesje.", water: "Tvoja vodna Luna čuti veliko, s časom in skrbjo pa si navadno opomoreš." },
  high: { fire: "Ognjena Luna in visoka občutljivost lahko naredita, da so čustva kot požar v naravi. Telesni izhodi in hladilni premori so tvoje najboljše zdravilo.", earth: "Tvoja zemeljska Luna si želi miru, občutljivi živčni sistem pa začne skrbeti, ko ga ne najde. Rutine in narava so zate še posebej zdravilne.", air: "Zračna Luna in visoka občutljivost lahko občutke spremenita v dirjajoče misli. Pisanje in pogovor z eno mirno osebo pomagata zjasniti nebo.", water: "Vodna Luna in visoka občutljivost iz tebe naredita čustveni ocean. Potrebuješ redno samoto, nežne ljudi in jasne meje, tvoja empatija pa je pravi dar." },
};

/** Conscientiousness band × Sun modality: how you work. */
export const workStyle: Record<"low" | "mid" | "high", Record<"cardinal" | "fixed" | "mutable", string>> = {
  low: { cardinal: "Rad začenjaš in delaš prožno: odlično zaganjaš, manj te mika vzdrževanje. Poveži se s tistimi, ki dokončujejo.", fixed: "V namenu si stanoviten, v načinu sproščen: zvest cilju, pot pa improviziraš.", mutable: "Prilagodljiv si do konca: odličen v kaosu, rutina pa ti je izziv. Zunanji roki so tvoji prijatelji." },
  mid: { cardinal: "Stvari sprožiš, ko je pomembno, pa znaš organizirati tudi nadaljevanje.", fixed: "Vztrajaš z uravnoteženo disciplino: trdovratno, a ne togo.", mutable: "Zlahka se prilagodiš, pa se znaš tudi organizirati, ko je treba." },
  high: { cardinal: "Začneš in dokončaš: naravni vodja, ki načrte naredi in jih izpelje.", fixed: "Zanesljiv si brez popuščanja: ko se zavežeš, stvar izpelješ do konca.", mutable: "Prožnost združuješ z disciplino: načrte znaš prilagoditi, ne da bi izgubil kakovost." },
};

/** Dosha × temperament: your body and mind pattern. */
export const doshaTemperament: Record<Dosha, Record<Temperament, string>> = {
  vata: { sanguine: "Zračno telo, zračen um: lahkoten, hiter in družaben. Prizemljujoče rutine poskrbijo, da se tvoja iskrivost ne spremeni v razpršeno utrujenost.", choleric: "Hitro, zračno telo z ognjenim zagonom: v sunkih močno pritiskaš. Pazi na zaloge energije.", melancholic: "Lahko telo z globokim, premišljenim umom: ustvarjalno, a nagnjeno k skrbem. Pomirita te toplina in rutina.", phlegmatic: "Lahko, spremenljivo telo z mirnim temperamentom: nenavadno ravnovesje. Ohranjaj enakomeren ritem." },
  pitta: { sanguine: "Toplo, močno telo in družaben um: karizma in energija.", choleric: "Ogenj na ognju: ostrina, zagon in strast. Hladilne prakse in igra te varujejo pred izgorelostjo.", melancholic: "Toplo, intenzivno telo z globokim umom: zbranost in perfekcionizem. Bodi nežen do sebe.", phlegmatic: "Toplo telo z mirnim umom: zbranost in stanovitnost hkrati." },
  kapha: { sanguine: "Stanovitno telo z družabnim umom: toplina, zanesljivost in zabava.", choleric: "Močno, vzdržljivo telo z zagnanim umom: moč in vztrajnost.", melancholic: "Stanovitno telo z globokim umom: zvestoba in premišljenost. Gibanje in novosti te ohranjajo lahkega.", phlegmatic: "Zemlja in voda od glave do pet: mir, zvestoba, potrpežljivost. Spodbude in gibanje te ohranjajo živahnega." },
};

/** When several lenses point to the same element. */
export const elementVoice: E4 = {
  fire: "dejanja, pogum, navdušenje ter potreba, da te vidijo in da se gibaš",
  earth: "stanovitnost, zvestoba, praktičnost ter potreba po varnosti in resničnih rezultatih",
  air: "zamisli, povezovanje, radovednost ter potreba po svobodi in pogovoru",
  water: "čutenje, intuicija, globina ter potreba po bližini in smislu",
};
export const elementMissing: E4 = {
  fire: "Kjer je malo ognja, je treba motivacijo in uveljavljanje sebe morda negovati. Sonce, gibanje, glasba in majhna drzna dejanja prinesejo toplino.",
  earth: "Kjer je malo zemlje, morda potrebujeta pozornost praktične rutine in telo. Redni obroki, narava in preprosti načrti prinesejo prizemljenost.",
  air: "Kjer je malo zraka, morda potrebujeta pozornost razgled in sporazumevanje. Branje, pogovori in svež zrak prinesejo lahkotnost.",
  water: "Kjer je malo vode, morda potrebujeta pozornost občutki in počitek. Voda, glasba, umetnost in nežen čas prinesejo tok.",
};
export const elementBoost: E4 = {
  fire: "Ljudje zraka in ognja te navadno okrepijo: zrak razpihuje tvoj plamen z zamislimi in svobodo, ogenj se ujame s tvojim tempom. Zemlja in voda te umirita in poglobita: manj lahko, pogosto pa več rasti.",
  earth: "Ljudje vode in zemlje te navadno okrepijo: voda hrani tvojo prst, zemlja deli tvoj ritem. Ogenj in zrak prineseta gibanje in navdih, ki bi ti sicer ušla.",
  air: "Ljudje ognja in zraka te navadno okrepijo: ogenj da tvojim zamislim toploto, zrak deli tvojo ljubezen do pogovora. Zemlja in voda te prizemljita in poglobita.",
  water: "Ljudje zemlje in vode te navadno okrepijo: zemlja da tvoji vodi strugo, voda razume brez besed. Ogenj in zrak prineseta energijo in razgled.",
};
export const elementRitual: E4 = {
  fire: "Obred ognja: ob sončnem vzhodu ali zahodu prižgi svečo, poimenuj eno pogumno dejanje za ta dan in premikaj telo, dokler ti ne postane toplo.",
  earth: "Obred zemlje: hodi bos, poskrbi za rastlino ali kuhaj počasi in pri tem poimenuj tri stvari, za katere si hvaležen svojemu telesu.",
  air: "Obred zraka: odpri okno, desetkrat počasi vdihni in pet minut piši prosto, brez ustavljanja.",
  water: "Obred vode: vzemi si počasno kopel ali prho, predstavljaj si, da spuščaš dan, in z zaprtimi očmi poslušaj eno skladbo.",
};

export const attachBoost: Record<AttachStyle, string> = {
  secure: "Okrepijo te ljudje, ki so prav tako varni, sam pa si lahko zdravilna prisotnost za tesnobne ali izogibajoče se prijatelje, če je trud deljen.",
  anxious: "Najbolj te okrepijo varni, dosledni ljudje, ki odgovorijo, držijo obljube in povedo, kaj čutijo. Vznemirljivi, a nepredvidljivi ljudje tesnobo navadno hranijo, namesto da bi jo zdravili.",
  avoidant: "Najbolj te okrepijo varni ljudje, ki ti pustijo prostor, ne da bi te zanj kaznovali, in te nežno vabijo bližje.",
  fearful: "Najbolj te okrepijo mirni, potrpežljivi, dosledni ljudje in podporna prijateljstva, ki so lahko enako zdravilna kot romantika.",
};
export const attachHeal: Record<AttachStyle, string> = {
  secure: "Zdraviš se z iskrenim pogovorom in zanesljivo povezanostjo ter tako, da svoje potrebe obdržiš na mizi.",
  anxious: "Zdraviš se tako, da gradiš notranjo varnost: samopomirjanje, prijateljstva, ki te držijo, in odnosi, v katerih se dejanja ujemajo z besedami.",
  avoidant: "Zdraviš se tako, da spustiš k sebi majhne odmerke skrbi in odkriješ, da biti potreben ne pomeni nujno biti ujet.",
  fearful: "Zdraviš se počasi in zanesljivo ob doslednih, varnih ljudeh, s prizemljitvenimi praksami in, če je stara bolečina težka, z dobrim terapevtom.",
};
export const doshaBoost: Record<Dosha, string> = {
  vata: "Prizemljeni, topli, stanovitni ljudje (pogosto tipi kapha) ti pomagajo, da se umiriš; drugi zračni tipi prižgejo zamisli, a lahko oba ostaneta razpršena.",
  pitta: "Mirni, hladilni, sproščeni ljudje ti pomagajo, da se omehčaš; drugi ognjeni tipi te navdihnejo, a lahko tekmujeta.",
  kapha: "Živahni, energični ljudje (tipi vata ali pitta) te spravijo v gibanje; drugi stanovitni tipi so prijetni, a lahko oba zadržijo pri miru.",
};

/** Jupiter (growth) and Saturn (lessons) by solar house: counting from your Sun sign. */
export const jupiterHouse: string[] = [
  "Jupiter potuje skozi tvoje znamenje: leto osebne rasti, samozavesti in novih začetkov. Reci ja priložnostim, da se razširiš.",
  "Jupiter potuje skozi tvojo hišo virov: priložnosti, da zrastejo dohodek, veščine in samovrednotenje. Vlagaj v tisto, kar ceniš.",
  "Jupiter potuje skozi tvojo hišo sporazumevanja: učenje, pisanje, kratke poti in dobri pogovori odpirajo vrata.",
  "Jupiter potuje skozi tvojo hišo doma: dober čas za družino, nov dom ali zdravljenje korenin.",
  "Jupiter potuje skozi tvojo hišo veselja: romantika, ustvarjalnost, igra in otroci prinašajo blagoslove. Zabavaj se več.",
  "Jupiter potuje skozi tvojo hišo dela in zdravja: boljše rutine, bolj zdravo telo in bolj izpolnjujoče vsakdanje delo.",
  "Jupiter potuje skozi tvojo hišo partnerstva: odnosi rastejo, v tvoje življenje pa lahko vstopijo pomembni ljudje.",
  "Jupiter potuje skozi tvojo hišo globine: intimnost, skupna sredstva in notranja preobrazba se širijo.",
  "Jupiter potuje skozi tvojo hišo obzorij: kličejo te potovanja, študij in velike zamisli.",
  "Jupiter potuje skozi tvojo hišo kariere: možni so priznanje in poklicna rast. Meri višje.",
  "Jupiter potuje skozi tvojo hišo prijateljstva: skupnost, mreže poznanstev in upi za prihodnost cvetijo.",
  "Jupiter potuje skozi tvojo hišo notranjega sveta: tišje leto duhovne rasti, počitka in priprave na nov cikel.",
];
export const saturnHouse: string[] = [
  "Saturn potuje skozi tvoje znamenje: resen čas zorenja. Prevzemi odgovornost za to, kar postajaš.",
  "Saturn preizkuša tvoje finance in samovrednotenje: pripravi proračun, gradi veščine, oceni se realno.",
  "Saturn prosi za disciplino pri učenju in sporazumevanju: študiraj, piši, povej, kar misliš.",
  "Saturn dela na tvojih temeljih: dom, družinske obveznosti in notranja varnost potrebujejo strukturo.",
  "Saturn prosi za zavezanost v ljubezni in ustvarjalnosti: resni projekti, resna srca.",
  "Saturn ureja tvoje delo in zdravje: stanovitne rutine se zdaj obrestujejo leta.",
  "Saturn preizkuša partnerstva: zaveze se poglobijo ali končajo. Jasnost v odnosih.",
  "Saturn potuje skozi tvojo hišo globine: skupni denar, intimnost in stari strahovi zahtevajo iskreno delo.",
  "Saturn daje strukturo tvojim prepričanjem in študiju: dolgi tečaji, resna potovanja, zrela življenjska filozofija.",
  "Saturn potuje skozi tvoje področje kariere: trdo delo, odgovornost in resnična avtoriteta.",
  "Saturn preizkuša prijateljstva in cilje: manj, a pristnejših prijateljev; realni dolgoročni upi.",
  "Saturn potuje skozi tvoj notranji svet: počitek, zaključki in tiha priprava. Spusti tisto, kar je dokončano.",
];
