import type { Trait, Temperament } from "@/engine/bigfive";
import type { AttachStyle, Care, Dosha, Constitution, Stance } from "@/engine/quizzes";
import type { Axis } from "@/engine/shadow";
import type { ArchetypeAnimal } from "@/engine/profile";

export const traits: Record<Trait, { name: string; plain: string; low: string; mid: string; high: string; inLove: string }> = {
  O: { name: "Odprtost", plain: "radovednost in domišljija", low: "Všeč ti je preverjeno in praktično, in to te drži pri tleh.", mid: "Nove zamisli uravnotežiš s tistim, kar že deluje.", high: "Obožuješ ideje, umetnost in nove izkušnje; rutina te hitro naveliča.", inLove: "prinaša novost in globino pogovora" },
  C: { name: "Vestnost", plain: "zanesljivost in red", low: "Živiš spontano in prožno; načrti so zate le predlogi.", mid: "Organiziraš se, ko je pomembno, in se sprostiš, ko ni.", high: "Nate se je mogoče zanesti: načrtuješ in dokončaš, kar začneš.", inLove: "prinaša zanesljivost, eno od lastnosti, povezanih s srečnejšimi odnosi" },
  E: { name: "Ekstravertnost", plain: "družabna energija", low: "Energijo si napolniš v samoti in imaš raje globok pogovor v štiri oči.", mid: "Uživaš v ljudeh, potrebuješ pa tudi svoj mir.", high: "Energijo si napolniš med ljudmi, zlahka govoriš in v prostor vneseš živahnost.", inLove: "prinaša toplino, zabavo in skupne dejavnosti" },
  A: { name: "Sprejemljivost", plain: "toplina in sodelovanje", low: "Odkrito poveš, kar misliš, tekmovanje ti je všeč in težko te je odriniti.", mid: "Znaš ravnati blago, znaš pa se tudi postaviti zase.", high: "V tebi je toplina, ljudem zaupaš in hitro pomagaš ali odpustiš.", inLove: "prinaša prijaznost, ki je močno povezana z zadovoljstvom v odnosu" },
  N: { name: "Čustvena občutljivost", plain: "kako močno te prizadeneta stres in skrb", low: "Pod pritiskom ohraniš mir in se hitro pobereš.", mid: "Stres čutiš kot večina ljudi in si navadno dobro opomoreš.", high: "Skrb in prizadetost čutiš močno; obenem zelo dobro zaznavaš čustva.", inLove: "visoka občutljivost prosi za pomirjanje in obrede, ki umirijo: to je lastnost, za katero je najpomembneje skrbeti skupaj" },
};

export const letters: Record<string, string> = {
  E: "Navzven: energija prihaja iz družbe", I: "Navznoter: energija prihaja iz tišine",
  N: "Domišljija: privlačijo te ideje in vzorci", S: "Praktičnost: privlačijo te dejstva in tisto, kar je tukaj in zdaj",
  F: "Srce: odločaš se z mislijo na ljudi", T: "Glava: odločaš se po logiki",
  J: "Načrt: všeč so ti zaključene stvari in struktura", P: "Prožnost: všeč so ti možnosti in pustiš, da stvari tečejo",
};

export const fourLetterStyles: Record<string, { name: string; text: string }> = {
  INTJ: { name: "Nočni načrtovalec", text: "Neodvisen, strateški in tiho odločen; vidi dolgo igro." },
  INTP: { name: "Tihi reševalec ugank", text: "Radoveden in analitičen; rad razume, kako se vse sestavi." },
  ENTJ: { name: "Drzni organizator", text: "Odločen in poln volje; vizije spremeni v načrte, načrte pa v rezultate." },
  ENTP: { name: "Iskrilec idej", text: "Hiter, iznajdljiv in igriv; obožuje debato in nove možnosti." },
  INFJ: { name: "Globinski poslušalec", text: "Pronicljiv in skrben; začuti, kaj ljudje potrebujejo in zakaj." },
  INFP: { name: "Notranji pesnik", text: "Idealist blage narave; vodita ga vrednote in domišljija." },
  ENFJ: { name: "Topli povezovalec", text: "Spodbuja druge in je usmerjen v ljudi; zbere jih okoli skupnega cilja." },
  ENFP: { name: "Vedri raziskovalec", text: "Navdušen in domiseln; v vsakem vidi možnosti." },
  ISTJ: { name: "Trdni varuh", text: "Zanesljiv in temeljit; drži obljube in pazi, da vse deluje, kot mora." },
  ISFJ: { name: "Nežni skrbnik", text: "Prijazen, zvest in pozoren; zapomni si, kaj je ljudem pomembno." },
  ESTJ: { name: "Jasni vodja", text: "Praktičen in organiziran; poskrbi, da so stvari narejene, kot se spodobi." },
  ESFJ: { name: "Družabno lepilo", text: "Topel in družaben; ljudi drži povezane in preskrbljene." },
  ISTP: { name: "Mirni mojster", text: "Dela z rokami in ostane hladne glave; težave rešuje sproti." },
  ISFP: { name: "Tihi umetnik", text: "Nežen in čuten; izraža se z lepoto in dejanji." },
  ESTP: { name: "Hitri izvajalec", text: "Poln energije in drzen; uči se tako, da skoči v stvar." },
  ESFP: { name: "Prinašalec veselja", text: "Spontan in zabaven; vsak trenutek naredi bolj živ." },
};

