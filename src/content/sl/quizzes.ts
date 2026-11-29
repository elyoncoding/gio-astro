export const scale5 = ["Sploh se ne strinjam", "Ne strinjam se", "Nevtralno", "Strinjam se", "Popolnoma se strinjam"];
export const scaleTrue = ["Sploh ni podobno meni", "Malo", "Deloma", "Večinoma", "Zelo podobno meni"];

/** Mini-IPIP (public domain, ipip.ori.org). Wording adapted to first person, polarity as in the English items. */
export const bigFive: Record<string, string> = {
  e1: "Sem duša družbe.", a1: "Sočustvujem z občutki drugih.", c1: "Opravila opravim takoj.", n1: "Razpoloženje se mi pogosto spreminja.", o1: "Imam živo domišljijo.",
  e2: "Ne govorim veliko.", a2: "Težave drugih ljudi me ne zanimajo.", c2: "Pogosto pozabim stvari vrniti na njihovo mesto.", n2: "Večino časa se počutim sproščeno.", o2: "Abstraktne ideje me ne zanimajo.",
  e3: "Na zabavah se pogovarjam z veliko različnimi ljudmi.", a3: "Čutim čustva drugih.", c3: "Všeč mi je red.", n3: "Hitro se razburim.", o3: "Abstraktne ideje težko razumem.",
  e4: "Držim se v ozadju.", a4: "Drugi ljudje me v resnici ne zanimajo.", c4: "Okoli sebe delam nered.", n4: "Redko se počutim potrto.", o4: "Nimam dobre domišljije.",
};

export const attachment: Record<string, string> = {
  ax1: "Skrbi me, da ljudem, ki so mi blizu, ni toliko mar zame, kot je meni mar zanje.",
  av1: "Drugim raje ne pokažem, kaj čutim globoko v sebi.",
  ax2: "Potrebujem veliko zagotovil, da nekaj pomenim ljudem, ki so mi dragi.",
  av2: "Zlahka se naslonim na ljudi, ki so mi blizu.",
  ax3: "Ko nekdo, ki mi je blizu, utihne, se bojim, da je razlog v moji napaki.",
  av3: "Neprijetno mi postane, ko si nekdo želi zelo veliko bližine z mano.",
  ax4: "Redko me skrbi, da me bo kdo zapustil ali nadomestil.",
  av4: "Z ljudmi, ki so mi blizu, se o stvareh navadno pogovorim.",
  ax5: "Včasih silim v bližino bolj, kot si jo želi druga oseba.",
};

export const nine: Record<string, string> = {
  t1: "Do sebe imam visoka merila in opazim, kaj bi bilo treba izboljšati.", t1b: "Moti me, ko se kaj dela površno ali nepravično.",
  t2: "Najbolj sem to, kar sem, ko pomagam nekomu, za katerega mi je mar.", t2b: "Pogosto začutim, kaj drugi potrebujejo, še preden prosijo.",
  t3: "Žene me želja po dosežkih in všeč mi je priznanje, ko nekaj dobro opravim.", t3b: "Hitro se prilagodim temu, kar situacija zahteva za uspeh.",
  t4: "Stvari čutim globlje kot večina ljudi okoli mene.", t4b: "Pristnost in edinstvenost mi pomenita zelo veliko.",
  t5: "Preden se vključim, potrebujem čas zase, da vse premislim.", t5b: "Všeč mi je, ko do potankosti razumem, kako stvari delujejo.",
  t6: "Zvestoba mi veliko pomeni in želim vedeti, na koga in na kaj se lahko zanesem.", t6b: "Navadno predvidim, kaj bi šlo lahko narobe, in se na to pripravim.",
  t7: "Obožujem nove izkušnje, načrte in možnosti.", t7b: "Raje gledam na lepo plat, kot da se zadržujem pri bolečini.",
  t8: "Prevzamem vodstvo in ščitim ljudi, za katere mi je mar.", t8b: "Stvari povem naravnost in ne maram, da me kdo nadzoruje.",
  t9: "Najpomembnejši mi je mir, v meni in okoli mene.", t9b: "Zlahka razumem stališče vsakogar in pustim, da stvari tečejo po svoje.",
};
export const nineOrder = ["t1", "t5", "t9", "t2", "t6", "t3", "t7", "t4", "t8", "t1b", "t5b", "t9b", "t2b", "t6b", "t3b", "t7b", "t4b", "t8b"];

