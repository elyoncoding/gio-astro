import type { LensId, Band, Archetype, Theme, RelType, Evidence } from "@/engine/compat";
import { plural } from "../horoscope/sl-cases";

export const lenses: Record<LensId, { name: string; short: string }> = {
  western: { name: "Zahodna astrologija", short: "Kako se povezujejo vajini planeti" },
  vedic: { name: "Vedsko ujemanje", short: "Indijska primerjava po luninih zvezdah" },
  chinese: { name: "Kitajski horoskop", short: "Vajini živali in elementi" },
  numerology: { name: "Numerologija", short: "Kaj povedo vajina števila" },
  tarot: { name: "Rojstni tarot", short: "Vajini karti in karta vajine vezi" },
  yinyang: { name: "Jin in jang", short: "Kako se vajini energiji uravnotežita" },
  bigfive: { name: "Big Five", short: "Najbolje preverjen model osebnosti" },
  attachment: { name: "Navezanost", short: "Bližina in prostor skupaj" },
  care: { name: "Načini skrbi", short: "Kako dajeta in sprejemata skrb" },
  temperament: { name: "Temperament", short: "Štirje klasični temperamenti" },
  nine: { name: "Devet motivacij", short: "Kaj vaju žene globoko v sebi" },
  fourletter: { name: "Štiri črke", short: "Vajin slog v štirih črkah" },
  shadow: { name: "Senca in luč", short: "Vajine šibke točke in vrline" },
  dosha: { name: "Telesni tip", short: "Ajurveda za vajino energijo" },
  play: { name: "Zrcalo igre", short: "Kako se v resnici igrata skupaj" },
};

export const evidence: Record<Evidence, { label: string; icon: string; text: string }> = {
  research: { label: "Podprto z raziskavami", icon: "🔬", text: "Preverjeni vprašalniki in raziskave" },
  popular: { label: "Poljudna psihologija", icon: "🧭", text: "Koristno za razmislek, malo dokazov" },
  traditional: { label: "Tradicionalno in simbolno", icon: "✨", text: "Stari sistemi, za navdih" },
};

export const relTypes: Record<RelType, { name: string; them: string }> = {
  romantic: { name: "Romantični partner", them: "partner" },
  friend: { name: "Prijatelj", them: "prijatelj" },
  family: { name: "Družina", them: "družinski član" },
  colleague: { name: "Sodelavec", them: "sodelavec" },
};

export const bands: Record<Band, { name: string; text: string }> = {
  "kindred-flow": { name: "Sorodni tok", text: "Redka lahkotnost v mnogih branjih. Vajina naloga: ne jemljita tega kot samoumevnega. Še naprej izbirajta drug drugega." },
  "natural-allies": { name: "Naravna zaveznika", text: "Trdna osnova z jasnimi točkami rasti, na katerih se da delati. Drug drugemu olajšata življenje." },
  "complementary-path": { name: "Dopolnjujoča se pot", text: "Vajine razlike se dopolnjujejo. Pogosto bosta videla tisto, kar drugemu uide." },
  "catalyst-bond": { name: "Vez katalizator", text: "Vez z veliko rasti. Zahteva zavestne veščine, nagradi pa vaju s hitrim napredkom." },
  "deep-teacher": { name: "Vez globokega učenja", text: "Tu se lahko drug od drugega naučita največ. Najpomembnejša sta orodja in prijaznost, zato začnita z vajami spodaj." },
};

export const archetypes: Record<Archetype, { name: string; icon: string; text: string }> = {
  harbor: { name: "Pristan", icon: "⚓", text: "Lahko in mirno: varen kraj, kamor se vračaš. Dodaj malo pustolovščine, da ostane živo." },
  wildfire: { name: "Divji plamen", icon: "🔥", text: "Lahko in nabito: naraven tok z močno iskro. Zaščitita ga z dobrimi navadami." },
  forge: { name: "Kovačnica", icon: "⚒️", text: "Zahtevno in nabito. S trenjem drug drugega oblikujeta v nekaj močnejšega." },
  garden: { name: "Vrt", icon: "🌱", text: "Počasen začetek, vsako leto pa globlje. Tisto, kar negujeta skupaj, še naprej cveti." },
};