export const temperaments: Record<Temperament, { name: string; text: string; tip: string }> = {
  sanguine: { name: "Sangvinik (zrak)", text: "Družabnost, optimizem in živahnost. Dvigneš razpoloženje in živiš v trenutku.", tip: "Vsak dan izpolni eno obljubo." },
  choleric: { name: "Kolerik (ogenj)", text: "Volja, intenzivnost in odločnost. Stvari potiskaš naprej in močno čutiš.", tip: "Preden se odzoveš, trikrat vdihni." },
  phlegmatic: { name: "Flegmatik (voda)", text: "Mirnost, stanovitnost in lahko sodelovanje. Prinašaš mir in potrpežljivost.", tip: "Na glas povej, kaj ti je ljubše, tudi ko bi bilo lažje slediti drugim." },
  melancholic: { name: "Melanholik (zemlja)", text: "Premišljenost, globina in pozornost. Opaziš podrobnosti in stvari občutiš do konca.", tip: "Pred spanjem poimenuj eno stvar, ki je šla dobro." },
};

export const attachment: Record<AttachStyle, { name: string; text: string; need: string; tip: string }> = {
  secure: { name: "Varni", text: "Navadno ti prijata tako bližina kot neodvisnost. Znaš prositi za tisto, kar potrebuješ, in zaupaš, da bodo drugi tu.", need: "iskrenost in medsebojno spoštovanje", tip: "Tvoj mir je dar: ponudi ga, a ne nosi vsega dela pri popravljanju na svojih ramenih." },
  anxious: { name: "Tesnobni", text: "Ljubiš globoko in nenehno opazuješ znake oddaljevanja. Ko nekdo utihne, se skrb rada razbohoti.", need: "pomirjanje, doslednost in jasni signali", tip: "Preden se odzoveš, poimenuj strah: „Počutim se negotovo, me lahko pomiriš?“" },
  avoidant: { name: "Izogibajoči", text: "Ceniš samostojnost in se lahko počutiš utesnjeno, ko si nekdo želi veliko bližine.", need: "prostor brez slabe vesti in bližina v tvojem tempu", tip: "Reci „potrebujem malo časa, vrnem se ob osmih“, namesto da izgineš." },
  fearful: { name: "Pritegni in odrini", text: "Hrepeniš po bližini in se je obenem bojiš, zato se ljudem morda približaš, potem pa se oddaljiš.", need: "potrpežljivost, varnost in zelo dosledna prijaznost", tip: "Opazi trenutek umika in ga deli: „Del mene bi zdaj rad zbežal.“" },
};
export const pursueWithdraw: string = "Ko pod stresom ena oseba išče bližino, druga pa prostor, se lahko ustvari krog: bolj ko eden lovi, bolj se drugi umika. To je vzorec, o katerem pari najpogosteje poročajo, in tudi tisti, ki ga je najlaže popraviti. Dogovorita se za premor z obljubljenim časom vrnitve.";

