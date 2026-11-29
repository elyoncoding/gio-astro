/** Slovenska besedila za Zgodbo vajine vezi (okvir bondUi je v ../deep.ts). */
import type { PairKey } from "../../en/deep/bond";

/** Imena načinov skrbi pridejo z malo začetnico v imenovalniku; „daje“ zahteva tožilnik, spremeni pa se samo to ime. */
const CARE_ACC: Record<string, string> = { "telesna nežnost": "telesno nežnost" };
const careAcc = (s: string) => CARE_ACC[s] ?? s;

export const meetPair: Record<PairKey, string> = {
  "fire-fire": "Dva ognja se prepoznata takoj. Prva srečanja so pogosto glasna, topla in hitra: šale, načrti, občutek „kje si pa bil doslej?“ Drug drugemu razvnameta pogum. Zgodnja lekcija je, da tudi dva plamena potrebujeta zrak in počitek, sicer večer zgori tako hitro, kot se je začel.",
  "earth-fire": "Ogenj pride z iskrami, zemlja opazuje in se odloči. Na začetku se ognju zemlja morda zdi malo počasna, zemlji pa ogenj malo preveč, pa vendar je vsak tiho navdušen: ogenj nad stanovitnostjo zemlje, zemlja nad drznostjo ognja. Ko steče, ogenj prinese zamisli, zemlja pa jih uresniči.",
  "air-fire": "Zrak in ogenj se srečata kot veter in plamen: takoj zaživi. Pogovor dirja, zamisli se množijo, smeh pride sam od sebe. Zrak ognju da razgled in besede, ogenj zraku toplino in smer. To je ena najbolj naravno vznemirljivih kombinacij: delo je v tem, da ostane prizemljena.",
  "fire-water": "Ogenj in voda naredita paro. Prvo srečanje je pogosto intenzivno: privlačnost, očaranost, včasih zmeda. Ogenj privlači globina vode, vodo toplina in pogum ognja. Skupaj se lahko počutita zelo živa in zelo nerazumljena. Most med vama je nežnost.",
  "earth-earth": "Dve zemlji se skoraj takoj počutita varno. Manj je ognjemeta in več zaupanja: skupne vrednote, skupni ritmi, občutek, da je ta človek pristen. Skupaj gradita hitro in dobro. Vajina zgodnja lekcija je, da v prsti ohranita nekaj novosti.",
  "air-earth": "Zrak pride z zamislimi, zemlja vpraša, kako bi to delovalo. Prva srečanja so lahko podobna zanimivi debati. Zraku se zemlja morda zdi preveč previdna, zemlji zrak preveč abstrakten, a vsak zapolni tisto, kar drugemu manjka: zrak zemlji razširi obzorje, zemlja pa načrtom zraka da noge.",
  "earth-water": "Zemlja in voda se srečata kot struga in reka: naravno. Že od začetka je čutiti udobje in skrb. Voda se ob stanovitnosti zemlje počuti objeto, zemlja ob toplini vode omehčano. To je ena najbolj negujočih kombinacij sploh.",
  "air-air": "Dva zraka se srečata v pogovoru in ne nehata govoriti. Hitro razumeta misli drug drugega, delita zamisli, smejita se istim stvarem in drug drugemu puščata svobodo. Zgodnje vprašanje je globina: kdo se bo dovolj upočasnil, da bo čutil, ne le razmišljal?",
  "air-water": "Zrak razmišlja, voda čuti. Na začetku vsakega zanima svet drugega: zrak intuicija vode, vodo jasnost zraka. Drug drugega lahko naučita veliko, včasih pa se vama bo zdelo, da govorita različna jezika. Potrpežljivost iz tega naredi lep prevod.",
  "water-water": "Dve vodi se začutita, še preden spregovorita. Tu so empatija, intuicija in občutek, da te razumejo, ne da bi bilo treba kaj razlagati. Vez lahko zelo hitro postane zelo tesna. Lekcija so meje: vedeti, čigavi občutki so čigavi.",
};
export const heartPair: Record<PairKey, string> = {
  "fire-fire": "Čustveno se oba odzivata hitro in si hitro opomoreta. Občutke izražata naravnost, kar ohranja iskrenost, lahko pa vodi tudi v nenadne izbruhe. Ljubljena se počutita ob navdušenju, pozornosti in skupnih dejanjih.",
  "earth-fire": "Eno srce vzplamti, drugo umiri. Ogenj čuti hitro in glasno, zemlja predeluje počasi in praktično. Ogenj potrebuje, da se zemlja odzove s toplino, ne le z mirom; zemlja potrebuje, da ji ogenj da čas.",
  "air-fire": "Vajina čustvena sloga sta lahkotna in hitra: o občutkih se pogovorita, drug drugega razvedrita in greta naprej. Tveganje je, da preskočita globlje, počasnejše občutke, ki potrebujejo več kot šalo.",
  "fire-water": "Občutki ognja zagorijo in minejo, občutki vode tečejo globoko in trajajo. Ogenj se morda ne zaveda, kako dolgo voda nosi rano; voda se morda ne zaveda, da je ogenj že odpustil. Zelo pomaga, če občutke nežno poimenujeta in se pozneje še enkrat pozanimata.",
  "earth-earth": "Vajino čustveno življenje je stanovitno in zvesto. Skrb kažeta s prisotnostjo in praktično pomočjo in redko delata drame. Tveganje je, da občutkov sploh ne izrečeta na glas.",
  "air-earth": "Zrak občutke razume tako, da o njih govori, zemlja tako, da glede njih nekaj naredi. Zraku se zemlja morda zdi molčeča, zemlji zrak preveč analizira. Oboje je skrb, le v različnih narečjih.",
  "earth-water": "Vajini srci se naravno ujemata: voda čuti globoko, zemlja drži stanovitno. Voda potrebuje, da zemlja včasih pokaže čustva, ne le stabilnosti; zemlja potrebuje, da voda zaupa, da je tudi mir ljubezen.",
  "air-air": "Občutke predelujeta skozi pogovor in zamisli. Dobro se razumeta: točka rasti je, da občutkom pustita, da se jih čuti, ne le razloži.",
  "air-water": "Voda najprej čuti in pozneje razloži, zrak najprej razloži in pozneje čuti. Vodi se zrak lahko zdi oddaljen, zraku voda preplavljajoča. Prevajajta nežno: „Hočem reči …“, „Čutim …“.",
  "water-water": "Dve globoki srci: razpoloženja drug drugega čutita močno in se naravno tolažita. V težkih časih lahko potoneta skupaj; eden od vaju mora biti včasih obala.",
};
export const talkPair: Record<PairKey, string> = {
  "fire-fire": "Govorita hitro, se navdušeno prekinjata in se hitro odločita. Odlično za načrtovanje pustolovščin, manj, ko morata biti oba slišana hkrati. Izmenjujta se.",
  "earth-fire": "Ogenj govori v možnostih, zemlja v praktičnostih. Ogenj se lahko počuti zavrtega, zemlja priganjane. Če se dogovorita za „čas za zamisli“ in „čas za načrt“, sta strašna ekipa.",
  "air-fire": "Vajina uma skupaj iskrita: debate, šale, zamisli. Dolgčas vama bo redko. Poskrbita, da se veliki pogovori končajo z odločitvijo, ne le z navdušenjem.",
  "fire-water": "Ogenj govori naravnost, voda sliši ton in podtekst. Oster stavek ognja lahko vodo rani, namige vode pa ogenj zlahka spregleda. Neposrednost z mehkobo je vajin skupni jezik.",
  "earth-earth": "Govorita preprosto in mislita, kar rečeta. Manj besed, več strinjanja. Ne pozabita govoriti tudi o sanjah, ne le o logistiki.",
  "air-earth": "Zrak meče zamisli na kup, zemlja jih ocenjuje. Če gre dobro, tako nastanejo dobre odločitve. Če gre slabo, se zrak počuti kritiziranega, zemlja pa preslišane. Povejta, v katerem načinu sta.",
  "earth-water": "Zemlja govori v dejstvih, voda v občutkih. Razumeta se bolje, kot mislita. Pogosteje vprašajta „kaj potrebuješ?“ kot „kaj je narobe?“.",
  "air-air": "Pogovarjala bi se lahko vso noč in verjetno se tudi res. Vajino sporazumevanje je užitek. Past je v tem, da govorita o vsem razen o tisti eni neprijetni stvari.",
  "air-water": "Zrak uporablja logiko, voda intuicijo. Lepo se lahko dopolnjujeta, če zrak prisluhne občutku pod besedami, voda pa si upa stvari povedati preprosto.",
  "water-water": "Pogosto se razumeta brez besed. To je dar in past hkrati, ker domneve nadomestijo vprašanja. Očitne stvari vseeno povejta.",
};
export const desirePair: Record<PairKey, string> = {
  "fire-fire": "Privlačnost med dvema ognjema je takojšnja in igriva: izziv, lov in smeh. Ohranjajta jo živo s pustolovščino.",
  "earth-fire": "Ogenj prinese drznost, zemlja čutnost in potrpežljivost. Kemija raste počasi in lahko oba preseneti.",
  "air-fire": "Želja se začne v glavi: zbadanje, spogledovanje in zabava. Še naprej presenečajta drug drugega.",
  "fire-water": "Magnetno in intenzivno: strast ognja sreča globino vode. Čustvena varnost poskrbi, da kemija traja.",
  "earth-earth": "Počasna, čutna, zvesta privlačnost. Udobje ni sovražnik želje, rutina pa je. Načrtujta novosti.",
  "air-earth": "Zrak privlači miren videz zemlje, zemljo lahkotnost zraka. Kemija raste s skupnimi izkušnjami.",
  "earth-water": "Nežno in čutno: dotik, bližina in varnost hranijo željo. Zelo hranljiva kemija.",
  "air-air": "Privlačnost skozi zamisli, humor in svobodo. Spogledujta se z besedami, a ne pozabita na telo.",
  "air-water": "Lahkotnost zraka vodo zanima, globina vode zrak očara. Kemija potrebuje pogovor in nežnost.",
  "water-water": "Globoka, čustvena, skoraj telepatska privlačnost. Intimnost raste iz občutka varnosti.",
};

