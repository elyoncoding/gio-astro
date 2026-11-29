/**
 * Slovenian blocks for the legal and method pages: src/app/[lang]/privacy, terms, promise and learn.
 * Each component mirrors that page's PageSr (structure, classNames, components, props) with the text translated from PageEn.
 * Wiring: in each page file add `lang === "sl" ? <PrivacySl /> : …` (and TermsSl, PromiseSl, LearnSl) next to the sr branch.
 * `Mail` is copied from the privacy page, where it is a local helper.
 */
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { PrivacyControls } from "@/components/PrivacyControls";
import { PRIVACY_VERSION } from "@/lib/lead";

const Mail = () => <a href="mailto:contact@horoscop.si">contact@horoscop.si</a>;

export function PrivacySl() {
  return (
    <article className="prose-soft" lang="sl">
      <PageHero emblem="moon" img="milkyway" title={<>Zasebnost</>} />
      <p className="text-sm text-dim">Osnutek, različica {PRIVACY_VERSION}: besedilo mora še pregledati pravnik.</p>
      <h2>Na kratko</h2>
      <p>Tvoji rojstni podatki, odgovori na teste, rezultati, ljudje, ki jih dodaš, in tvoj dnevnik ostanejo <b>v tvojem brskalniku</b> na tej napravi, tudi izračuni potekajo tukaj. <b>Račun ni obvezen.</b> Nekaj stvari vseeno zapusti tvojo napravo in ta stran našteje vsako od njih: predvsem ime in e-poštni naslov, ki nam ju daš, da odpreš celoten rezultat testa. Tvoji odgovori in rezultati nikoli ne potujejo z njima. Podatkov nikoli ne prodajamo.</p>
      <h2>Kdo je odgovoren</h2>
      <p>Za podatke, opisane na tej strani, je odgovoren horoscop.si. Glede česar koli na tej strani nam piši na <Mail />.</p>
      <h2>Kaj ostane na tvoji napravi</h2>
      <p>Rojstni podatki, odgovori na teste in rezultati, ljudje, ki jih dodaš, in zapisi v dnevniku so shranjeni v lokalnem pomnilniku tvojega brskalnika. Tam je tudi zaznamek, da so tvoji podatki že oddani, da te obrazec ne sprašuje dvakrat. Če pošiljanje obrazca ni uspelo, tvoje ime in e-poštni naslov tam počakata do naslednjega obiska, nato ju pošljemo in odstranimo z naprave.</p>
      <h2>Kaj zapusti tvojo napravo in zakaj</h2>
      <ul>
        <li><b>Tvoje ime in e-poštni naslov, ko odpreš celoten rezultat testa.</b> Shranimo tudi tvoj jezik, katere teste imaš opravljene, tvoje izbire glede privolitve, različico te strani in datume. Uporabimo jih, da ti odpremo rezultate, ti pošljemo spodaj opisano e-sporočilo in ti odgovorimo, če nam pišeš. Ti podatki so pogoj za celoten rezultat, ki ne stane nič. Pravna podlaga: člen 6(1)(b) GDPR, ker nas za ta rezultat prosiš ti. Tvoji odgovori in rezultati se nikoli ne pošljejo.</li>
        <li><b>Eno e-sporočilo po tem obrazcu.</b> Vsebuje povezavo nazaj na test in na tvoje rezultate na tej napravi, samo pa rezultatov ne vsebuje. Pošljemo ga le, če je spodaj opisano preverjanje proti robotom uspešno, največ enkrat na test in običajno ne pogosteje kot enkrat v 30 dneh, in nikoli na naslov, ki se je odjavil. Pošlje se prek storitve Resend. Pravna podlaga je ista.</li>
        <li><b>Tvoj naslov IP, za trenutek, ko pošlješ ta obrazec.</b> Spremenimo ga v zgoščeno vrednost s ključem, ki se menja vsak dan, in po njej štejemo zahteve in e-sporočila, da preprečimo zlorabo. Pri IPv6 uporabimo samo omrežni del. Samega naslova nikoli ne shranimo. Pravna podlaga: člen 6(1)(f) GDPR, naš interes, da storitev ostane varna.</li>
        <li><b>Novice po e-pošti, samo če zanje prosiš dvakrat.</b> Polje ni obvezno in ni vnaprej označeno, tvoj rezultat pa nikoli ni odvisen od njega. Če ga označiš, zgoraj opisano e-sporočilo vsebuje gumb za potrditev, in šele ta klik šteje kot privolitev. Kot dokaz shranimo besedilo ob polju ter čas, ko je bilo polje označeno in ko je bila privolitev potrjena. Glasila še ne pošiljamo. Pravna podlaga: tvoja privolitev, člen 6(1)(a) GDPR.</li>
        <li><b>Štetje uporabe.</b> Ko se odpre stran ali je test končan, zabeležimo, kaj se je zgodilo, stran, jezik in pri testu tudi kateri test, skupaj z naključno številko seje, ki živi v zavihku tvojega brskalnika in izgine, ko ga zapreš. Za to ne uporabljamo piškotkov. Ob prijavi v račun zapis vsebuje tudi oznako tvojega računa. Pravna podlaga: člen 6(1)(f) GDPR, naš interes vedeti, kateri deli strani se uporabljajo.</li>
        <li><b>Preverjanje proti robotom.</b> Obrazec pri testu naloži Cloudflare Turnstile, ko ga začneš izpolnjevati, obrazca za prijavo in novice pa takrat, ko je preverjanje vklopljeno. Turnstile prebere tvoj naslov IP in tehnične podatke o tvojem brskalniku, da loči ljudi od robotov. Pravna podlaga: člen 6(1)(f) GDPR, varovanje obrazcev pred zlorabo.</li>
        <li><b>Iskanje krajev.</b> Kraje iščemo na seznamu na tej strani. Če ni zadetka, se to, kar vpišeš, skupaj s tvojim naslovom IP pošlje iskalni storitvi Open-Meteo. Pravna podlaga: člen 6(1)(f) GDPR, iskanje manjših krajev.</li>
        <li><b>Novice o Premiumu.</b> Če pustiš e-poštni naslov, da te obvestimo, ko se Premium odpre, shranimo tvoj e-poštni naslov, jezik in mesto, kjer je bil puščen, da ti lahko sporočimo. Pravna podlaga: člen 6(1)(b) GDPR.</li>
        <li><b>Račun, samo če ga ustvariš.</b> Tvoj e-poštni naslov, profil, odgovori na teste in rezultati, dodani ljudje, rezultati Preverbe odnosa, zapisi v dnevniku in izbire glede privolitve so shranjeni pri našem ponudniku podatkovne baze v EU (Švedska), zaščiteni tako, da jih lahko bere samo tvoj prijavljeni račun. Sporočila, ki jih pošlješ z gumbom za povratne informacije, shranimo skupaj s stranjo in vrsto brskalnika. E-sporočila za prijavo se pošiljajo prek storitve Resend. Pravna podlaga: člen 6(1)(b) GDPR, za občutljive odgovore pa tvoja izrecna privolitev, člen 9(2)(a) GDPR.</li>
        <li><b>Nalaganje strani.</b> Naš ponudnik gostovanja in naš ponudnik podatkovne baze vidita običajne tehnične podatke, kot je tvoj naslov IP, ko tvoj brskalnik komunicira z njima, in jih hranita v svojih dnevniških datotekah. Pravna podlaga: člen 6(1)(f) GDPR, delovanje strani.</li>
      </ul>
      <p>Brez analitičnih piškotkov, brez oglaševalskih sledilnikov.</p>
      <h2>Kako dolgo hranimo podatke</h2>
      <ul>
        <li>Ime in e-poštni naslov iz obrazca pri testu: 24 mesecev po tvoji zadnji oddaji, nato se samodejno izbrišeta.</li>
        <li>S potrjenim da za novice: dokler se ne odjaviš. Nato zapis hranimo še 24 mesecev, da ti ne pišemo znova, potem ga izbrišemo.</li>
        <li>Zgoščeni naslovi IP: približno 24 ur. Povezave za potrditev prenehajo delovati po 30 dneh.</li>
        <li>E-poštni naslovi, puščeni za novice o Premiumu: 24 mesecev. Štetje uporabe: 14 mesecev.</li>
        <li>Podatki računa: dokler ne izbrišeš računa.</li>
        <li>Dnevniške datoteke gostovanja in podatkovne baze: toliko časa, kot jih hranita ta ponudnika.</li>
      </ul>
      <h2>Kdo nam pomaga</h2>
      <ul>
        <li><b>Supabase:</b> podatkovna baza, prijava in strežniške funkcije, v EU (Švedska).</li>
        <li><b>Vercel:</b> gostovanje spletne strani in njene dnevniške datoteke.</li>
        <li><b>Resend:</b> pošiljanje e-pošte.</li>
        <li><b>Cloudflare:</b> preverjanje proti robotom Turnstile.</li>
        <li><b>Open-Meteo:</b> iskanje krajev, ki jih ni na našem seznamu.</li>
      </ul>
      <p>Nekatera od teh podjetij imajo sedež v Združenih državah Amerike, zato lahko tvoji podatki dosežejo tamkajšnje strežnike.</p>
      <h2>Tvoje pravice</h2>
      <p>Od nas lahko zahtevaš kopijo svojih podatkov ter njihov popravek, izbris, omejitev obdelave ali prenos. Ugovarjaš lahko vsemu, kar počnemo na podlagi lastnega interesa. Privolitev lahko kadar koli prekličeš, kar ne vpliva na to, kar se je zgodilo prej. Pritožbo lahko vložiš tudi pri organu za varstvo podatkov v kraju, kjer živiš.</p>
      <h2>Kako ustaviti ali izbrisati</h2>
      <ul>
        <li><b>Novice:</b> uporabi povezavo za odjavo v katerem koli našem e-sporočilu ali piši na <Mail />.</li>
        <li><b>Tvoje ime in e-poštni naslov:</b> piši na <Mail /> in ju bomo izbrisali. Brisanje na tej napravi ju ne odstrani z našega seznama.</li>
        <li><b>Ta naprava:</b> uporabi nastavitve spodaj.</li>
      </ul>
      <h2>Občutljivi odgovori</h2>
      <p>Odgovori na teste o odnosih, čustvih in tvojem telesu so lahko osebni. Brez računa ostanejo na tvoji napravi. Z računom jih shranimo šele po tvoji izrecni privolitvi, ki jo lahko prekličeš tako, da izbrišeš račun. Kode profila, ki jih deliš, vsebujejo tvoje rojstne podatke in rezultate, zato jih deli samo z ljudmi, ki jim zaupaš.</p>
      <h2>Drugi ljudje</h2>
      <p>Če dodaš nekoga drugega, njegovi podatki ostanejo na tvoji napravi in v tvojem računu, če ga imaš. Prosimo, dodajaj ljudi z njihovo vednostjo. Oni (ali ti) jih lahko kadar koli izbrišejo.</p>
      <h2>Izbris računa</h2>
      <p>Na strani Račun gumb „Izbriši moj račun“ takoj in trajno odstrani tvoj račun in vse, kar je v njem shranjeno. Lahko se tudi odjaviš in kopijo na tej napravi obdržiš ali odstraniš. Ime in e-poštni naslov iz obrazca pri testu hranimo ločeno: piši nam, da odstranimo tudi ta dva podatka.</p>
      <h2>Tvoje nastavitve</h2>
      <PrivacyControls />
      <h2>Stik</h2>
      <p>Imaš vprašanja ali zahteve glede svojih podatkov? Piši na <Mail />.</p>
    </article>
  );
}