export const nineStyles: Record<number, { name: string; core: string; gift: string; growth: string }> = {
  1: { name: "Izboljševalec", core: "želi biti dober in delati stvari prav", gift: "celovitost in visoka merila", growth: "Naredi prostor za „dovolj dobro“ in za veselje." },
  2: { name: "Pomočnik", core: "želi biti ljubljen in potreben", gift: "velikodušnost in toplina", growth: "Za pomoč prosi enako svobodno, kot jo daješ." },
  3: { name: "Uresničevalec", core: "želi biti vreden in uspešen", gift: "zagon in prilagodljivost", growth: "Dovoli, da te ljudje vidijo tudi takrat, ko ne nastopaš." },
  4: { name: "Individualist", core: "želi biti pristen in razumljen", gift: "globina, ustvarjalnost in čustvena iskrenost", growth: "Opazi, kaj je lepega že v navadnih dneh." },
  5: { name: "Opazovalec", core: "želi razumeti in biti sposoben", gift: "uvid in mirna objektivnost", growth: "Deli svoj notranji svet, še preden začutiš, da je vse pripravljeno." },
  6: { name: "Zvesti", core: "želi varnost in zaupanje", gift: "zvestoba, pripravljenost in pogum, ko postane težko", growth: "Vsak teden malo bolj zaupaj svojemu notranjemu glasu." },
  7: { name: "Navdušenec", core: "želi svobodo in lepe izkušnje", gift: "veselje, optimizem in zamisli", growth: "Ostani ob težkem občutku pet minut, preden greš naprej." },
  8: { name: "Zaščitnik", core: "želi moč in nadzor nad lastnim življenjem", gift: "pogum, neposrednost in zaščitniški nagon", growth: "Pokaži mehkobo. To je moč, ne šibkost." },
  9: { name: "Mirovnik", core: "želi notranji in zunanji mir", gift: "sprejemanje in sposobnost, da združi ljudi", growth: "Tvoje mnenje je pomembno: včasih ga povej prvi." },
};
export const nineNote: string = "Slogi devetih motivacij so navdihnjeni s široko uporabljanim modelom osebnosti z devetimi tipi. To je naš kratek test, ne uradni.";

export const care: Record<Care, { name: string; text: string; tip: string }> = {
  words: { name: "Lepe besede", text: "Cenjenje, spodbuda in „ponosen sem nate“ ti napolnijo baterije.", tip: "Danes izreci en konkreten kompliment." },
  time: { name: "Skupni čas", text: "Polna pozornost (telefoni stran, pogled gor) pomeni največ.", tip: "Načrtuj 20 minut brez motenj." },
  gifts: { name: "Premišljena darila", text: "Malenkost, ki pove „tole me je spomnilo nate“, deluje kot ljubezen, ki se vidi.", tip: "Prinesi neko majhno stvar iz svojega dne." },
  help: { name: "Koristna dejanja", text: "Pomoč pri opravku, rešena težava ali čaj, skuhan brez vprašanja, delujejo kot skrb.", tip: "Z nekogaršnjega seznama prevzemi eno opravilo." },
  touch: { name: "Telesna nežnost", text: "Objemi, roka na rami, sedenje blizu: dotik to pove najbolje (vedno s privolitvijo).", tip: "Dolg objem: vsaj 20 sekund." },
};
export const careNote: string = "Raziskave kažejo, da večina ljudi ceni vseh pet načinov skrbi in da „ujemanje“ pomeni manj kot to, da se naučita, kaj ima drugi najraje (Impett, Park in Muise, 2024). Uporabi to kot prevajalski vodnik.";

