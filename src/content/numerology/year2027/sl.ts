import type { Year2027Set } from ".";

/** Hub copy for /numerology/personal-year-2027/, for YEAR2027_HUB in ./index.ts. */
export const year2027HubSl: { title: string; crumb: string; sub: string; intro: string[] } = {
  title: "Osebno leto 2027: kaj ti prinaša tvoje število",
  crumb: "Osebno leto 2027",
  sub: "Izračunaj svoje število osebnega leta za 2027 in preberi, kaj lahko pomeni za ljubezen, delo, denar in energijo, obdobje za obdobjem.",
  intro: [
    "Število osebnega leta pokaže, kje stojiš v devetletnem ciklu. Za leto 2027 mesec in dan rojstva posebej seštej do enomestnega števila, prištej 2 (ker je 2 + 0 + 2 + 7 = 11, kar se sešteje v 2) in vsoto še enkrat seštej. Kalkulator spodaj račun opravi namesto tebe.",
    "Univerzalno leto 2027 da vsoto 11, mojstrsko število, povezano z uvidom in navdihom, zato vsako osebno leto tokrat nosi malo več intuicije. Izberi svoje število in preberi celoten vodnik za leto, ki prihaja.",
  ],
};

type Faq = [string, string][];
/** Slovenian questions for YEAR2027_FAQ in ./index.ts (the Serbian set lives there; this one waits to be wired). */
export const year2027FaqSl: { hub: Faq; you: (n: number) => string; love: (n: number) => string; work: (n: number) => string } = {
  hub: [
    ["Kako izračunam število osebnega leta za 2027?", "Mesec in dan rojstva posebej seštej do enomestnega števila, prištej 2 in vsoto še enkrat seštej. Za 14. marec je to 3 + 5 + 2 = 10, torej 1. Kalkulator na tej strani račun opravi v sekundi."],
    ["Zakaj da leto 2027 vsoto 11?", "Števke letnice 2027 dajo 2 + 0 + 2 + 7 = 11, mojstrsko število uvida in navdiha. V računu se sešteje v 2, tvoje število pa še vedno sega od 1 do 9. Enajstica v vsako osebno leto prinese malo več intuicije, ne spremeni pa, v katerem letu si."],
    ["Se osebno leto začne 1. januarja ali na rojstni dan?", "Tu velja koledarsko leto, zato osebno leto 2027 traja od 1. januarja do 31. decembra 2027. Nekateri numerologi novo leto začnejo na rojstni dan. Če je tvoj zgodaj v letu, preberi tudi prejšnje število, saj se sprememba lahko pokaže pred datumom ali po njem."],
  ],
  you: (n) => `Ali imam leta 2027 osebno leto ${n}?`,
  love: (n) => `Kaj pomeni osebno leto ${n} za ljubezen v letu 2027?`,
  work: (n) => `Kaj pomeni osebno leto ${n} za delo in denar v letu 2027?`,
};