export function TermsSl() {
  return (
    <article className="prose-soft" lang="sl">
      <PageHero emblem="tarot" img="milkyway" title={<>Pogoji uporabe</>} />
      <p className="text-sm text-dim">Osnutek v0.2: besedilo mora še pregledati pravnik.</p>
      <h2>Kaj je to</h2>
      <p>Ta aplikacija ponuja astrologijo, numerologijo, tarot, tradicionalne sisteme in vprašalnike o osebnosti <b>za razmislek o sebi in za zabavo</b>. To ni psihološki, zdravniški, pravni ali finančni nasvet in ne more napovedati prihodnosti niti tega, ali bo neki odnos uspel. Pomembnih odločitev ne sprejemaj samo na tej podlagi.</p>
      <h2>Starost</h2>
      <p>Za uporabo aplikacije moraš imeti vsaj 16 let.</p>
      <h2>Celotni rezultati testov</h2>
      <p>Test takoj pokaže kratek del svojega rezultata. Celoten rezultat se odpre, ko pustiš ime in e-poštni naslov, enkrat na napravo, in ne stane nič. Prosimo, uporabi svoje ime in naslov, ki je tvoj. Nato ti lahko pošljemo eno e-sporočilo s povezavo nazaj. <Link href="/sl/privacy/">Stran o zasebnosti</Link> pojasni, kaj hranimo in kako doseči izbris. Novice po e-pošti so ločena izbira in noben rezultat ni odvisen od njih.</p>
      <h2>Podatki drugih ljudi</h2>
      <p>Ko dodaš nekoga drugega, vnesi samo podatke, ki bi jih ta oseba brez zadrege delila s tabo, najbolje z njenim dovoljenjem. Aplikacije ne uporabljaj za nadlegovanje drugih, za pritisk nanje ali za odločanje o njih.</p>
      <h2>Dobro počutje</h2>
      <p>Vprašalnik o telesu in energiji se zgleduje po tradiciji in daje samo splošne zamisli za dobro počutje. Če imaš zdravstvene težave, se obrni na zdravnika. Če se v odnosu ne počutiš varno, se obrni na lokalne službe za nujno pomoč ali na telefon za pomoč v stiski.</p>
      <h2>Brezplačna storitev in plačljivi dodatki</h2>
      <p>Osnovna storitev je brezplačna in se zagotavlja „takšna, kot je“. Vsi morebitni prihodnji plačljivi dodatki bodo ceno jasno pokazali pred nakupom, preklicati jih bo mogoče z enim klikom, zanje pa veljajo tvoje zakonske pravice potrošnika v EU.</p>
      <h2>Vsebina</h2>
      <p>Besedila razlag so naša. Postavke o osebnosti iz International Personality Item Pool so javna last. Podatki o mestih © GeoNames (CC BY 4.0). Blagovnih znamk tretjih oseb ne uporabljamo in nismo povezani z nobenim izdajateljem testov.</p>
      <h2>Stik</h2>
      <p>Imaš vprašanja ali zahteve glede svojih podatkov? Piši na <a href="mailto:contact@horoscop.si">contact@horoscop.si</a>.</p>
    </article>
  );
}