export const shadowAxes: Record<Axis, { classical: string; virtue: string; shadow: string; gift: string; practice: string }> = {
  pride: { classical: "Napuh", virtue: "Ponižnost", shadow: "Težko priznaš napake; potrebuješ, da imaš prav.", gift: "Samospoštovanje in pogum, da stojiš pokonci.", practice: "Ta teden enkrat reci „tu imaš pa prav“." },
  greed: { classical: "Pohlep", virtue: "Velikodušnost", shadow: "Čutiš, da nikoli ni dovolj, in se trdno oklepaš tega, kar imaš.", gift: "Ambicija in sposobnost, da poskrbiš za preskrbo.", practice: "Podari nekaj in tega nikomur ne povej." },
  desire: { classical: "Poželenje", virtue: "Samoobvladanje", shadow: "Močno si želiš in ravnaš po impulzu.", gift: "Strast, življenjska moč in vedenje, kaj hočeš.", practice: "Ko pride močan nagon, počakaj deset minut, šele nato se odloči." },
  envy: { classical: "Nevoščljivost", virtue: "Občudovanje", shadow: "Uspeh drugih te peče.", gift: "Signal, ki pokaže, kaj si v resnici želiš zase.", practice: "Eno nevoščljivost spremeni v cilj: „kateri korak lahko naredim v to smer?“" },
  excess: { classical: "Požrešnost", virtue: "Zmernost", shadow: "Pretiravaš s prijetnimi stvarmi: s hrano, z zasloni, z nakupovanjem.", gift: "Velika zmožnost uživanja.", practice: "Vadi „dovolj je“: enkrat na dan nehaj, ko je dovolj." },
  anger: { classical: "Jeza", virtue: "Potrpežljivost", shadow: "Jeza vzplamti hitro in močno.", gift: "Strast do pravičnosti in do zaščite tistega, kar je pomembno.", practice: "Preden spregovoriš, poimenuj rano pod jezo." },
  inertia: { classical: "Lenoba", virtue: "Marljivost", shadow: "Odlašaš s tistim, kar je pomembno.", gift: "Sposobnost, da počiješ in ne izgoriš.", practice: "Najpomembnejšo nalogo delaj samo 10 minut." },
};
export const shadowDances: Record<string, string> = {
  "power-struggle": "Dve ponosni srci: oba rada imata prav. Izmenjujta se v tem, kdo prvi omehča.",
  "chase-stonewall": "Ko se eden razgreje, drugi pa zapre, se oba počutita neslišana. Dogovorita se za ohladitev in čas vrnitve.",
  competition: "Primerjanje se lahko prikrade. Na glas proslavljajta zmage drug drugega.",
  "double-fire": "Dve hitri naravi kreševa iskre. Uporabljajta dogovorjeno besedo, s katero prepir ustavita.",
  scarcity: "Oba lahko zdrsneta v razmišljanje „ni dovolj“. Ustvarita skupen obred dajanja.",
  "double-indulgence": "Drug drugemu prilivata olje na slabosti. Izmislita si zabavo, ki ni le zapravljanje.",
  "stuck-together": "Udobje se lahko sprevrže v lebdenje brez smeri. Izberita en skupen cilj na letni čas.",
  "comparison-loop": "Pazita na primerjanje z drugimi. Pomagajo seznami hvaležnosti.",
  "no-backing-down": "Jeza sreča napuh: nihče ne pomežikne. Že zgodaj vadita „stavek sprave“.",
  "high-heat": "Dve močni želji. Veliko strasti, zato naj bodo dogovori jasni in prijazni.",
};

export const doshas: Record<Dosha, { name: string; element: string; text: string; balance: string }> = {
  vata: { name: "Vata", element: "zrak in prostor", text: "Hitra, ustvarjalna in lahkotna narava. Cveteš ob navdihu, iz ravnovesja pa se lahko razpršiš ali začneš skrbeti.", balance: "toplina, rutina, hrana, ki prizemlji, in dovolj spanca" },
  pitta: { name: "Pitta", element: "ogenj in voda", text: "Zbrana, ostra in odločna narava. Dobro vodiš, a se lahko pregreješ do razdražljivosti.", balance: "hrana, ki hladi, igra brez tekmovanja, čas v naravi" },
  kapha: { name: "Kapha", element: "zemlja in voda", text: "Stanovitna, mirna in ljubeča narava. Vzdržiš in neguješ druge, a se lahko zatakneš ali upočasniš.", balance: "gibanje, raznolikost, lažji obroki in nove izkušnje" },
};
export const constitutions: Record<Constitution, string> = {
  vata: "Pretežno Vata: zračna in ustvarjalna.", pitta: "Pretežno Pitta: ognjena in zbrana.", kapha: "Pretežno Kapha: zemeljska in stanovitna.",
  "vata-pitta": "Vata-Pitta: hitra in odločna.", "pitta-kapha": "Pitta-Kapha: močna in stanovitna.", "vata-kapha": "Vata-Kapha: blaga in ustvarjalna.",
  tridoshic: "Uravnotežena (tridoša): malo vsega.",
};
export const doshaNote: string = "Navdihnjeno s tradicionalnimi ajurvedskimi zamislimi, samo za razmislek o sebi in za vsakdanje navade. Ni zdravniški nasvet.";