/** One scene per style pair. Keys are "a-b" in CARE order; [option for a, option for b]. */
export const careScenes: Record<string, { q: string; a: string; b: string }> = {
  "words-time": { q: "Rojstni dan imaš. Kaj ti ostane v spominu?", a: "Voščilnica, v kateri nekdo napiše, kaj vse ima rad pri tebi", b: "Cel dan skupaj, samo vidva" },
  "words-gifts": { q: "Pravkar je za tabo težak teden. Kaj ti najbolj dene?", a: "Glasovno sporočilo, da je nekdo ponosen nate", b: "Tvoj najljubši prigrizek, ki te čaka na mizi" },
  "words-help": { q: "Jutri je izpit ali rok. Kaj ti bolj pomaga?", a: "Sporočilo: „Zmoreš, verjamem vate“", b: "Nekdo skuha večerjo, da lahko ti delaš naprej" },
  "words-touch": { q: "Pogovor s šefom je bil težak. Ko prideš domov, si želiš …", a: "Slišati: „Res dobro ti je uspelo“", b: "Dolg objem, še preden kdo kaj reče" },
  "time-gifts": { q: "Lena nedelja. Kaj bi jo polepšalo?", a: "Zajtrk skupaj, brez naglice in brez zaslonov", b: "Knjiga, ki jo je nekdo izbral, ker ga je spomnila nate" },
  "time-help": { q: "Dan selitve. Kaj se ti bolj zdi kot ljubezen?", a: "Nekdo ostane pozno samo zato, da sedi s tabo med škatlami", b: "Nekdo pride z lepilnim trakom in sestavi posteljo" },
  "time-touch": { q: "Filmski večer. Najlepše je …", a: "To, da je nekdo zate sprostil ves večer", b: "To, da se skupaj stisneta pod eno odejo" },
  "gifts-help": { q: "Bolezen te je položila v posteljo. Kaj ti pomeni več?", a: "Nekdo ti prinese čaj in majhen paketek za tolažbo", b: "Nekdo pelje psa na sprehod in pomije posodo" },
  "gifts-touch": { q: "Nekdo se vrača s potovanja. Kateri sprejem zmaga?", a: "Majhen spominek, izbran samo zate", b: "Objem pri vratih, takoj ko vstopi" },
  "help-touch": { q: "Stresno jutro pred službo. Kaj ga reši?", a: "Nekdo ti zlika srajco in skuha kavo", b: "Tiha roka na tvojem hrbtu, medtem ko letaš po stanovanju" },
};
export const careGive: string = "In kako TI najbolj naravno pokažeš skrb?";

export const shadow: Record<string, string> = {
  "pride-s": "Težko priznam, da se motim.", "pride-l": "Z veseljem dam drugim priznanje, ki si ga zaslužijo.",
  "greed-s": "Pogosto čutim, da potrebujem še več (denarja, stvari, statusa), preden se lahko sprostim.", "greed-l": "Z veseljem delim, kar imam, tudi ko me to nekaj stane.",
  "desire-s": "Ko si nečesa močno želim, težko počakam.", "desire-l": "Lahko čutim močno željo, a ji ne pustim, da vodi moje izbire.",
  "envy-s": "Uspeh drugih me lahko zbode, tudi ko se z njimi veselim.", "envy-l": "Ko vidim, da gre komu dobro, me to navdihne, da rastem.",
  "excess-s": "Pogosto pretiravam s prijetnimi stvarmi: s hrano, z drsenjem po zaslonu, z nakupovanjem, s pijačo.", "excess-l": "Vem, kdaj imam dovolj, in takrat neham.",
  "anger-s": "Ko čutim, da se mi godi krivica, jeza vzplamti hitro in močno.", "anger-l": "Lahko ohranim mir in poslušam, tudi ko me kaj frustrira.",
  "inertia-s": "Pomembne stvari odlašam do zadnjega trenutka.", "inertia-l": "Ko se za nekaj zavežem, to izpeljem do konca.",
};

