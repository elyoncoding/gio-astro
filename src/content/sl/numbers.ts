import type { MajorCard } from "@/engine/tarot";

export const numbers: Record<number, { name: string; essence: string; lifePath: string; expression: string; soul: string }> = {
  1: { name: "Pionir", essence: "neodvisnost, začetki, volja", lifePath: "Tvoja pot je voditi lastno življenje: začenjati stvari, zaupati svoji presoji in se naučiti, da moč vključuje tudi prošnjo za pomoč.", expression: "Izražaš se s pobudo in izvirnostjo.", soul: "Globoko v sebi hrepeniš po svobodi, da izbereš svojo pot." },
  2: { name: "Mirovnik", essence: "partnerstvo, občutljivost, ravnovesje", lifePath: "Tvoja pot je povezovanje. Rasteš skozi sodelovanje, poslušanje in tiho moč, s katero ljudem daš občutek varnosti.", expression: "Izražaš se s taktom, skrbjo in timskim delom.", soul: "Globoko v sebi hrepeniš po pravem partnerju in mirnem domu." },
  3: { name: "Pripovedovalec", essence: "veselje, izražanje, ustvarjalnost", lifePath: "Tvoja pot je izražanje (z besedami, umetnostjo, humorjem ali slogom) in prinašanje lahkotnosti drugim, pri tem pa ne skriješ svoje globine.", expression: "Izražaš se z besedami, ustvarjalnostjo in šarmom.", soul: "Globoko v sebi hrepeniš po tem, da ustvarjaš in da drugi uživajo v tem, kar si." },
  4: { name: "Graditelj", essence: "red, trud, temelji", lifePath: "Tvoja pot je zgraditi nekaj trdnega in trajnega ter se naučiti, da je tudi počitek del konstrukcije.", expression: "Izražaš se z zanesljivostjo in praktično spretnostjo.", soul: "Globoko v sebi hrepeniš po stabilnosti in delu, ki nekaj pomeni." },
  5: { name: "Svobodni duh", essence: "sprememba, pustolovščina, čutila", lifePath: "Tvoja pot sta svoboda in izkušnja. Rasteš z raziskovanjem, prilagajanjem in iskanjem obveznosti, ki te osvobajajo.", expression: "Izražaš se z vsestranskostjo in pustolovščino.", soul: "Globoko v sebi hrepeniš po raznolikosti in prostoru za potepanje." },
  6: { name: "Skrbnik", essence: "ljubezen, odgovornost, dom", lifePath: "Tvoja pot je ljubezen, spremenjena v dejanja: skrb za ljudi in lepoto ter spoznanje, da si skrb zaslužiš tudi ti.", expression: "Izražaš se s skrbjo, lepoto in odgovornostjo.", soul: "Globoko v sebi hrepeniš po ljubečem krogu, v katerem je vsem dobro." },
  7: { name: "Iskalec", essence: "modrost, samota, globina", lifePath: "Tvoja pot je razumevanje: učenje, intuicija in notranja tišina ti prinesejo odgovore, zaupanje pa ti prinese ljudi.", expression: "Izražaš se z analizo, globino in uvidom.", soul: "Globoko v sebi hrepeniš po resnici in po času zase, da jo najdeš." },
  8: { name: "Moč", essence: "ambicija, mojstrstvo, obilje", lifePath: "Tvoja pot je dobro ravnati z močjo in viri: zgraditi uspeh in ga velikodušno uporabiti.", expression: "Izražaš se z vodenjem in rezultati.", soul: "Globoko v sebi hrepeniš po dosežkih, varnosti in spoštovanju." },
  9: { name: "Humanist", essence: "sočutje, zaključek, modrost", lifePath: "Tvoja pot je služiti nečemu večjemu: dajati, odpuščati in dostojanstveno spuščati.", expression: "Izražaš se s sočutjem in širokim pogledom.", soul: "Globoko v sebi hrepeniš po tem, da bi bil svet prijaznejši." },
  11: { name: "Intuitivec (mojstrsko število 11)", essence: "navdih, občutljivost, vizija", lifePath: "Mojstrsko število: pot okrepljene intuicije in navdiha. Nosiš blagost števila 2 z dodatnim nabojem, tvoja naloga pa je, da ga prizemljiš.", expression: "Izražaš se z navdihom in uvidom.", soul: "Globoko v sebi hrepeniš po tem, da v drugih prebudiš nekaj novega." },
  22: { name: "Mojster graditelj (mojstrsko število 22)", essence: "vizija, ki postane resničnost", lifePath: "Mojstrsko število: velike sanje s praktičnostjo števila 4. Tvoja pot je graditi tisto, kar pomaga mnogim ljudem. Opeko za opeko.", expression: "Izražaš se tako, da vizijo spremeniš v strukturo.", soul: "Globoko v sebi hrepeniš po tem, da za seboj pustiš nekaj trajnega." },
  33: { name: "Mojster učitelj (mojstrsko število 33)", essence: "sočutno služenje", lifePath: "Mojstrsko število: ljubeča skrb števila 6, okrepljena. Tvoja pot je zdravljenje in poučevanje drugih z zgledom, ob jasnih mejah.", expression: "Izražaš se s predano skrbjo in poučevanjem.", soul: "Globoko v sebi hrepeniš po tem, da dvigneš vse okoli sebe." },
};