export const attachPair: Record<string, { text: string; flag?: string }> = {
  "secure-secure": { text: "Oba se precej varno počutita tako v bližini kot v prostoru. Spori so neprijetni, a ne katastrofalni; znata jih popraviti. To je trden temelj za dolgoročno srečo." },
  "anxious-secure": { text: "Stanovitnost varnega partnerja lahko sčasoma pomiri strahove tesnobnega. To je lahko zdravilna kombinacija, če varni ponuja zagotovila, tesnobni pa se jim nauči zaupati." },
  "avoidant-secure": { text: "Varni partner izogibajočemu pusti prostor brez kaznovanja in ga nežno vabi v bližino. Sčasoma se izogibajoči vzorec lahko omehča." },
  "fearful-secure": { text: "Doslednost varnega partnerja je lahko za bojazljivega zelo zdravilna, če sta oba potrpežljiva s privlačenjem in odrivanjem." },
  "anxious-anxious": { text: "Oba hrepenita po bližini in zagotovilih. Razumeta strahove drug drugega in jih lahko tudi sprožita. Skupaj potrebujeta dodaten mir: počasne odzive, jasna zagotovila, skupno pomirjanje.", flag: "Dve tesnobni srci se lahko skupaj zavrtita v spiralo. Če se prepir začne z „vseeno ti je“, se ustavita, zadihajta in se pomirita, preden se pogovarjata naprej." },
  "anxious-avoidant": { text: "To je klasični ples lovljenja in umikanja: bolj ko eden sega, bolj se drugi umika, in bolj ko se drugi umika, bolj prvi sega. Zelo pogosto je in zelo rešljivo, ko ga enkrat vidita.", flag: "Pazita na krog lovljenja in umikanja. Tesnobni vadi samopomirjanje; izogibajoči vadi stavek „potrebujem eno uro, potem se vrnem“ in se res vrne." },
  "anxious-fearful": { text: "Oba hrepenita po bližini in sta zaradi nje zaskrbljena. Bolečino drug drugega lahko razumeta zelo od blizu. Doslednost in nežnost sta nujni.", flag: "Mešani signali lahko skrb na obeh straneh okrepijo. Dogovorita se za preproste, jasne navade preverjanja, kako sta." },
  "avoidant-avoidant": { text: "Oba cenita neodvisnost in si puščata veliko prostora. Mirno in brez drame, a s tveganjem, da se oddaljita, ne da bi opazila.", flag: "Razdalja lahko raste tiho. Načrtujta pravo bližino in se pogovarjajta o občutkih, tudi ko se zdi nepotrebno." },
  "avoidant-fearful": { text: "Eden se varuje z razdaljo, drugi niha med hrepenenjem in previdnostjo. Obema pomagajo potrpežljivost, jasnost in majhni koraki proti bližini.", flag: "Ko se oba hkrati umakneta, nihče ne seže naprej. Vnaprej se dogovorita, kdo po prepiru pošlje prvo sporočilo." },
  "fearful-fearful": { text: "Oba vesta, kakšno je, ko si bližino želiš in se je bojiš. To skupno razumevanje lahko seže zelo globoko, potrebuje pa tudi veliko nežnosti in pogosto zunanjo podporo.", flag: "Možno je, da drug drugega sprožata. Pojdita počasi in razmislita o podpori terapevta ali prijateljev, ki jim zaupata." },
};