export const dosha: Record<string, { q: string; options: [string, string, string] }> = {
  frame: { q: "Moje telo je po naravi …", options: ["lahko in vitko", "srednje postave in atletsko", "čvrsto in široko"] },
  skin: { q: "Moja koža je navadno …", options: ["suha in hladna", "topla, občutljiva, hitro pordeči", "gladka, mehka, malo mastna"] },
  appetite: { q: "Moj apetit je …", options: ["neenakomeren, pozabim jesti", "močan, lakota me hitro razdraži", "stalen, obrok zlahka izpustim"] },
  digestion: { q: "Po jedi se navadno počutim …", options: ["različno, včasih napihnjeno", "hitro dobro, včasih me peče zgaga", "težko in počasno po obilnem obroku"] },
  sleep: { q: "Moj spanec je …", options: ["lahek, hitro se prekine", "zmeren in trden", "globok in dolg, težko se zbudim"] },
  climate: { q: "Vreme, ki mi je najmanj všeč, je …", options: ["hladno in vetrovno", "vroče in soparno", "vlažno in sivo"] },
  pace: { q: "Navadno delam …", options: ["hitro, več stvari hkrati", "zbrano in s ciljem", "počasi, vztrajno, metodično"] },
  speech: { q: "Moj način govora je …", options: ["hiter, skačem s teme na temo", "oster, natančen, prepričljiv", "miren, počasen in topel"] },
  stress: { q: "Pod stresom …", options: ["me zgrabita tesnoba in skrb", "me zgrabita razdražljivost ali jeza", "se umaknem ali se zakopljem v trmo"] },
  memory: { q: "Ko se nečesa učim …", options: ["se hitro naučim in hitro pozabim", "si to jasno zapomnim", "se učim počasi, a nikoli ne pozabim"] },
  energy: { q: "Moja energija je …", options: ["v sunkih, potem pa padem", "močna in me žene ves dan", "enakomerna in vzdržljiva, a se počasi zažene"] },
  "weather-mood": { q: "Moje razpoloženje je najbolj podobno …", options: ["spremenljivemu vetru", "jasnemu poletnemu dnevu", "mirnemu jezeru"] },
};

export const explorer: Record<string, { q: string; left: string; right: string }> = {
  routine: { q: "Ko se pojavi nekaj novega, …", left: "ostanem pri tem, za kar vem, da deluje", right: "radovedno preizkusim nov pristop" },
  persistence: { q: "Ko načrt ne deluje, …", left: "še močneje potiskam isti načrt", right: "se ustavim in zamenjam smer" },
  simplify: { q: "Pri zapletenih težavah …", left: "iščem preprost odgovor", right: "z užitkom raziskujem odtenke" },
  certainty: { q: "Moja mnenja so …", left: "navadno trdna in jasna", right: "vedno odprta za druge zorne kote" },
  evidence: { q: "Odločam se predvsem na podlagi …", left: "tega, kar je delovalo že prej", right: "novega razmisleka od začetka" },
  image: { q: "Najbolj mi je mar za …", left: "to, kaj si bodo mislili drugi", right: "to, kar v resnici mislim, četudi ni priljubljeno" },
};
export const stance: Record<string, string> = {
  conf1: "V skupini naravno prevzamem vodstvo.",
  conf2: "Pogosto zadržim svoje mnenje zase, da ne motim drugih.",
  trust1: "Čutim, da spadam v večino skupin, v katerih sem.",
  trust2: "Raje ostanem zunaj skupin in delam po svoje.",
};