export const numberPairKinds: Record<string, string> = {
  mirror: "Isto število: drug v drugem se prepoznata in zlahka ujameta skupen ritem, potrebujeta pa nekoga, ki prinese drugačen zorni kot.",
  family: "Ista družina števil: vajini osnovni nagibi kažejo v isto smer, zato je sodelovanje naravno.",
  friendly: "Po izročilu prijateljski par: različna, a dopolnjujoča se. Vsak prinese nekaj, v čemer drugi uživa.",
  contrast: "Nasprotni števili: premikata se z različno hitrostjo in cenita različne stvari. Tu se je mogoče veliko naučiti, potrpežljivost pa se obrestuje.",
};

export const families: Record<string, string> = { mind: "števila uma (1·5·7)", heart: "števila srca (3·6·9)", builder: "števila graditeljev (2·4·8)" };

export const tarot: Record<MajorCard, { name: string; keyword: string; birth: string }> = {
  fool: { name: "Norec", keyword: "nov začetek", birth: "Nosiš pogum začetnika: zaupanje, igro in skoke v neznano." },
  magician: { name: "Čarovnik", keyword: "uresničevanje", birth: "Imaš dar, da zamisli z zbranostjo in spretnostjo spremeniš v resničnost." },
  "high-priestess": { name: "Visoka svečenica", keyword: "notranje vedenje", birth: "Veš več, kot poveš: vodita te intuicija in tiha modrost." },
  empress: { name: "Cesarica", keyword: "obilje in skrb", birth: "Neguješ, ustvarjaš in delaš življenje bogato in gostoljubno." },
  emperor: { name: "Cesar", keyword: "struktura in zaščita", birth: "Prinašaš red, vodstvo in varen okvir za druge." },
  hierophant: { name: "Hierofant", keyword: "učenje in izročilo", birth: "Ceniš smisel, učenje in predajanje tistega, kar je pomembno." },
  lovers: { name: "Zaljubljenca", keyword: "izbira in združitev", birth: "Tvoje življenje oblikujejo izbire iz srca in globoke vezi." },
  chariot: { name: "Voz", keyword: "moč volje", birth: "Napreduješ tako, da močne, nasprotne sile usmeriš v eno smer." },
  strength: { name: "Moč", keyword: "blaga moč", birth: "Tvoja moč je mehka in vztrajna: pogum, ki ukroti, namesto da bi silil." },
  hermit: { name: "Puščavnik", keyword: "notranja luč", birth: "Resnico najdeš v samoti, pozneje pa drugim osvetliš pot." },
  wheel: { name: "Kolo sreče", keyword: "cikli", birth: "Imaš občutek za pravi trenutek in za spremembe. Rasteš tako, da slediš obratom." },
  justice: { name: "Pravica", keyword: "pravičnost", birth: "Živiš po pravičnosti in resnici in prevzemaš odgovornost za svoje izbire." },
  "hanged-one": { name: "Obešenec", keyword: "nov pogled", birth: "Vidiš tisto, kar drugi spregledajo, ker se ustaviš in pogledaš z drugega zornega kota." },
  death: { name: "Smrt", keyword: "preobrazba", birth: "Naravno ti gredo zaključki, ki naredijo prostor za novo rojstvo (gre za spremembo, ne za izgubo)." },
  temperance: { name: "Zmernost", keyword: "ravnovesje", birth: "Potrpežljivo združuješ nasprotja in zdraviš z iskanjem srednje poti." },
  devil: { name: "Hudič", keyword: "želja in senca", birth: "Razumeš navezanost in skušnjavo, zato lahko drugim pomagaš, da se osvobodijo." },
  tower: { name: "Stolp", keyword: "preboj", birth: "Pospraviš z lažnim, da lahko zraste nekaj resničnejšega." },
  star: { name: "Zvezda", keyword: "upanje", birth: "Nosiš upanje in prenovo. Ob tebi je ljudem lažje." },
  moon: { name: "Luna", keyword: "sanje in intuicija", birth: "Skozi nejasno najdeš pot z domišljijo in občutljivostjo." },
  sun: { name: "Sonce", keyword: "veselje", birth: "Izžarevaš toplino, življenjsko moč in otroško veselje." },
  judgement: { name: "Sodba", keyword: "prebujenje", birth: "Kliče te, da se dvigneš k svojemu namenu in odpustiš preteklosti." },
  world: { name: "Svet", keyword: "celovitost", birth: "Iščeš dovršenost: združitev celotne slike v eno." },
};