export const lifePathPair: Record<"mirror" | "family" | "friendly" | "contrast", string> = {
  mirror: "Hodita po isti življenjski poti. Življenjske lekcije drug drugega razumeta od znotraj, lahko pa tudi ponavljata slepe pege drug drugega.",
  family: "Vajini življenjski poti spadata v isto družino števil: vajini življenjski ritmi in vrednote se navadno naravno ujamejo.",
  friendly: "Vajini življenjski poti sta po izročilu „prijateljici“: različni cesti, ki se podpirata.",
  contrast: "Vajini življenjski poti sta precej različni: drug drugemu bosta pokazala načine življenja, ki jih sam ne bi izbral, kar je vznemirljivo in poučno.",
};
export const chinesePair: Record<string, string> = {
  "six-harmony": "V kitajskem izročilu vajini živali tvorita par „skrivnih prijateljev“. To je ena najbolj podpornih vezi na krogu. Navadno se varujeta in dopolnjujeta.",
  trine: "Vajini živali spadata v isto trojno ekipo: naravna zaveznika, ki si delita slog in tempo.",
  same: "Imata isto žival: globoko domačnost, iste moči in iste trmaste točke.",
  neutral: "Vajini živali sta po izročilu nevtralni: vez oblikuje tisto, kar gradita, ne usoda.",
  harm: "Izročilo pravi, da se vajini živali lahko v drobnih stvareh ne razumeta. Jasno sporazumevanje reši večino tega.",
  clash: "Vajini živali stojita na krogu nasproti: par „spopada“. To pomeni privlačnost in trenje: svet vidita z nasprotnih strani in se lahko drug od drugega naučita največ.",
};
export const traitPair: Record<string, { same: string; diff: string }> = {
  O: { same: "Delita podoben apetit po novostih in zamislih, zato načrti in pogovori stečejo zlahka.", diff: "Eden ima rad novosti, drugi raje znano: eden prinese pustolovščino, drugi korenine." },
  C: { same: "Imata podobna merila za red in zanesljivost: manj prepirov zaradi opravil in načrtov.", diff: "Eden načrtuje, drugi improvizira. Dogovorita se, kaj mora biti načrtovano in kaj lahko ostane ohlapno." },
  E: { same: "Vajini družabni bateriji sta podobni. Strinjata se, koliko ljudi in koliko tišine potrebujeta.", diff: "Eden se napolni med ljudmi, drugi sam. O času za družbo se odkrito pogajajta; nihče nima narobe." },
  A: { same: "Imata podobno ravnovesje mehkobe in neposrednosti, zato vama je spor domač.", diff: "Eden od vaju je nežnejši, drugi bolj neposreden. Nežnejši potrebuje resnico, povedano prijazno; neposredni potrebuje, da nežnejši spregovori." },
  N: { same: "Na stres se odzivata podobno. Razumeta skrbi (ali mir) drug drugega.", diff: "Eden stres čuti močno, drugi ostane miren. Mirni je lahko sidro, občutljivi pa lahko uči čustvenega zavedanja." },
};