export const themes: Record<Theme, { name: string; plus: string; minus: string; practices: [string, string] }> = {
  communication: { name: "Sporazumevanje", plus: "Razumeta, kako drugi razmišlja in govori.", minus: "Razmišljata in govorita v različnih „jezikih“.", practices: ["Preden odgovorita, ponovita: „Če te prav razumem, praviš, da …“", "Uvedita tedenski 20-minutni pogovor z enim samim pravilom: nič popravljanja, samo poslušanje."] },
  emotional: { name: "Čustvena globina", plus: "Čutita občutke drug drugega in znata iti v globino.", minus: "Občutke morda predelujeta z različno hitrostjo.", practices: ["Vsak dan „vrtnica in trn“: delita en lep in en težak trenutek.", "Občutke poimenujta s pomočjo seznama besed: natančne besede pomirijo živčni sistem."] },
  passion: { name: "Strast in privlačnost", plus: "Med vama sta prava kemija in energija.", minus: "Želja in nagon morda tečeta v različnem ritmu.", practices: ["Skupaj načrtujta nekaj novega: novost znova prižge privlačnost.", "Odkrito se pogovorita o tem, ob čem se vsak od vaju počuti zaželenega."] },
  stability: { name: "Stabilnost", plus: "Skupaj gradita varnost in zanesljivost.", minus: "Različne potrebe po strukturi in varnosti.", practices: ["Ustvarita en skupen obred (nedeljski zajtrk, petkov sprehod).", "Dajta majhno obljubo in jo izpolnita: zaupanje se gradi z majhnimi vložki."] },
  freedom: { name: "Svoboda in prostor", plus: "Drug drugemu pustita prostor za dihanje.", minus: "Različne potrebe po prostoru in skupnem času.", practices: ["Odkrito se dogovorita o času zase, da se prostor ne bere kot zavrnitev.", "Uporabljajta čas vrnitve: „Potrebujem eno uro, vrnem se ob osmih.“"] },
  growth: { name: "Rast in pustolovščina", plus: "Drug drugemu širita svet.", minus: "Eden morda želi spremembo, drugi počitek.", practices: ["Izberita eno stvar, ki se je bosta ta mesec skupaj učila ali jo raziskovala.", "Vprašajta drug drugega: „Kako lahko podprem tvoje sanje?“"] },
  nurturing: { name: "Nega", plus: "Naravno skrbita drug za drugega.", minus: "Vajini načini skrbi morda ne pridejo do cilja, zato jih prevedita.", practices: ["Vprašajta: „Kaj bi ti ta teden dalo občutek, da nekdo skrbi zate?“", "Naredita eno dejanje skrbi na način drugega, ne na svojega."] },
  power: { name: "Moč in vodenje", plus: "Dobro vodita skupaj in spoštujeta moč drug drugega.", minus: "Dve močni volji se lahko puljita za volan.", practices: ["Razdelita si področja: kdo vodi kaj.", "Pri malenkostih se pri odločanju izmenjujta."] },
  play: { name: "Igra in veselje", plus: "Drug v drugem prebudita vedro plat.", minus: "Energijo si polnita in se zabavata na različne načine.", practices: ["Naredita „seznam zabave“ s po tremi zamislimi in vsak teden preizkusita eno.", "Smejta se namerno: vsak dan delita eno smešno stvar."] },
  values: { name: "Skupne vrednote", plus: "Vajine globlje vrednote kažejo v isto smer.", minus: "Nekatere prednostne naloge se razlikujejo. Spoštovanje je tisto, kar omogoča, da gre.", practices: ["Vsak naj zapiše svoje 3 glavne vrednote, potem pa jih nežno primerjajta.", "Pogovorita se o eni sanji za naslednjih pet let."] },
  conflict: { name: "Reševanje sporov", plus: "Lahko se ne strinjata in se kljub temu počutita varno.", minus: "Pod stresom se odzivata različno.", practices: ["Ko se segreje, si vzemita premor z obljubljenim časom vrnitve.", "Težke pogovore začnita mehko: „Počutim se … zaradi … in potrebujem …“"] },
  pace: { name: "Ritem in tempo", plus: "Skozi življenje se premikata v usklajenem tempu.", minus: "Eden od vaju je hitrejši, drugi počasnejši.", practices: ["Dogovorita se za roke pri odločitvah, da se nihče ne počuti ne priganjanega ne zavrtega.", "Opazita, kaj prinaša vsak tempo, in se drug drugemu zahvalita zanj."] },
};

export const pairCopy = {
  disclaimer: "Zrcalo za razmislek, ne razsodba o vajinem odnosu. Zvezde postavijo prizorišče, psihologija pojasni vzorec, zgodbo pa napiše to, kako ravnata drug z drugim.",
  scaleNote: "Ocene segajo od 45 do 100: vsak par ima kaj ponuditi, zato se naša lestvica začne pri 45. Ocena 72 je tipičen par. Vsaka ocena je primerjana s tisoči naključnih parov.",
  harmony: "Harmonija: kako lahkotno in naravno je to",
  spark: "Iskra: koliko je energije, izziva in rasti",
  resonance: "Ujemanje",
  evidenceOnly: "Samo raziskave",
  evidenceOnlyText: "Temelji samo na testih Big Five in navezanosti, za katerima stojijo resnične raziskave odnosov.",
  evidenceOnlyMissing: "Da vidita to oceno, morata obe osebi opraviti test Big Five in test navezanosti.",
  superpowers: "Vajine supermoči",
  growthEdges: "Vajine točke rasti",
  convergence: (n: number, names: string) => `${n} ${plural(n, "različno branje kaže", "različni branji kažeta", "različna branja kažejo", "različnih branj kaže")} sem: ${names}.`,
  missing: "Odpri več branj",
  missingText: "Za ta branja potrebujemo rezultate testov obeh oseb. Povabi drugo osebo, naj opravi teste (ali vnesi njeno kodo rezultata).",
};
