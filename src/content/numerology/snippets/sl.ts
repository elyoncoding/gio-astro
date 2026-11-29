import type { SnippetSet } from "./types";

/**
 * Slovenian search snippets, one line per page. Keys and limits are explained in ./types.ts.
 * Angel numbers and mirror hours live in ./sl-numbers.ts. Birthday days, number pairs and 2027 years live in their own files.
 */
export const snippetsSl: SnippetSet = {
  // Hubs
  "hub": { title: "Numerologija: pomen števil in brezplačni kalkulatorji", description: "Angelske številke, zrcalne ure, življenjska pot in osebno leto, razloženi preprosto. Zraven še brezplačni kalkulatorji, ki ničesar ne shranijo." },
  "angel-numbers": { title: "Angelske številke pomen: 111, 222, 1111 in druge", description: "Od 111 prek 1212 do 4444: kaj vsaka angelska številka pomeni v ljubezni in pri delu, zakaj se pojavi prav zdaj in kaj lahko poskusiš, ko jo zagledaš." },
  "mirror-hours": { title: "Zrcalne ure pomen: 11:11, 12:12 in druge", description: "Zakaj vedno znova vidiš 11:11 ali 22:22 in na kaj te lahko vsaka zrcalna ura opozori v ljubezni, pri delu in v vsakdanu. Izberi svojo uro na številčnici." },
  "life-path": { title: "Življenjska pot 1 do 9, 11, 22 in 33: pomen števil", description: "Življenjska pot se izračuna iz celotnega datuma rojstva in opiše tvojo osnovno smer. Tu so močne plati, ljubezen, delo in senca vsakega števila, od 1 do 33." },
  "personal-year": { title: "Osebno leto 1 do 9: izračunaj svoje in poglej pomen", description: "Tvoje leto v devetletnem ciklu: mesec in dan rojstva seštej s tekočim letom, vsoto zmanjšaj in preberi, kaj ti osebno leto običajno prinese." },
  "personal-year-2027": { title: "Osebno leto 2027: izračunaj število in preberi pomen", description: "Zmanjšaj mesec in dan rojstva, prištej 2 in še enkrat zmanjšaj: to je tvoje osebno leto za 2027. S kalkulatorjem in vodnikom za ljubezen, delo in denar." },
  "master-numbers": { title: "Mojstrska števila pomen: 11, 22 in 33", description: "Zakaj se 11, 22 in 33 ne zmanjšajo na eno števko: večji darovi, težje zahteve. Kaj terjajo navdihnjeni, mojster graditelj in mojster učitelj." },
  "karmic-debt": { title: "Karmični dolg 13, 14, 16 in 19: pomen števil", description: "Števila 13, 14, 16 in 19 se imenujejo karmični dolg, a niso kazen, temveč teme za rast. Kako najdeš svoje število in ena vaja za začetek." },
  "compatibility": { title: "Ujemanje življenjskih poti: vseh 78 parov števil", description: "Kako se ujemata vajini življenjski poti: vseh 78 parov za ljubezen, prijateljstvo in delo, s kalkulatorjem, ki obe števili najde iz datumov rojstva." },
  "personal-day": { title: "Osebni dan v numerologiji: tema današnjega dneva", description: "Datum rojstva in današnji datum dasta število od 1 do 9. To dnevu da majhno temo: spodbudo, da začneš, počakaš, ustvarjaš ali nekaj pripelješ do konca." },
  "expression-number": { title: "Število izraza: talenti, skriti v tvojem imenu", description: "Število izraza, znano tudi kot število usode, se izračuna iz vseh črk polnega imena. Pokaže, kakšno orodje nosiš s sabo in kako dokončuješ stvari." },
  "soul-urge-number": { title: "Število duše v numerologiji: kaj te žene od znotraj", description: "Število duše ali želja srca pride iz samoglasnikov v tvojem imenu in pokaže, po čem hrepeniš, ko nikomur nič ne dokazuješ. S kalkulatorjem za ime in priimek." },
  "personality-number": { title: "Število osebnosti: kako te drugi vidijo na prvi pogled", description: "Število osebnosti pride iz soglasnikov v imenu in pokaže vtis, ki ga pustiš, preden te ljudje spoznajo. Predstavljaj si ga kot vhodna vrata svoje hiše." },
  "birthday-number": { title: "Število rojstnega dne: pomen vsakega dne od 1 do 31", description: "Dan tvojega rojstva v numerologiji beremo kot poseben dar. Poišči svoj dan od 1 do 31 in poglej, kateri talent doda. Računanje sploh ni potrebno." },
  "maturity-number": { title: "Število zrelosti: kdo postajaš z leti", description: "Življenjska pot in število izraza skupaj dasta število zrelosti, ki naj bi se okrepilo nekje od štiridesetih. Lahko pojasni pozno spremembo smeri ali poklica." },

  // Calculators
  "calculator": { title: "Numerološki kalkulator: življenjska pot, ime, leto", description: "Izračunaj življenjsko pot, števila imena, osebno leto in ujemanje števil v nekaj sekundah. Brezplačno, vse, kar vneseš, pa ostane na tvoji napravi." },
  "calculator/life-path": { title: "Kalkulator življenjske poti: brezplačen izračun", description: "Vnesi datum rojstva in v nekaj sekundah dobi število življenjske poti, tudi mojstrska 11, 22 in 33. Brezplačno, brez shranjevanja, z rešenim primerom." },
  "calculator/name": { title: "Kalkulator imena: numerologija imena in priimka", description: "Ime in priimek dasta tri števila: izraza, duše in osebnosti. Vpiši ju, črke č, š in ž se preračunajo same, nato pa preberi, kaj ti pove vsako število." },
  "calculator/personal-year": { title: "Kalkulator osebnega leta: izračunaj svoje število", description: "Vnesi datum rojstva in poglej, v katerem letu devetletnega cikla si, od svežega začetka do zaključka. Brez shranjevanja podatkov in s pomenom tvojega leta." },
  "calculator/compatibility": { title: "Kalkulator ujemanja števil za dve osebi", description: "Primerjaj dva datuma rojstva in poglej, kako se ujemata vajini življenjski poti: isto število, prijateljski par ali nasprotje. Osnovni rezultat je brezplačen." },

  // Life path numbers
  "life-path/1": { title: "Življenjska pot 1 pomen: nekdo mora iti prvi", description: "Življenjska pot 1, Pionir: kreneš brez zemljevida, drugi ti sledijo. Senca je zavračanje pomoči. V ljubezni se največ naučiš, ko vodenje prepustiš drugemu." },
  "life-path/2": { title: "Življenjska pot 2 pomen: tihi mirotvorec", description: "Življenjska pot 2, Mirotvorec: bereš ljudi in ob tebi se počutijo varno. V ljubezni živiš od drobnih pozornosti. Tvoja rast je, da poveš, kaj potrebuješ." },
  "life-path/3": { title: "Življenjska pot 3 pomen: besede, barve in smeh", description: "Življenjska pot 3, Pripovedovalec: čustva spremeniš v besede in smeh. V ljubezni potrebuješ igro. Senca je deset sijajnih začetkov in malo dokončanih stvari." },
  "life-path/4": { title: "Življenjska pot 4 pomen: sanje s temelji", description: "Življenjska pot 4, Graditelj: ko drugi zganjajo paniko, ti napišeš seznam. V ljubezni skrb kažeš z dejanji in potrebuješ nekoga, ki v tem vidi romantiko." },
  "life-path/5": { title: "Življenjska pot 5 pomen: življenje v vseh okusih", description: "Življenjska pot 5, Svobodni duh: učiš se s početjem in ostaneš, kjer te nihče ne zapira. Kakšno delo ti ustreza in zakaj je globina tudi pustolovščina." },
  "life-path/6": { title: "Življenjska pot 6 pomen: ljubezen v dejanjih", description: "Življenjska pot 6, Negovalec: opaziš, kaj je treba, preden kdo prosi. Tvoja rast v ljubezni je spoznanje, da je ni treba zaslužiti s toliko dajanja." },
  "life-path/7": { title: "Življenjska pot 7 pomen: vprašanje pod vprašanjem", description: "Življenjska pot 7, Iskalec: pod hrupom najdeš vzorec. Ljubezen potrebuje zaupanje, prostor in sproščen molk. Senca je osamitev, ki ji praviš neodvisnost." },
  "life-path/8": { title: "Življenjska pot 8 pomen: moč odprte dlani", description: "Življenjska pot 8, Gonilna sila: nosiš tisto, kar bi druge zlomilo. Zakaj merjenje vrednosti z rezultati ne vodi nikamor dobro, ne pri delu ne v ljubezni." },
  "life-path/9": { title: "Življenjska pot 9 pomen: daj in spusti", description: "Življenjska pot 9, Humanist: za vedenjem vidiš človeka. Tvoja rast v ljubezni je, da ljubiš resnično, nepopolno osebo pred sabo, ne pa ideje o njej." },
  "life-path/11": { title: "Življenjska pot 11 pomen: ozemlji navdih", description: "Življenjska pot 11, mojstrsko število intuicije: ljudem daješ besede za to, kar čutijo. Senca je živčna preobremenjenost, tu pa piše, kako najdeš trdna tla." },
  "life-path/22": { title: "Življenjska pot 22 pomen: sanje, narisane v merilu", description: "Življenjska pot 22, Mojster graditelj: velika vizija in disciplina. Senca je občutek, da je vse pod ogromnim neuspeh. Kaj te pod tem pritiskom drži pokonci." },
  "life-path/33": { title: "Življenjska pot 33 pomen: ljubezen, ki uči druge", description: "Življenjska pot 33, Mojster učitelj: vodiš z zgledom, ne s pravili. Senca je samožrtvovanje, zato je pomembno, da izbiraš ljudi, ki ti skrb vračajo." },

  // Personal years
  "personal-year/1": { title: "Osebno leto 1 pomen: leto novih začetkov", description: "Osebno leto 1 je kot peron z novo vozovnico v roki: lahkotno in malo živčno. Prvi meseci nagrajujejo jasne odločitve, do decembra pa imaš kaj pokazati." },
  "personal-year/2": { title: "Osebno leto 2 pomen: potrpežljivost in partnerstvo", description: "V osebnem letu 2 čakaš, da testo vzhaja: toplota in čas opravita preostanek. Dobro leto za zavezo, spravo in poslušanje, slabo pa za naglico." },
  "personal-year/3": { title: "Osebno leto 3 pomen: izražanje in veselje", description: "V osebnem letu 3 so okna na stežaj odprta: družba, ustvarjanje, vidnost. Kako ga izkoristiti in zakaj jesen zahteva izbiro, katere projekte dokončati." },
  "personal-year/4": { title: "Osebno leto 4 pomen: postavljanje temeljev", description: "V osebnem letu 4 se zdi, da se nič ne dogaja, stene pa rastejo opeka za opeko. Kaj zdaj šteje pri denarju, zdravju in domu ter zakaj se doslednost izplača." },
  "personal-year/5": { title: "Osebno leto 5 pomen: sprememba in svoboda", description: "V osebnem letu 5 se kovček pakira v naglici: načrti se spreminjajo, z njimi pa tudi ti. Gibanje pride spomladi, jesen pa pomaga izbrati, kaj ostane." },
  "personal-year/6": { title: "Osebno leto 6 pomen: ljubezen in odgovornost", description: "V osebnem letu 6 je ljubezen v središču: zaroke, selitve, pogovori pozno v noč. Breme deli z drugimi, počitek pa si naroči kot termin pri zdravniku." },
  "personal-year/7": { title: "Osebno leto 7 pomen: tišina in delo na sebi", description: "Osebno leto 7 je kot lesena koča na Pohorju, polna knjig. Hrup se poleže, počitek pa postane koristno delo. Zakaj se zdaj ne splača izsiljevati rezultatov." },
  "personal-year/8": { title: "Osebno leto 8 pomen: moč in žetev", description: "Osebno leto 8 je čas žetve: prispe sad prejšnjih sezon, z njim pa vprašanje, kaj storiti naprej. Kako zahtevati, kar ti pripada, in ob tem ne izgoreti." },
  "personal-year/9": { title: "Osebno leto 9 pomen: zaključevanje in izpuščanje", description: "Osebno leto 9 je kot konec počitnic na obali: pospravi, odpusti, naredi prostor in ne začenjaj velikih novih stvari. Za njim pride novo osebno leto 1." },

  // Karmic debt
  "karmic-debt/13": { title: "Karmični dolg 13: delo, ki osvobaja", description: "Število 13 se zmanjša na 4 in nosi staro lekcijo o trudu: nič ne gre zlahka, a kar gradiš počasi, ostane trdno. Zraven je vaja za trideset dni." },
  "karmic-debt/14": { title: "Karmični dolg 14: svoboda s središčem", description: "Število 14 se zmanjša na 5 in nosi lekcijo o pretiravanju in samoobvladanju: uživaj v svobodi in se v njej ne izgubi. Z dnevnim obredom, ki ostaja enak." },
  "karmic-debt/16": { title: "Karmični dolg 16: stolp in ponovna gradnja", description: "Število 16 se zmanjša na 7 in nosi staro podobo stolpa, v katerega je udarila strela: ego pade, da zraste nekaj resničnejšega. Z vajo za vsak teden." },
  "karmic-debt/19": { title: "Karmični dolg 19: moč, ki vključuje druge", description: "Število 19 se zmanjša na 1 in sprašuje, kako stati na lastnih nogah in pri tem ne izključiti drugih. Vaja: prosi za pomoč pri eni stvari in jo sprejmi." },
};
