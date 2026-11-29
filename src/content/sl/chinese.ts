import type { Animal, WuXing, AnimalRelation, ElementRelation } from "@/engine/chinese";

export const animals: Record<Animal, { name: string; essence: string; gifts: string; edge: string }> = {
  rat: { name: "Podgana", essence: "Hitra pamet, iznajdljivost in šarm. Priložnosti opaziš, še preden drugi sploh vidijo vrata.", gifts: "bistrost, prilagodljivost, zvestoba svojemu krogu", edge: "skrbi in pretirano načrtovanje" },
  ox: { name: "Bivol", essence: "Potrpežljivost, zanesljivost in moč. Zmaguješ z vztrajnim delom in držiš besedo.", gifts: "zanesljivost, vzdržljivost, poštenost", edge: "trma, ko je potrebna sprememba" },
  tiger: { name: "Tiger", essence: "Pogum, strast in magnetnost. Zaščitiš šibkejšega in ravnaš po prepričanju.", gifts: "pogum, karizma, velikodušnost", edge: "impulzivnost in nemir" },
  rabbit: { name: "Zajec", essence: "Nežnost, eleganca in pronicljivost. Kjerkoli se ustališ, ustvariš mir in lepoto.", gifts: "prijaznost, takt, dober okus", edge: "izogibanje sporu, ki se mora zgoditi" },
  dragon: { name: "Zmaj", essence: "Drznost, vizija in polno življenjske moči. Sanjaš na veliko in druge navdihneš, da ti sledijo.", gifts: "samozavest, energija, vizija", edge: "nestrpnost in ošabnost" },
  snake: { name: "Kača", essence: "Modrost, intuicija in zbranost. Prostor hitro prebereš in se skozenj giblješ s tiho milino.", gifts: "uvid, mirnost, eleganca", edge: "skrivnostnost in nezaupljivost" },
  horse: { name: "Konj", essence: "Svoboden duh, toplina in energija. Potrebuješ odprt prostor, gibanje in iskreno družbo.", gifts: "navdušenje, neodvisnost, vedrina", edge: "nemir in kratka potrpežljivost" },
  goat: { name: "Koza", essence: "Blagost, umetniška žilica in dobro srce. Prinašaš mehkobo, ustvarjalnost in skrb.", gifts: "sočutje, ustvarjalnost, sozvočje", edge: "skrbi in neodločnost" },
  monkey: { name: "Opica", essence: "Pamet, igrivost in inventivnost. Težave rešuješ s humorjem in svežimi zamislimi.", gifts: "iznajdljivost, duhovitost, radovednost", edge: "nemir in porednost" },
  rooster: { name: "Petelin", essence: "Pozorno oko, pridnost in iskrenost. Ponos ti pomeni, da stvari narediš, kot je treba.", gifts: "natančnost, pogum, odkritost", edge: "kritičnost in perfekcionizem" },
  dog: { name: "Pes", essence: "Zvestoba, pravičnost in zaščitniškost. Stojiš ob svojih ljudeh in svojih načelih.", gifts: "zvestoba, poštenost, čut za pravičnost", edge: "tesnoba in črnogledost" },
  pig: { name: "Prašič", essence: "Velikodušnost, iskrenost in veselje do zabave. Uživaš v življenju in želiš, da so vsi za mizo.", gifts: "toplina, velikodušnost, strpnost", edge: "naivnost in pretiravanje z užitki" },
};

export const wuxing: Record<WuXing, { name: string; text: string; color: string }> = {
  wood: { name: "Les", text: "rast, prijaznost in načrtovanje: energija pomladi", color: "zelena" },
  fire: { name: "Ogenj", text: "strast, veselje in vidnost: energija poletja", color: "rdeča" },
  earth: { name: "Zemlja", text: "stabilnost, skrb in zaupanje: energija poznega poletja", color: "rumena" },
  metal: { name: "Kovina", text: "jasnost, struktura in celovitost: energija jeseni", color: "bela" },
  water: { name: "Voda", text: "modrost, globina in tok: energija zime", color: "črna/modra" },
};

export const animalRelations: Record<AnimalRelation, { name: string; text: string }> = {
  "six-harmony": { name: "Skrivna prijatelja (šest harmonij)", text: "Tradicija to imenuje enega od šestih skladnih parov: tiho, naravno zavezništvo, v katerem vsak pokrije slepo pego drugega." },
  trine: { name: "Trigon iste ekipe", text: "Spadata v isto skupino treh znamenj, ki si deli vrednote in ritem: razumevanje pride zlahka." },
  same: { name: "Zrcalni živali", text: "Imata isto žival, zato se hitro prepoznata, skupaj z močnimi stranmi in trmastimi navadami." },
  neutral: { name: "Odprto polje", text: "Tradicija ne da močnega znaka ne v eno ne v drugo smer. To vez večinoma oblikuje tisto, kar gradita." },
  harm: { name: "Občutljiv par", text: "Tradicija tu opozarja na drobne nesporazume. Jasne besede in prijaznost v malih stvareh naredijo razliko." },
  clash: { name: "Magnetni nasprotji", text: "Na zodiakalnem krogu stojita drug nasproti drugemu. To prinaša privlačnost in izziv: močno iskro in veliko tega, kar se lahko naučita drug od drugega." },
};

export const elementRelations: Record<ElementRelation, string> = {
  generating: "En element hrani drugega (kot les hrani ogenj): naraven tok podpore.",
  same: "Imata isti element: razumevanje je lahko, skupne navade pa se lahko okrepijo.",
  controlling: "En element oblikuje drugega (kot voda umiri ogenj). Če se to spoštuje, prinese strukturo in rast; če se prezre, trenje.",
};
