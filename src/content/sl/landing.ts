import type { landing as En } from "../en/landing";
export const landing: typeof En = {
  signs: { more: "Še več z neba" },
  tests: { eyebrow: "Osebnostni testi", title: ["Sedem kratkih testov, ", "vsi brezplačni", ""], sub: "Vsak traja od ene do tri minute. Brez računa in brez datuma rojstva: izberi test in prvo vprašanje je že na zaslonu.", all: "Poglej vse teste" },
  pairs: {
    eyebrow: "Združljivost", title: ["Kako se dve osebi ", "ujemata", ""], sub: "Začni pri znamenjih ali primerjaj dve resnični osebi po datumih rojstva.",
    cards: [
      { t: "Ujemanje znamenj", d: "Kateri koli dve znamenji, s preprostimi besedami." },
      { t: "Primerjaj dve osebi", d: "Dovolj sta datuma rojstva. Rezultati testov dodajo globino." },
      { t: "Preverba odnosa", d: "Vsak odgovori na deset vprašanj, drug ob drugem." },
    ],
  },
  how: {
    eyebrow: "Kako deluje", title: ["Trije preprosti koraki", "", ""], more: "Kako nastane vsako branje",
    steps: [
      ["Izberi test", "Začne se takoj. Napredek se po vsakem odgovoru shrani na tej napravi, zato lahko kadar koli prekineš in se vrneš."],
      ["Poglej svoj rezultat", "Kratek predogled se prikaže takoj. Pusti ime in e-poštni naslov, pa se odpre celoten rezultat. To narediš enkrat na napravo."],
      ["Pojdi naprej, če želiš", "Dodaj datum rojstva za svojo karto, svoj dan in združljivost. Vprašamo samo, ko stran to res potrebuje."],
    ] as [string, string][],
  },
  trust: {
    eyebrow: "Naša obljuba", title: ["Upanje brez lažne gotovosti. ", "Vrednost brez pasti.", ""], read: "Preberi obljubo",
    items: ["Zdaj brezplačno, brez kartice in brez plačilnega zidu na koncu", "Astrologija in numerologija sta ogledali za razmislek, nikoli napovedi", "Povemo, kaj podpirajo raziskave in kaj je tradicija", "Brez lažne nujnosti, brez „jasnovidka tipka“, brez lažnih mnenj"],
  },
  faqTitle: "Dobro je vedeti",
  faq: [
    ["Je res brezplačno?", "Da. Vsak test, karta in poročilo o združljivosti so zdaj brezplačni, brez kartice in brez plačilnega zidu na koncu. Pozneje lahko pridejo neobvezni plačljivi dodatki, njihove cene pa bomo najprej objavili."],
    ["Ali potrebujem račun?", "Ne. Testi, horoskopi in numerologija delujejo tudi brez njega. Neobvezen brezplačen račun shrani varnostno kopijo tvojega profila in ga usklajuje med napravami."],
    ["Zakaj potrebujete moje ime in e-pošto?", "Po testu takoj vidiš kratek predogled. Ime in e-poštni naslov nato odpreta celoten rezultat, potem pa ostanejo odprti tudi vsi drugi rezultati na tej napravi. Rezultati se prikažejo na zaslonu, oglasna sporočila pa so ločena izbira, ki jo lahko preskočiš."],
    ["Kje so shranjeni moji podatki?", "Tvoji odgovori in rezultati ostanejo v brskalniku, na tvoji napravi, razen če izbereš račun, ki jih varnostno shrani v EU. Če pustiš ime in e-poštni naslov, hranimo ta dva podatka, tvojih odgovorov pa nikoli. Vse lahko kadar koli izvoziš ali izbrišeš."],
    ["Ali potrebujem datum ali uro rojstva?", "Za teste ne. Za karto je za začetek dovolj datum rojstva. Ura in kraj dodata ascendent, hiše in natančnejši položaj Lune."],
    ["Ali astrologija lahko napove, kdo mi ustreza?", "Ne, in nikoli se ne bomo pretvarjali, da lahko. Astrologija in numerologija sta dobri ogledali za razmislek. Zato imamo tudi teste, ki jih podpirajo raziskave (Velikih pet, stil navezanosti), in vsakega pošteno označimo."],
  ] as [string, string][],
  cta: { title: ["Pripravljeni smo, ", "ko boš ti", "."], sub: "Izberi test in poglej, kaj se pokaže. Brezplačno je in se začne takoj." },
};