export function PromiseSl() {
  return (
    <article className="prose-soft" lang="sl">
      <PageHero emblem="eye" img="helix" title={<>Naša obljuba</>} />
      <p>To področje je znano po preizkusih za 1 dolar, ki se tiho spremenijo v 40 dolarjev na mesec, po labirintih za preklic in po prodaji, ki igra na strah. Mislimo, da to ni prav. Tole ti obljubljamo, preprosto povedano:</p>
      <ul>
        <li><b>Celotni rezultati brez plačila.</b> Vsak test pokaže kratek del rezultata takoj, ko ga končaš. Za preostanek enkrat prosimo za ime in e-poštni naslov, nato pa vsak rezultat na tvoji napravi ostane odprt. Na koncu ni plačilnega zidu, privolitev v naše novice pa nikoli ni cena za rezultat.</li>
        <li><b>Osnova ostane brezplačna.</b> Rojstna karta, profil, testi, združljivost in dnevne smernice nas skoraj nič ne stanejo, zato ostanejo brezplačni.</li>
        <li><b>Objavljene cene.</b> Če dodamo plačljive dodatke (na primer poglobljeno poročilo za tisk), je cena napisana na gumbu, preden klikneš.</li>
        <li><b>Brez preizkusov, ki se spremenijo v naročnino.</b> Nobenega „1 € zdaj, 40 € pozneje“.</li>
        <li><b>Preklic z enim klikom.</b> Vsako članstvo bo mogoče preklicati z enim klikom, z opomnikom pred vsakim podaljšanjem.</li>
        <li><b>Vračilo v denarju, ne v dobropisih.</b></li>
        <li><b>Brez strahu in lažne nujnosti.</b> Brez odštevalnikov časa, brez „nevarnosti v tvoji karti“, brez „jasnovidka tipka“.</li>
        <li><b>Brez črnogledih napovedi.</b> Nikoli ne rečemo, da dve osebi „nista združljivi“. Pokažemo moči, točke rasti in vaje.</li>
        <li><b>Tvoji podatki so tvoji.</b> Tvoji odgovori in rezultati ostanejo v tvojem brskalniku, razen če ustvariš račun. Stran o zasebnosti našteje, kaj zapusti tvojo napravo in kako to izbrisati.</li>
      </ul>
      <p>Če to obljubo kdaj prelomimo, nam povej in bomo popravili.</p>
    </article>
  );
}