export const year2027Sl: Year2027Set = {
  "1": {
    title: "Osebno leto 1 v 2027: leto, ko začneš znova",
    lead: "Osebno leto 1 odpre nov devetletni cikel. Leta 2027 od tebe zahteva, da izbereš smer, posadiš prva semena in zaupaš majhnim, pogumnim začetkom, iz katerih lahko zraste oblika naslednjega desetletja.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Osebno leto 1 si predstavljaj kot prvo stran novega zvezka. Prejšnji cikel se je zaprl leta 2026 in vse, kar se je takrat razčistilo, je pustilo prazen prostor. To leto nagrajuje pobudo, samostojnost in jasne odločitve. Za čakanje, da te kdo povabi, je slabo, odlično pa za to, da vabilo napišeš kar sebi.",
        "Ker univerzalno leto 2027 da vsoto 11, mojstrsko število uvida, osebna enica zdaj nosi dodatno iskro navdiha. Zamisli lahko pridejo nenadoma, pod tušem ali na mestnem avtobusu. Naloga je, da ujameš dobre in po vsaj eni zares ukrepaš, preden jo zasuje vsakdan.",
      ] },
      { title: "Je to tvoje leto 1?", paras: ["Kdor je rojen 24. februarja, na primer, sešteje mesec (2), skrčeni dan (6) in skrčeno letnico 2027 (2). Vsota je 10, kar se sešteje v 1. Svoj datum preveri v kalkulatorju na tej strani."] },
      { title: "Ljubezen v letu 2027", paras: ["V ljubezni leto 1 podpira iskrenost o tem, kaj si želiš naprej. Samski pogosto spoznajo koga novega, ko začnejo nov konjiček ali se preselijo, saj jih leto potiska v nove prostore. Parom gre dobro, ko ima vsak partner svoj osebni cilj in drugi zanj navija, namesto da vse načrte zlijeta v enega."] },
      { title: "Delo in denar", paras: ["Poklicno je to leto za zagon, prijave, predstavitve ali samostojno pot. Projekti, začeti med januarjem in aprilom, imajo največ zagona. Pri denarju leto 1 podpira vlaganje v znanje in orodja, ki se bodo obrestovala pozneje, ob tem pa ohrani skromno varnostno blazino za slabše mesece."] },
      { title: "Energija in počutje", paras: ["Energija je navadno visoka, a lahko prihaja v sunkih. Začni eno novo navado, ki jo lahko obdržiš ves cikel, na primer jutranji sprehod ali tedenski šport, namesto petih navad, ki se do marca sesujejo."] },
      { title: "Leto v treh obdobjih", paras: [
        "Od januarja do aprila: odloči se in začni. Zapiši eno stvar, ki jo najbolj želiš začeti, in naredi prvi konkreten korak pred pomladjo.",
        "Od maja do avgusta: naberi zagon. Pričakuj prve odzive in se prilagodi brez izgube poguma.",
        "Od septembra do decembra: utrdi. Do konca leta naj se tvoja nova smer zdi resnična, tudi če je še majhna.",
      ] },
      { title: "Kratka zgodba", paras: ["Matej je leta govoril o mizarski delavnici. Januarja svojega leta 1 je najel kot v prijateljevi garaži v Domžalah in maja prodal prvo mizo. Decembra je imel čakalni seznam šestih strank in tablo z imenom nad vrati."] },
      { title: "Vaja za leto 2027", paras: ["Prvi dan vsakega meseca zapiši en stavek, ki se začne z »Ta mesec začnem«, in ga pošteno dokončaj. Dvanajst majhnih začetkov se sešteje v novo življenje."] },
      { title: "Vprašanje za to leto", paras: ["Kateri začetek čaka samo na moje dovoljenje in na nikogar drugega?"] },
      { title: "Besede za to leto", paras: ["Prvi korak ni nujno velik, mora pa biti resničen."] },
    ],
  },
  "2": {
    title: "Osebno leto 2 v 2027: potrpežljivost in sodelovanje",
    lead: "Osebno leto 2 pride po drznem začetku leta 1 in namenoma upočasni tempo. Leta 2027 te prosi za sodelovanje, poslušanje in čas, da posajeno požene korenine, preden začneš pritiskati na vidne rezultate.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Leto 2 govori o odnosih, pravem trenutku in podrobnostih. Semena iz lanskega leta rastejo pod zemljo, kar zna biti frustrirajoče, če pričakuješ hiter napredek. Skrivnost tega leta je, da je potrpežljivost veščina, ne zamuda.",
        "Ker univerzalno leto 2027 da vsoto 11, ki se sama sešteje v 2, ljudje v osebnem letu 2 to temo občutijo dvakrat. Občutljivost naraste. Intuicija o ljudeh postane ostrejša, prav tako pa potreba po počitku in nežnem okolju.",
      ] },
      { title: "Si v letu 2?", paras: ["Vzemimo za primer 3. junij. Junij je šesti mesec, dan je 3, leto 2027 prispeva 2, zato je vsota 11, ki v računu osebnega leta postane 2. Kalkulator spodaj tvoj datum izračuna v sekundi."] },
      { title: "Ljubezen v letu dvojke", paras: ["Ljubezen je pogosto glavna zgodba leta 2. Obstoječe zveze se poglobijo z drobnimi prijaznostmi in iskrenimi pogovori. Samski morda koga spoznajo prek prijatelja ali v skupini, ne ob dramatičnem srečanju. Leto nagrajuje mehkobo, ne pa molka: kar potrebuješ, povej jasno in prijazno."] },
      { title: "Služba in denar", paras: ["V službi leto 2 podpira partnerstva, timsko delo in podporne vloge, iz katerih se veliko naučiš. Dober čas je, da najdeš mentorja, izpiliš podrobnosti in se dogovoriš za poštene pogoje. Denar raste počasi in vztrajno, zato se izogni tveganim bližnjicam, ki jih rodi nestrpnost."] },
      { title: "Energija in počutje", paras: ["Tvoj živčni sistem je morda bolj občutljiv kot običajno. Varuj spanec, zmanjšaj hrup, kjer lahko, in preživi čas ob vodi ali v naravi, ob Savi, ob Blejskem jezeru ali na obali. Čustvena utrujenost je v letu 2 resnična in si zasluži enako skrb kot telesna."] },
      { title: "Tri obdobja leta", paras: [
        "Od januarja do aprila: poslušaj in opazuj. Opazi, kateri odnosi te hranijo in kateri te izčrpavajo.",
        "Od maja do avgusta: sodeluj. Skupni projekti in skupne odločitve se dobro obnesejo.",
        "Od septembra do decembra: poberi majhne zmage. Dogovori, podpisani zdaj, pogosto prinesejo stabilnost v leto 2028.",
      ] },
      { title: "Kratka zgodba", paras: ["Nina je želela, da bi njena majhna pekarna rasla hitreje, a leto 2 jo je vztrajno zaviralo. Spomladi je končno privolila, da si stojnico na tržnici v Kranju deli z domačim pražarjem kave. Partnerstvo je do jeseni podvojilo njene stalne stranke in zdaj skupaj načrtujeta lokal."] },
      { title: "Vaja za leto 2027", paras: ["Enkrat na teden imej pogovor, pri katerem je tvoj edini cilj, da drugega razumeš. Brez nasvetov, brez popravljanja, samo vprašanja in pozornost."] },
      { title: "Vprašanje za to leto", paras: ["Kateri odnos si letos zasluži več moje potrpežljivosti, vključno z odnosom do sebe?"] },
      { title: "Misel za to leto", paras: ["Korenine rastejo v tišini in odločajo, kako visoko lahko zraste drevo."] },
    ],
  },
  "3": {
    title: "Osebno leto 3 v 2027: veselje, besede in pogum",
    lead: "Osebno leto 3 vrne barve po potrpežljivem delu leta 2. Leta 2027 te vabi, da se izraziš, povežeš z ljudmi in pustiš ustvarjalnosti, da te pripelje do priložnosti, ki se jih ne da načrtovati.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Leto 3 je družabno, igrivo in izrazno. Vabila se množijo, pogovori tečejo, ustvarjalne zamisli pa prihajajo kar same. To je leto, ko te ljudje vidijo in slišijo. Glavno tveganje je, da energijo razpršiš na preveč projektov in ne dokončaš nobenega.",
        "Pod navdihnjeno univerzalno enajstico leta 2027 lahko osebna trojka ustvari nenavadno izvirno delo. Zvezek imej pri roki, saj zamisli tega leta pogosto postanejo projekti naslednjih dveh.",
      ] },
      { title: "Je to tvoje leto 3?", paras: ["Kdor je rojen 27. oktobra, za mesec šteje 1, za dan 9 (2 in 7) in za leto 2027 število 2. Skupaj je 12, 1 in 2 pa dasta 3. Za potrditev vpiši svoj datum rojstva v kalkulator."] },
      { title: "Ljubezen v letu 2027", paras: ["Romantika je v letu 3 lahkotna, spogledljiva in zabavna. Samski partnerje spoznajo na zabavah, tečajih in dogodkih. Parom koristijo skupen smeh, potovanja in ustvarjalni zmenki. Leto te prosi, da o čustvih govoriš odkrito, a da tudi vsakega drobnega nesporazuma ne jemlješ preresno."] },
      { title: "Delo in denar", paras: ["Poklici v pisanju, medijih, oblikovanju, poučevanju, prodaji in nastopanju letos zasijejo. Tudi v tehničnem poklicu ti dobra predstavitev zamisli prinese pozornost. Denar lahko pride prek ustvarjalnih stranskih projektov, a tudi poraba naraste, zato si določi proračun za zabavo in se ga drži."] },
      { title: "Energija in igra", paras: ["Družabne energije je veliko, a pozne noči se seštevajo. Poln koledar uravnoteži z mirnimi jutri. Petje, ples in vsaka oblika ustvarjalne igre so v letu 3 pravo zdravilo, ne razvada."] },
      { title: "Leto v treh obdobjih", paras: [
        "Od januarja do aprila: odpri se. Pokaži delo, ki je doslej ostalo v predalu, in sprejemaj vabila.",
        "Od maja do avgusta: ustvarjaj. To je najbolj produktiven in najbolj viden del leta.",
        "Od septembra do decembra: osredotoči se. Izberi dva ali tri projekte, ki so najpomembnejši, in jih dokončaj.",
      ] },
      { title: "Kratka zgodba", paras: ["Jaka je leta pisal kratke zgodbe in jih ni pokazal nikomur. V njegovem letu 3 ga je prijateljica pregovorila, da eno prebere na večeru odprtega mikrofona v Mariboru. Ljudje so želeli slišati še, krajevna revija je objavila dve in decembra je imel na spletu majhno, zvesto občinstvo."] },
      { title: "Vaja za leto 2027", paras: ["Vsak teden nekaj ustvari in deli z vsaj eno osebo: fotografijo, recept, pesem, skico. Izražanje se okrepi, ko sreča občinstvo."] },
      { title: "Vprašanje za to leto", paras: ["Kaj čaka v meni, da bi bilo izrečeno, zapeto ali narejeno?"] },
      { title: "Besede za to leto", paras: ["Veselje ne odvrača od dela, je del dela."] },
    ],
  },
  "4": {
    title: "Osebno leto 4 v 2027: postavi trdne temelje",
    lead: "Osebno leto 4 je stanovitno, praktično srce devetletnega cikla. Leta 2027 te prosi, da organiziraš, se zavežeš in opraviš potrpežljivo delo, ki zamisli zadnjih let spremeni v nekaj trdnega.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Po pisanem letu 3 se leto 4 lahko zdi kot sprememba vremena. Poudarek se premakne na strukturo: navade, zdravje, dom, finance in dolgoročne načrte. Napredek je resničen, a tišji. Kar letos zgradiš, naj zdrži do konca cikla.",
        "Univerzalna enajstica leta 2027 temu praktičnemu letu doda vizijo. Uporabi jo, da si zamisliš zgradbo, ki jo želiš, potem pa z disciplino štirice polagaj opeko za opeko.",
      ] },
      { title: "Si v letu 4?", paras: ["Je tvoj rojstni dan 18. februarja? Potem prišteješ 2 za februar, 9 za dan (1 in 8) in 2 za leto 2027, kar da 13. Ena plus tri je 4. Kalkulator na tej strani preveri kateri koli drug datum."] },
      { title: "Ljubezen, na katero se lahko zaneseš", paras: ["Ljubezen v letu 4 govori o zanesljivosti. Pari se morda preselijo skupaj, obnovijo dom, skupaj načrtujejo finance ali preprosto zgradijo boljše navade za skupni čas. Samske pogosto privlačijo prizemljeni partnerji. Romantika je manj ognjemet in bolj toplina, na katero se lahko zaneseš."] },
      { title: "Delo in denar", paras: ["V službi je to leto sistemov, kvalifikacij in vztrajnega truda. Dokončaj certifikat, uredi dokumente, popravi postopke, ki se nenehno zatikajo. Napredovanja pogosto pridejo z dokazano doslednostjo, ne z nenadno srečo. Finančno je leto idealno za proračun, odplačevanje dolgov in varčevanje."] },
      { title: "Telo in počitek", paras: ["Telo v letu 4 prosi za pozornost. Naroči se na preglede, ki jih odlagaš, okrepi hrbet in držo ter ohranjaj reden spanec. Počitek je del zgradbe, ne nagrada po njej."] },
      { title: "Leto v treh obdobjih", paras: [
        "Od januarja do aprila: načrtuj. Postavi dva ali tri realne cilje in jih razdeli na mesečne naloge.",
        "Od maja do avgusta: delaj vztrajno. Ponavljanje je motor tega leta.",
        "Od septembra do decembra: preglej in okrepi. Zaključi odprte konce, da bo leto 5, ki pride leta 2028, lahko začelo svobodno.",
      ] },
      { title: "Kratka zgodba", paras: ["Tjaša je deset let želela imeti svoje stanovanje, a ji nikoli ni uspelo privarčevati. V svojem letu 4 je uredila trajni nalog, ki je na dan plače del denarja samodejno prenesel na varčevalni račun, in pet dni na teden kuhala doma. Decembra je račun kazal največjo vsoto, kar jih je kdaj imela, dovolj za polog."] },
      { title: "Vaja za leto 2027", paras: ["Izberi eno dnevno navado, ki podpira tvoj največji cilj, in jo beleži na papirnatem koledarju. Vidna veriga križcev ohranja motivacijo tudi ob dolgočasnih dneh."] },
      { title: "Vprašanje za to leto", paras: ["Na čem želim trdno stati čez pet let in kaj lahko za to položim že ta teden?"] },
      { title: "Besede za to leto", paras: ["Močni zidovi se gradijo en navaden dan za drugim."] },
    ],
  },
  "5": {
    title: "Osebno leto 5 v 2027: sprememba, svoboda in gibanje",
    lead: "Osebno leto 5 stoji na sredini devetletnega cikla. Leta 2027 pretrese rutine, odpre vrata potovanjem in novim izkušnjam ter te povabi, da se prilagodiš, namesto da se preveč oklepaš starega.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Leto 5 je živahno in nepredvidljivo. Načrti se spreminjajo, ponudbe se pojavijo nenadoma in življenje kot da pospeši. Po skrbnem delu leta 4 morda začutiš močno potrebo po zraku in raznolikosti. To je zdravo, dokler svoboda ne postane nemir sam zase.",
        "Ker leto 2027 niha kot navdihnjena enajstica, je radovednost posebej močna. Nauči se nekaj novega, obišči kraje, ki jih poznaš le iz knjig, in pusti, da sveže izkušnje preoblikujejo tvoj pogled na to, kar je mogoče.",
      ] },
      { title: "Je to tvoje leto 5?", paras: ["Vzemi 25. maj: mesec šteje 5, dan 25 postane 7, leto 2027 pa da 2. Skupaj je to 14, ena plus štiri pa je 5. Svoj datum preveri s kalkulatorjem."] },
      { title: "Ljubezen v letu 2027", paras: ["Ljubezen je v letu 5 pustolovska. Samski lahko doživijo vznemirljiva srečanja, včasih z nekom iz druge kulture ali drugega mesta. Pari potrebujejo novosti: potovanja, nove konjičke in iskrene pogovore o svobodi in bližini. Zveze, ki so obtičale, se lahko prenovijo ali končajo."] },
      { title: "Delo in denar", paras: ["Menjave poklica so v letu 5 pogoste: nova vloga, novo področje, samostojno delo ali selitev v tujino. Mreženje in trženje prineseta rezultate. Denar lahko hitro pride in hitro odide, zato imej rezervo in se izogni impulzivnim nakupom, ki ponudijo le trenutek vznemirjenja."] },
      { title: "Energija v gibanju", paras: ["Tvoja energija raste z gibanjem. Hoja, ples, kolesarjenje in potovanja pomagajo. Pazi pa na pretiravanje: preveč kave, preveč poznih noči ali preveč obveznosti lahko vznemirjenje prevesi v izčrpanost."] },
      { title: "Tri obdobja leta", paras: [
        "Od januarja do aprila: premešaj stvari. Spremeni vsaj eno navado, ki je postala zatohla.",
        "Od maja do avgusta: raziskuj. To je najboljše okno za potovanja, tečaje in nova poznanstva.",
        "Od septembra do decembra: izberi. Obdrži spremembe, ki se zdijo prave, ostalo pa spusti.",
      ] },
      { title: "Kratka zgodba", paras: ["Luka je enajst let sedel za isto pisalno mizo v Celju. V svojem letu 5 se je napol za šalo prijavil na delovno mesto v Gradcu in ga dobil. Prvi meseci so bili kaotični, a jeseni je že govoril osnovno nemščino, se pridružil planinski skupini in se počutil mlajšega kot že dolgo ne."] },
      { title: "Vaja za leto 2027", paras: ["Enkrat na mesec naredi nekaj, kar zate še ni bilo nikoli na sporedu, pa naj bo še tako majhno: novo jed, novo pot, nov pogovor. Raznolikost poskrbi, da leto 5 dela v tvojo korist."] },
      { title: "Vprašanje za to leto", paras: ["Kateri spremembi se upiram, čeprav bi me morda osvobodila?"] },
      { title: "Besede za to leto", paras: ["Ladje, ki nikoli ne zapusti pristanišča, ne moreš krmariti."] },
    ],
  },
  "6": {
    title: "Osebno leto 6 v 2027: ljubezen, dom in odgovornost",
    lead: "Osebno leto 6 pripelje srce domov. Leta 2027 se osredotoči na družino, odnose, skrb in lepoto ter te prosi, da daješ velikodušno, hkrati pa dovoliš, da kdo poskrbi zate.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Leto 6 je toplo in usmerjeno v ljudi. Družinske zadeve, prijateljstva in partnerstva pridejo na prvo mesto. Morda te bodo prosili, da koga podpreš, zaceliš star razkol ali svoj dom narediš bolj gostoljuben. Odgovornost raste, a z njo tudi občutek pripadnosti.",
        "Univerzalna enajstica leta 2027 doda sočutje in intuicijo. To občutljivost uporabi, da razumeš, kaj tvoji bližnji zares potrebujejo, in da opaziš, kdaj daješ več, kot je zdravo.",
      ] },
      { title: "Si v letu 6?", paras: ["Poskusimo z 21. oktobrom. Oktober se skrči na 1, dan 21 na 3, leto 2027 pa prišteje 2. Ena plus tri plus dva je neposredno 6. Kalkulator spodaj obvlada vsak datum rojstva."] },
      { title: "Ljubezen v letu 2027", paras: ["Ljubezen je najmočnejša tema leta 6. Zaroke, poroke, skupna selitev in začetek družine so pogosti. Samski pogosto spoznajo partnerja, ob katerem se počutijo kot doma. Obstoječi pari so povabljeni, da na novo uravnotežijo opravila, denar in čas, da skrb teče v obe smeri. Tudi prijateljstva dobijo novo težo, zato je to dobro leto za nedeljsko kosilo z ljudmi, ki jih že dolgo ni bilo za tvojo mizo."] },
      { title: "Delo in denar", paras: ["Uspeva delo, povezano s skrbjo, poučevanjem, oblikovanjem, lepoto, hrano ali skupnostjo. Morda prevzameš več odgovornosti za ekipo. Denar je navadno stabilen, a velikodušni izdatki za druge lahko narastejo: daj z ljubeznijo, a svoje potrebe obdrži na seznamu."] },
      { title: "Energija in počutje", paras: ["Počutje v letu 6 je odvisno od ravnovesja med služenjem drugim in počitkom. Kuhaj hranljive obroke, uredi si prijeten dom in brez slabe vesti zavrni nekatere prošnje, tudi tiste, ki pridejo od najbližjih."] },
      { title: "Leto v treh obdobjih", paras: [
        "Od januarja do aprila: neguj odnose. Oglasi se ljudem, ki so zadnje čase ostali ob strani.",
        "Od maja do avgusta: praznuj in zbiraj ljudi. Poroke, družinska srečanja in skupne počitnice se dobro obnesejo.",
        "Od septembra do decembra: uravnoteži. Opazi, kje so se nakopičile dolžnosti, in jih razdeli na novo.",
      ] },
      { title: "Kratka zgodba", paras: ["Ema in njen brat že leta nista obiskala babičine vasi na Kozjanskem. V svojem letu 6 je Ema tam organizirala poletni vikend za vso družino. Tri generacije so skupaj kuhale v stari kuhinji, vaška hiša pa je zdaj kraj, kjer se dobijo vsak avgust."] },
      { title: "Vaja za leto 2027", paras: ["Vsak teden naredi eno prijazno stvar za nekoga, ki ti je drag, in eno zase, ter obema daj enako težo."] },
      { title: "Vprašanje za to leto", paras: ["Kje za druge nosim preveč in kdo bi lahko breme delil z mano?"] },
      { title: "Besede za to leto", paras: ["Dom je zgrajen iz mnogih majhnih dejanj skrbi."] },
    ],
  },
  "7": {
    title: "Osebno leto 7 v 2027: tišina, učenje in uvid",
    lead: "Osebno leto 7 obrne pozornost navznoter. Leta 2027 te vabi, da upočasniš, se učiš, počivaš in si zastavljaš globlja vprašanja, v zaupanju, da bo tiho razumevanje vodilo bolj dejavna leta, ki pridejo.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Leto 7 je razmišljujoče in včasih samotno. Zunanji napredek se lahko upočasni, notranja rast pa pospeši. Morda te bodo privlačile knjige, tečaji, terapija, duhovna praksa ali dolgi samotni sprehodi. To ni leto neuspeha, ampak leto prebavljanja vsega, česar te je cikel doslej naučil.",
        "Ker leto 2027 nosi mojstrsko število 11, število uvida, je osebna sedmica ena najbolj intuitivnih kombinacij desetletja. Sanje, slutnje in nenadna spoznanja si zaslužijo, da jih zapišeš.",
      ] },
      { title: "Je to tvoje leto 7?", paras: ["Kdor je rojen 21. februarja, šteje 2 za mesec, 3 za dan in 2 za leto 2027. Vsota je 7 in nadaljnje seštevanje ni potrebno. Za svoj datum uporabi kalkulator na tej strani."] },
      { title: "Ljubezen brez drame", paras: ["V ljubezni leto 7 prosi za globino namesto drame. Parom koristijo pomenljivi pogovori in skupna tišina, čeprav morda vsak potrebuje tudi več časa zase. Samski morda raje izberejo manj, a globljih povezav. Zaupanje raste, ko deliš svoj notranji svet, ne le svojih načrtov."] },
      { title: "Delo in denar", paras: ["Poklicno je leto idealno za raziskovanje, specialistično izobraževanje, pisanje in analizo. Bolj kot za agresivno širjenje je primerno za poglabljanje strokovnosti. Finančno premisli pred velikimi koraki, preberi drobni tisk in se izogni odločitvam v naglici. Če razmišljaš o menjavi poklica, letos zberi znanje in informacije, sam korak pa prihrani za leto 8."] },
      { title: "Počitek, ki je delo", paras: ["Počitek je v letu 7 produktiven. Preživi čas v naravi, zvečer zmanjšaj zaslone in poskusi z meditacijo, dnevnikom ali molitvijo, če ti ustrezajo. Lahko se pojavi osamljenost, zato ohrani nekaj bližnjih ljudi blizu."] },
      { title: "Leto v treh obdobjih", paras: [
        "Od januarja do aprila: malo se umakni. Izprazni urnik toliko, da lahko razmišljaš.",
        "Od maja do avgusta: študiraj. Vpiši tečaj ali preberi knjige, ki jih nenehno odlagaš.",
        "Od septembra do decembra: razumi. Vzorci celotnega cikla postanejo jasni in te pripravijo na ambiciozno leto 8, ki pride leta 2028.",
      ] },
      { title: "Kratka zgodba", paras: ["Rok se je v svojem letu 7 počutil izgubljenega, ko se mu je izjalovilo napredovanje. Namesto da bi lovil naslednjo priložnost, se je vpisal na večerni tečaj analize podatkov, ob koncih tedna pa sam hodil po Julijskih Alpah. Novembra je natanko vedel, katero smer želi, in nova veščina mu jo je naslednjo pomlad odprla."] },
      { title: "Vaja za leto 2027", paras: ["Ob postelji imej preprost dnevnik in vsak večer zapiši tri vrstice: kaj je pritegnilo pozornost, kakšen je bil občutek in kaj je ostalo kot lekcija."] },
      { title: "Vprašanje za to leto", paras: ["Kaj v globini že vem, pa tega še ne sprejmem?"] },
      { title: "Besede za to leto", paras: ["Mirna voda ti pusti videti vse do dna."] },
    ],
  },
  "8": {
    title: "Osebno leto 8 v 2027: moč, rezultati in denar",
    lead: "Osebno leto 8 je žetev ambicije. Leta 2027 prinaša priložnosti za napredovanje, finančno rast in vodenje ter te prosi, da stopiš v svojo avtoriteto in modro upravljaš svoje vire.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Leto 8 govori o dosežkih in materialnem svetu: karieri, denarju, lastnini in vplivu. Trud zadnjih sedmih let se lahko zdaj obrestuje. Priznanje je verjetno, ko ravnaš samozavestno in pošteno. Leto preizkusi tudi, kako ravnaš z močjo, svojo in tujo.",
        "V povezavi z univerzalno enajstico leta 2027 osebni osmici koristi vizija. Najboljši rezultati pridejo, ko ambicija služi namenu, večjemu od samega dobička.",
      ] },
      { title: "Si v letu 8?", paras: ["Za ponazoritev: 28. maj da 5 za mesec in 1 za dan, ker je 2 plus 8 enako 10, 1 plus 0 pa 1. Prištej 2 za leto 2027 in dobiš 8. Kalkulator spodaj namesto tebe opravi iste korake."] },
      { title: "Ljubezen med enakovrednima", paras: ["Ljubezen v letu 8 deluje najbolje med enakovrednima. Pari morda sprejmejo velike skupne odločitve o nepremičninah, poslu ali financah. Samske pogosto privlačijo sposobni, ambiciozni partnerji. Pazi, da delo ne pogoltne vsakega večera, saj vez krepita spoštovanje in skupni čas."] },
      { title: "Kariera in denar", paras: ["To je najmočnejše leto cikla za karierne korake. Prosi za povišico, prijavi se na višji položaj, razširi posel. Denar lahko občutno naraste, a osmica zahteva tudi skrbno upravljanje: jasne pogodbe, urejeno evidenco in premišljene naložbe. Če vodiš lasten posel, je to pravi čas za pregled cenika, ki je morda ostal nespremenjen že več let."] },
      { title: "Energija in počutje", paras: ["Ambicija te lahko potisne v preobremenjenost. S telesom ravnaj kot z dragocenim premoženjem, kar tudi je: redna vadba, pravi odmori in dovolj spanca. Stres se v letu 8 pokaže telesno, če ga prezreš. Kratek vikend na Pohorju ali v toplicah ni razkošje, ampak vzdrževanje stroja, ki nosi tvoje cilje."] },
      { title: "Leto v treh obdobjih", paras: [
        "Od januarja do aprila: meri visoko. Finančne in poklicne cilje postavi s konkretnimi številkami.",
        "Od maja do avgusta: izvedi. Pogajanja, prodaja in napredovanja se dobro obnesejo.",
        "Od septembra do decembra: zavaruj. Zaščiti pridobljeno in načrtuj, kako ga deliti z drugimi.",
      ] },
      { title: "Kratka zgodba", paras: ["Mojca je leta vodila majhno računovodsko pisarno od doma. V svojem letu 8 je končno najela pravo pisarno v Novi Gorici, zaposlila prvo sodelavko in dvignila cene. Prihodki so zrasli skoraj za polovico in začela je varčevati za drugo poslovalnico."] },
      { title: "Vaja za leto 2027", paras: ["Svoje finance preglej vsak mesec na isti dan. Ko poznaš svoje številke, se energija osmice spremeni v vztrajne, trajne rezultate."] },
      { title: "Vprašanje za to leto", paras: ["Kaj bi letos poskusila moja ambicija, če bi trdno verjela, da je uspeh zaslužen?"] },
      { title: "Besede za to leto", paras: ["Prava moč je sposobnost, da zgradiš nekaj, kar koristi mnogim."] },
    ],
  },
  "9": {
    title: "Osebno leto 9 v 2027: zaključi in spusti",
    lead: "Osebno leto 9 zapre devetletni cikel. Leta 2027 te prosi, da dokončaš, kar je pomembno, spustiš, kar ne ustreza več, in narediš prostor za svež začetek, ki ga prinese tvoje leto 1 v 2028.",
    sections: [
      { title: "Leto 2027 na kratko", paras: [
        "Leto 9 je čas koncev in razmisleka. Projekti pridejo do naravnega zaključka, nekateri odnosi se spremenijo in stare navade odpadejo. Lahko je čustveno, a tudi osvobajajoče. Kar zdaj spustiš, sprosti prostor za novo poglavje. Kdor se koncem upira, jih ne ustavi, le podaljša.",
        "Z univerzalno enajstico leta 2027 ima ta zaključek duhovni pridih. Mnogi v letu 9 čutijo močan vlek k služenju, prijaznosti in prispevku k nečemu, kar je večje od njih samih.",
      ] },
      { title: "Si v letu 9?", paras: ["Poglejmo 1. junij. Junij šteje 6, prvi dan v mesecu 1, leto 2027 pa prinese 2. Šest plus ena plus dva je 9. Za drug datum preprosto uporabi kalkulator nižje na strani."] },
      { title: "Ljubezen in odpuščanje", paras: ["V ljubezni leto 9 prinese jasnost. Močne zveze se pogosto poglobijo z odpuščanjem in iskrenimi pogovori o preteklosti. Odnosi, ki so prišli do konca svoje poti, se lahko nežno končajo. Pogovor, ki ga odlagaš že leta, je morda prav tisti, ki ga to leto čaka. Samskim svetujemo, da stare rane zacelijo, preden leta 2028 začnejo kaj resnega."] },
      { title: "Delo in denar", paras: ["Poklicno dokončuj projekte, predajaj odgovornosti in uredi svoje zadeve. Leto je dobro za dokončanje študija, zaprtje poslovnega poglavja ali zaključek dolgih pogodb. Z zagonom velikih novih podvigov počakaj do leta 1. Podari, prodaj ali recikliraj, česar ne uporabljaš več."] },
      { title: "Energija in čustva", paras: ["Čustva so v letu 9 globoka. Dovoli si žalovati za konci, tudi za dobrimi. Čiščenje doma pogosto presenetljivo dobro olajša razpoloženje, zato si za začetek izberi en sam predal ali omaro."] },
      { title: "Leto v treh obdobjih", paras: [
        "Od januarja do aprila: preglej. Naredi seznam tega, kar se zdi zaključeno, in tega, kar je treba še dokončati.",
        "Od maja do avgusta: spusti. Poslovi se od predmetov, obveznosti in zamer.",
        "Od septembra do decembra: počivaj in sanjaj. Brez naglice začni razmišljati, kaj želiš začeti leta 2028.",
      ] },
      { title: "Kratka zgodba", paras: ["Jure je šest let pustil delavnico pokojnega očeta nedotaknjeno. V svojem letu 9 je končno uredil orodje, večino ga podaril mladinski mizarski delavnici, zase pa obdržal le en oblič. Dan je opisal kot žalosten in čudovit hkrati."] },
      { title: "Vaja za leto 2027", paras: ["Vsak mesec eno stvar podari, dokončaj ali odpusti. Dvanajst zaključkov olajša prtljago za nov cikel."] },
      { title: "Vprašanje za to leto", paras: ["Česa se še držim, čeprav mi je že dalo vse, kar je moglo?"] },
      { title: "Besede za to leto", paras: ["Vsak dobro izpeljan konec je preoblečen začetek."] },
    ],
  },
};