export const bond: Record<string, string> = {
  appreciation: "Čutim, da me {name} ceni.",
  trust: "Zaupam, da je {name} na moji strani.",
  commitment: "Čutim, da {name} jemlje najino vez resno.",
  repair: "Ko se ne strinjava, najdeva pot nazaj drug do drugega.",
  fun: "Skupaj se smejiva in zabavava.",
  understood: "Čutim, da me {name} razume.",
  safety: "{name} je nekdo, komur lahko brez strahu povem, kaj potrebujem.",
  growth: "Drug drugemu pomagava rasti in preizkušati nove stvari.",
};
export const bondDims: Record<string, { name: string; strength: string; growth: string; practice: string }> = {
  appreciation: { name: "Cenjenje", strength: "Oba se počutita cenjena: to je eden močnih napovednikov trajne vezi.", growth: "Cenjenje se morda izgublja v vsakdanu.", practice: "Ta teden vsak večer delita eno konkretno stvar, ki sta jo pri drugem cenila." },
  trust: { name: "Zaupanje", strength: "Varno vama je, da se zanašata drug na drugega.", growth: "Zaupanje morda potrebuje malo nege.", practice: "Dajta eno majhno obljubo in jo izpolnita tako, da se vidi." },
  commitment: { name: "Zavezanost", strength: "Oba čutita, da je drugi zraven zares.", growth: "Eden od vaju ali oba morda nista prepričana, kam to vodi.", practice: "Pogovorita se, kako bi želela, da je vajina vez videti čez eno leto." },
  repair: { name: "Popravilo po sporu", strength: "Vesta, kako se po trenju vrniti drug k drugemu.", growth: "Prepiri morda ostanejo viseti brez popravila.", practice: "Dogovorita se za stavek sprave, na primer „lahko začneva znova?“" },
  fun: { name: "Zabava in igra", strength: "Drug v drugem resnično uživata.", growth: "Igra je morda zdrsnila na dno seznama.", practice: "V naslednjih 7 dneh skupaj naredita nekaj novega in smešnega." },
  understood: { name: "Občutek razumljenosti", strength: "Čutita, da drug drugega vidita.", growth: "Občutek, da te drugi razume, bi bil lahko močnejši.", practice: "V naslednjem pogovoru poskusita stavek „če te prav razumem, praviš, da …“" },
  safety: { name: "Varnost, da spregovoriš", strength: "Svoje potrebe lahko izrečeta brez strahu.", growth: "Spregovoriti se ti morda trenutno zdi tvegano.", practice: "Uvedita tedenski 15-minutni pogovor, v katerem lahko oba povesta vse, a prijazno." },
  growth: { name: "Skupna rast", strength: "Drug iz drugega izvabita najboljše.", growth: "Morda si želita več skupne rasti.", practice: "Izberita eno stvar, ki se je bosta ta mesec skupaj naučila ali jo preizkusila." },
};

export const meta: Record<"big-five" | "attachment" | "nine" | "care" | "shadow" | "dosha" | "explorer", { title: string; tagline: string; intro: string; unlocks: string; note?: string }> = {
  "big-five": { title: "Big Five (velikih pet)", tagline: "Najbolje preverjen test osebnosti", intro: "Oceni, kako dobro te vsaka trditev opisuje, kot si na splošno zdaj, in ne, kot si želiš biti.", unlocks: "Big Five · štirje temperamenti · slog v štirih črkah · natančnejši jin in jang", note: "Trditve: Mini-IPIP (Donnellan in sodelavci, 2006) iz javno dostopne zbirke International Personality Item Pool (ipip.ori.org)." },
  "attachment": { title: "Slog navezanosti", tagline: "Bližina in prostor v ljubezni", intro: "Pomisli na svoje tesne odnose na splošno (partnerje, dobre prijatelje ali družino).", unlocks: "Analiza sloga navezanosti · vpogled v vzorec lovljenja in umikanja", note: "Naše trditve, ki merijo dve dobro raziskani razsežnosti (tesnobo in izogibanje). Kratko orodje za razmislek, ne klinični test." },
  "nine": { title: "Devet motivacij", tagline: "Kaj te žene v jedru", intro: "Koliko je vsaka trditev podobna tebi?", unlocks: "Slog motivacije · krilo · smeri rasti in stresa" },
  "care": { title: "Načini skrbi", tagline: "Kako daješ in sprejemaš skrb", intro: "Izberi tisto, kar bi ti pomenilo več. Napačnih odgovorov ni.", unlocks: "Načini skrbi · prevajalni zemljevid v združljivosti" },
  "shadow": { title: "Senca in luč", tagline: "Tvoje šibke točke in skriti darovi", intro: "Odgovarjaj iskreno. To je zasebno in je namenjeno tvoji rasti. Vsaka senca nosi dar.", unlocks: "Profil sence in luči · ples senc v združljivosti", note: "Naše trditve, navdihnjene z raziskavami zavisti, pohlepa, jeze in samonadzora. Samo za razmislek, nikoli moralna sodba." },
  "dosha": { title: "Telesni tip", tagline: "Ajurveda za tvojo energijo", intro: "Izberi tisto, kar je zate veljalo večji del življenja. Ta del lahko preskočiš: ni obvezen.", unlocks: "Tip telesa in energije · obredi za ravnovesje" },
  "explorer": { title: "Avtopilot ali raziskovalec", tagline: "Kako deluje tvoj um", intro: "Povleci proti strani, ki ti je bližja.", unlocks: "Um avtopilota ali raziskovalca · zemljevid družbene drže" },
};