export function LearnSl() {
  return (
    <article className="prose-soft" lang="sl">
      <PageHero emblem="chart" img="orion" title={<>Metode in viri</>} />
      <p className="text-sm text-dim">Horoscop je namenjen razmisleku o sebi in zabavi. Ni psihološki, zdravniški ali finančni nasvet.</p>
      <p><b>Naša filozofija:</b> zvezde postavijo prizorišče, psihologija pojasni vzorec, zgodbo pa piše to, kako ravnate drug z drugim. Vse tukaj je ogledalo za razmislek, nikoli prerokba ali sodba.</p>
      <h2>Kaj pravijo dokazi</h2>
      <p>Nadzorovane študije niso našle nobene napovedne moči astrologije ne za osebnost ne za to, kdo se s kom poroči (npr. Carlson, <i>Nature</i> 1985; Voasova analiza ~10 milijonov zakonskih zvez v Združenem kraljestvu, 2007/2008). Tudi numerologija, tarot in podobni sistemi nimajo empirične podpore. Vključujemo jih, ker so bogati, stari jeziki za razmislek, in jih označujemo z ✨ Tradicionalno in simbolno.</p>
      <p>Osebnostne lastnosti modela Velikih pet so dobro raziskane. Pri parih zadovoljstvo napovedujejo čustvena stabilnost, toplina in zanesljivost vsakega partnerja posebej; to, koliko se med seboj ujemata, pomeni zelo malo (Malouff in sod., 2010; Dyrenforth in sod., 2010). Najmočnejši napovedniki kakovosti odnosa so občutki partnerjev do <i>tega</i> odnosa: cenjenje, predanost, zaupanje, pobotanje po sporu, zabava (Joel in sod., 2020, PNAS). Zato smo naredili Preverbo odnosa. Ta branja nosijo oznako 🔬. 🧭 Branja iz poljudne psihologije (temperamenti, slog s štirimi črkami, devet motivacij, načini skrbi, Senca in luč) ponujajo uporaben jezik, dokazov zanje pa je malo.</p>
      <h2>Izračuni</h2>
      <ul>
        <li><b>Planeti:</b> izračunani na tvoji napravi iz natančnih astronomskih podatkov. Preverjamo jih z referenčnimi podatki visoke natančnosti: vsak planet odstopa največ 30 ločnih sekund, celotne rojstne karte pa se s profesionalnimi referenčnimi kartami ujemajo na nekaj ločnih minut natančno. Tropski zodiak, geocentrični navidezni položaji, srednji lunin vozel. Ascendent in Sredina neba iz zvezdnega časa in tvojega kraja rojstva. Hiše po celih znamenjih.</li>
        <li><b>Časovni pasovi:</b> zgodovinski zamiki, vojni čas in poletni čas iz popolnega zgodovinskega zapisa pravil o časovnih pasovih. Dokler je neko območje še uporabljalo krajevni srednji čas, vzamemo zemljepisno dolžino tvojega kraja rojstva. Če je tvoj čas rojstva padel v skok poletnega časa (čas, ki ni obstajal, ali čas, ki se je zgodil dvakrat), ti to povemo. Zamik lahko spremeniš ročno.</li>
        <li><b>Kraji rojstva:</b> mesta z več kot 15.000 prebivalci.</li>
        <li><b>Neznan čas rojstva:</b> vzamemo poldne, izpustimo ascendent in pokažemo obe lunini znamenji, če je Luna tisti dan zamenjala znamenje.</li>
        <li><b>Vedska astrologija:</b> ajanamša Lahiri, kot jo je določil indijski Odbor za reformo koledarja (standardna profesionalna opredelitev, natančna na približno eno ločno sekundo), 27 nakšater in tradicionalni Guna Milan (Ashtakoota) s 36 točkami in s popolnimi klasičnimi tabelami, vključno s tabelo Yoni 14 × 14 in skupinami Vashya, ki Strelca in Kozoroga razdelijo pri 15°. Klasične tabele se berejo v eno smer (nevesta in ženin), zato vzamemo povprečje obeh smeri in ocena velja za vsak par. Doše prikazujemo s tradicionalnimi izničenji, nikoli kot opozorila.</li>
        <li><b>Kitajski horoskop:</b> natančen lunin koledar, izračunan na tvoji napravi. Tvoja žival se zamenja ob <b>luninem novem letu</b> (ljudsko pravilo). Kadar se razlikuje, pokažemo tudi žival po Li Chun (začetek pomladi), ki jo uporablja astrologija štirih stebrov. Gospodar dneva in ravnovesje petih elementov izhajata iz štirih stebrov: stebra leta in meseca se zamenjata v natančnem trenutku sončnega obdobja, stebra dneva in ure pa uporabljata pravi sončni čas v tvojem kraju rojstva, kot v klasični praksi štirih stebrov.</li>
        <li><b>Numerologija:</b> pitagorejske vrednosti črk; življenjska pot mesec, dan in leto skrči vsakega posebej in ohrani mojstrska števila 11, 22 in 33. Diakritična znamenja odstranimo (ł→l, ö→o).</li>
        <li><b>Rojstne tarot karte:</b> mesec + dan + leto, skrčeno na 22 ali manj (metoda, ki jo je popularizirala Mary K. Greer).</li>
        <li><b>Velikih pet:</b> Mini-IPIP z 20 postavkami (Donnellan in sod., 2006) ali daljši IPIP Big-Five Factor Markers s 50 postavkami (Goldberg, 1992), oba iz prosto dostopne zbirke International Personality Item Pool. Ko opraviš dolgo različico, uporabimo njo. Percentili temeljijo na približnih objavljenih povprečjih. Štirje temperamenti izhajajo iz ekstravertnosti × čustvene občutljivosti (Eysenck). Slog s štirimi črkami izhaja iz našega lastnega testa preferenc z 28 vprašanji, ki se točkuje po parih črk z oceno jasnosti; dokler ga ne opraviš, ga ocenimo iz tvojih rezultatov Velikih pet (McCrae in Costa, 1989). Vedno lahko poveš, da ti rezultat ne ustreza, in izbereš tistega, ki ti: shranimo oba in pokažemo, kateri je kateri. To ni uradni test tipa in nismo povezani z nobenim izdajateljem testov tipa.</li>
        <li><b>Lastni vprašalniki:</b> navezanost (razsežnosti tesnobnost in izogibanje), devet motivacij, načini skrbi, Senca in luč, tip telesa in energije (po zgledu ajurvede) ter Avtopilot ali raziskovalec + družbena drža (navdih je nevrokognitivni in vedenjski pristop dr. Jacquesa Fradina, ni uradna ocena).</li>
      </ul>
      <h2>Kako delujejo ocene združljivosti</h2>
      <p>Vsako branje da dve števili: <b>Harmonija</b> (lahkotnost in tok) in <b>Iskra</b> (energija, izziv, rast). Trenje šteje k Iskri, ne proti tebi. Vsako branje smo preizkusili na več deset tisoč naključnih parih, tvojo surovo oceno pretvorimo v percentil med temi pari in jo prikažemo kot 45 + 55 × percentil, zato lestvica sega od 45 do 100, običajen par pa doseže okoli 72. Vsak par lahko nekaj ponudi, zato se lestvica začne pri 45.</p>
      <p>Branja združimo v <b>Resonanco</b> z utežmi, ki so odvisne od vrste odnosa (romantični, prijateljski, družinski, sodelavski) in od zanesljivosti (neznan čas rojstva na primer zmanjša težo astrologije). Stikalo <b>samo raziskave</b> pokaže oceno samo iz branj Velikih pet in navezanosti. Kategorije „nezdružljiva“ ni: Sorodni tok, Naravna zaveznika, Dopolnjujoča se pot, Vez katalizator in Vez globokega učenja. Vsaki točki rasti so priložene vaje.</p>
      <h2>Kako te varujemo</h2>
      <p>To, kar je znano o sencah in nezdravih vzorcih, uporabljamo, da ti pomagamo, da jih <i>opaziš</i>, nikoli zato, da bi drugo osebo označili, in nikoli proti tebi (brez prodaje, ki igra na strah, brez lažne nujnosti). Če se v odnosu ne počutiš varno, se obrni na lokalne službe za nujno pomoč ali na telefon za pomoč žrtvam nasilja v družini.</p>
    </article>
  );
}