export const relIntro: Record<string, (a: string, b: string) => string> = {
  romantic: (a, b) => `To je zgodba o tem, kako sta ${a} in ${b} partnerja: kako se srečata, pogovarjata, si želita, prepirata in rasteta. Vsaka vez ima svoje vreme. Tu je vajino, prebrano skozi nebo, stare koledarje in vajine lastne odgovore.`,
  friend: (a, b) => `To je zgodba o tem, kako sta ${a} in ${b} prijatelja: kakšno prijateljstvo spleteta, kako se podpirata in kaj poskrbi, da traja.`,
  family: (a, b) => `To je zgodba o tem, kako sta ${a} in ${b} družina: stari vzorci, globoka zvestoba in načini, kako se lahko zdravita in dvigata.`,
  colleague: (a, b) => `To je zgodba o tem, kako sta ${a} in ${b} sodelavca: kako skupaj razmišljata, se odločata in gradita in kako kar najbolje izkoristita svoje razlike.`,
};
export const archetypeLong: Record<string, string> = {
  harbor: "Dolgoročno vajina vez rada postane pristan: varen, miren kraj, kamor se vračata domov. To je redko in dragoceno. Tveganje vsakega pristana je, da ladje nikoli ne izplujejo: še naprej prinašajta nove izkušnje, nove pogovore, nove pustolovščine, da se varnost nikoli ne spremeni v mirovanje.",
  wildfire: "Dolgoročno ima vajina vez vse, kar potrebuje divji plamen: hkrati je lahka in nabita. Tečeta in iskrita. Zaščitita jo s počitkom, prijaznostjo in iskrenim pogovorom, ker močni ognji potrebujejo nego, le malo vezi pa je tako živih.",
  forge: "Dolgoročno vajina vez deluje kot kovačnica: vročina in pritisk oblikujeta oba. Ni vedno lahko, redko pa je dolgočasno, in oba vaju lahko okrepi. Ključ je spoštovanje: trenje, ki brusi, ne rani.",
  garden: "Dolgoročno je vajina vez vrt: počasneje zacveti in se poglablja z vsako sezono, ko ga negujeta. Sčasoma vrasteta drug v drugega. Potrpežljivost, majhni obredi in cenjenje so vajina voda in sonce.",
};
export const rituals: Record<string, string[]> = {
  romantic: ["Tedenski zmenek s telefoni v drugi sobi.", "Vsako nedeljo 10-minutni pogovor „kako sva?“.", "Vsako jutro en stavek cenjenja.", "Vsak mesec skupaj nova izkušnja, recimo izlet na Pohorje ali na obalo."],
  friend: ["Stalno mesečno srečanje, ki ga oba varujeta.", "Pošljita si nekaj, ob čemer sta pomislila drug na drugega.", "Na glas proslavljajta drobne zmage drug drugega.", "Vsak letni čas skupaj naredita nekaj novega."],
  family: ["Reden klic ali obrok ob stalnem času.", "Ob vsakem obisku delita en spomin ali družinsko zgodbo.", "Sprašujta o sedanjosti, ne le o preteklosti.", "Zahvalita se drug drugemu za nekaj konkretnega."],
  colleague: ["Kratek tedenski pregled prednostnih nalog, ne le opravil.", "Pri razdelitvi dela poimenujta moči drug drugega.", "Vnaprej se dogovorita, kako rešujeta nestrinjanja.", "Dokončane projekte proslavita skupaj."],
};
export const flags = {
  fireWater: "Vročina ognja in vode: prepiri lahko hitro zavrejo. Ohladita se, preden jih rešujeta.",
  bothLowA: "Oba sta precej neposredna. Iskrenost je dobra: namenoma dodajta toplino, zlasti v sporu.",
  bothHighN: "Oba močno čutita stres. V težkih tednih se dogovorita, da bosta nežna in se bosta izmenjevala v vlogi mirnega.",
  careMismatch: (a: string, b: string, ga: string, gb: string) => `Načina skrbi se zgrešita: ${a} daje ${careAcc(ga)}, najbolj pa potrebuje nekaj drugega, ${b} pa daje ${careAcc(gb)}. Morda vsak ljubi na način, ki ga drugi ne zazna. Povejta si natančno, kaj vama prija.`,
  sameShadow: (s: string) => `Delita isto glavno senco (${s}). Drug pri drugem jo bosta razumela, morda pa jo bosta tudi krepila. Ko se pokaže, jo prijazno poimenujta.`,
  clash: "Kitajski par „spopada“: na predvidljive načine si lahko pritiskata na gumbe. Ustavita se, preden se odzoveta.",
  none: "V vajinih branjih ni močnih opozorilnih znakov. Držita se osnov: prijaznost, iskrenost in popravilo po sporu.",
};