export const explorer = {
  name: "Um avtopilota ali raziskovalca",
  text: "Navdihnjeno z nevrokognitivnim pristopom dr. Jacquesa Fradina: vsi preklapljamo med načinom „avtopilot“ (rutina, gotovost, tisto, kar je delovalo prej) in načinom „raziskovalec“ (radovednost, odtenki, prilagajanje). Stres pogosto pomeni, da avtopilot poskuša rešiti nekaj, za kar je potreben raziskovalec.",
  low: "Zanašaš se na avtopilota: učinkovito, dosledno, zanesljivo. Pod stresom se vprašaj: „Katere stvari tukaj še ne vem?“",
  mid: "Preklapljaš med obema načinoma. Opazi, kateri se oglasi pod stresom.",
  high: "Nagibaš se k raziskovalcu: radovednost, prožnost, znajdenje v sivih conah. Ne pozabi, da tudi rutine lahko sprostijo um.",
  dims: { routine: "Rutina ↔ Radovednost", persistence: "Vztrajnost ↔ Prožnost", simplify: "Preprostost ↔ Odtenki", certainty: "Gotovost ↔ Odprtost", evidence: "Izkušnja ↔ Nov razmislek", image: "Mnenje drugih ↔ Lastno stališče" } as Record<string, string>,
  note: "Naš kratek vprašalnik, navdihnjen z objavljenimi zamislimi; ni uradna ocena.",
};
export const stances: Record<Stance, { name: string; text: string }> = {
  "steady-leader": { name: "Trdni vodja", text: "Samozavest in občutek, da si v skupini doma. Prevzameš vodstvo in ljudi potegneš s seboj. Pazi, da dobijo prostor tudi tišji glasovi." },
  "lone-pathfinder": { name: "Samotni utiralec poti", text: "Samozavest in neodvisnost. Svoji poti zaupaš bolj kot množici. Zavezniki pomnožijo tvojo moč." },
  "warm-supporter": { name: "Topla opora", text: "Zlahka se vključiš in velikodušno podpiraš druge. Tvoje mnenje si zasluži enak prostor, kot ga daješ vsem ostalim." },
  "quiet-observer": { name: "Tihi opazovalec", text: "Opazuješ z roba in vidiš tisto, kar drugi spregledajo. Majhni, varni koraki pri izražanju sebe bodo zgradili samozavest." },
};

export const archetypeAnimals: Record<ArchetypeAnimal, { name: string; text: string }> = {
  lion: { name: "Lev", text: "Bleščeč pogum. Varuješ in vodiš z velikim srcem." },
  hawk: { name: "Kragulj", text: "Jasen pogled in hitro dejanje. Vidiš tarčo in se premakneš." },
  "horse-wild": { name: "Divji konj", text: "Svoboden duh z veliko vzdržljivostjo. Tečeš proti tistemu, kar ljubiš." },
  fox: { name: "Lisica", text: "Tih ogenj in pametna toplina. Skozi vsako situacijo se premikaš z milino." },
  stag: { name: "Jelen", text: "Ponosna, stanovitna moč. Dostojanstveno stojiš na svojem." },
  bear: { name: "Medved", text: "Zaščitniški, topel in močan: varen kraj, h kateremu se zatečejo drugi." },
  elephant: { name: "Slon", text: "Spomin, zvestoba in blaga moč. Prijaznosti nikoli ne pozabiš." },
  tortoise: { name: "Želva", text: "Potrpežljiva modrost: počasi, vztrajno in vedno prideš do cilja." },
  eagle: { name: "Orel", text: "Velika slika. Dvigneš se nad vse, da vidiš, kam vodi." },
  hummingbird: { name: "Kolibri", text: "Vedro veselje in hiter um. Sladkost najdeš povsod." },
  raven: { name: "Krokar", text: "Pameten in skrivnosten. Razumeš več, kot pokažeš." },
  dolphin: { name: "Delfin", text: "Igriva inteligenca in sozvočje. Ljudi povezuješ brez napora." },
  otter: { name: "Vidra", text: "Veselje in ljubezen. Igraš se, skrbiš in se držiš za roke, medtem ko plavaš na hrbtu." },
  wolf: { name: "Volk", text: "Zvest nagon: predan svojemu tropu in svoji poti." },
  whale: { name: "Kit", text: "Globoko čutenje in prastar mir. Tvoja pesem potuje daleč." },
  owl: { name: "Sova", text: "Nočna modrost. Vidiš v temi in spregovoriš, ko je pomembno." },
};
export const archetypeNote: string = "Tvoja arhetipska žival je simbol, izpeljan iz tvojega najmočnejšega elementa in ravnovesja jina in janga: pesniško zrcalo, ne duhovno prilaščanje katerekoli tradicije.";
