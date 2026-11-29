import type { Nakshatra } from "@/engine/vedic";

export const nakshatras: Record<Nakshatra, { name: string; symbol: string; text: string }> = {
  ashwini: { name: "Ašvini", symbol: "konjska glava", text: "hiter zdravilec, vedno pripravljen začeti in pomagati" },
  bharani: { name: "Bharani", symbol: "maternica", text: "nosilka življenja, intenzivna in odgovorna" },
  krittika: { name: "Krittika", symbol: "rezilo / plamen", text: "ostrina, ki očisti, iskrenost do reza" },
  rohini: { name: "Rohini", symbol: "voz", text: "rodovitnost in šarm, ljubezen do lepote in udobja" },
  mrigashira: { name: "Mrigašira", symbol: "jelenova glava", text: "iskanje, blagost, radovednost" },
  ardra: { name: "Ardra", symbol: "solza", text: "viharna prenova, globina skozi težave" },
  punarvasu: { name: "Punarvasu", symbol: "tulec s puščicami", text: "vrnitev svetlobe, optimizem, dom" },
  pushya: { name: "Pušja", symbol: "kravje vime", text: "hrani, varuje, predana" },
  ashlesha: { name: "Ašleša", symbol: "zvita kača", text: "pronicljiva, hipnotična, varuje tisto, kar ljubi" },
  magha: { name: "Magha", symbol: "prestol", text: "kraljevska, spoštuje prednike in izročilo" },
  "purva-phalguni": { name: "Purva Phalguni", symbol: "sprednji nogi postelje", text: "užitek, počitek, ustvarjalnost in romantika" },
  "uttara-phalguni": { name: "Uttara Phalguni", symbol: "zadnji nogi postelje", text: "zvesto partnerstvo in velikodušna opora" },
  hasta: { name: "Hasta", symbol: "dlan", text: "spretnost, priročne roke, humor" },
  chitra: { name: "Čitra", symbol: "bleščeč dragulj", text: "umetniška, briljantna, gradi lepe stvari" },
  swati: { name: "Svati", symbol: "mlad poganjek v vetru", text: "neodvisna, prožna, diplomatska" },
  vishakha: { name: "Višakha", symbol: "slavolok", text: "odločna, usmerjena v cilj, strastna" },
  anuradha: { name: "Anuradha", symbol: "lotos", text: "predano prijateljstvo, cveti na težkih mestih" },
  jyeshtha: { name: "Džještha", symbol: "uhan / dežnik", text: "zaščitniški starešina, odgovornost, ponos" },
  mula: { name: "Mula", symbol: "zvezane korenine", text: "gre do korena, iskanje resnice" },
  "purva-ashadha": { name: "Purva Ašadha", symbol: "pahljača", text: "nepremagljivo navdušenje, prepričljivost" },
  "uttara-ashadha": { name: "Uttara Ašadha", symbol: "slonov okel", text: "trajna zmaga, načelnost" },
  shravana: { name: "Šravana", symbol: "uho", text: "posluša in se uči, povezuje ljudi" },
  dhanishta: { name: "Dhaništha", symbol: "boben", text: "ritmična, glasbena, velikodušna" },
  shatabhisha: { name: "Šatabhiša", symbol: "prazen krog", text: "zdravilka, neodvisna, skrivnostna" },
  "purva-bhadrapada": { name: "Purva Bhadrapada", symbol: "sprednji del mrtvaškega odra", text: "intenziven idealizem, sila sprememb" },
  "uttara-bhadrapada": { name: "Uttara Bhadrapada", symbol: "zadnji del mrtvaškega odra", text: "globok mir, modrost, samoobvladanje" },
  revati: { name: "Revati", symbol: "riba / boben", text: "blag vodnik, sočutje, srečna pot" },
};

export const kootas: Record<string, { name: string; plain: string }> = {
  varna: { name: "Varna", plain: "ujemanje duhovnega temperamenta in ega" },
  vashya: { name: "Vašja", plain: "naravna privlačnost in vpliv" },
  tara: { name: "Tara", plain: "sreča rojstne zvezde in skupno dobro počutje" },
  yoni: { name: "Joni", plain: "nagonska in telesna bližina" },
  maitri: { name: "Graha Maitri", plain: "prijateljstvo vladarjev luninih znamenj: miselna valovna dolžina" },
  gana: { name: "Gana", plain: "narava: blaga, človeška ali divja" },
  bhakoot: { name: "Bhakut", plain: "čustveno in družinsko sozvočje glede na razdaljo med luninima znamenjema" },
  nadi: { name: "Nadi", plain: "energijska konstitucija: po izročilu ima največjo težo" },
};

export const vedicCautions: Record<string, string> = {
  nadi: "Izročilo zabeleži vzorec „enak Nadi“: simbolno ga beremo kot dve podobni energiji, ki potrebujeta zavestno raznolikost in skrb za zdravje in počitek drug drugega.",
  bhakoot: "Izročilo zabeleži razdaljo med luninima znamenjema, ki v družinskih in denarnih zadevah prosi za dodatno potrpežljivost.",
  manglik: "Izročilo zabeleži poudarjen Mars samo v eni karti (Manglik). Bere se kot razlika v intenzivnosti: usmerita jo v skupno telesno dejavnost in jasne dogovore.",
};
export const vedicCancellations: Record<string, string> = {
  "nadi-different-pada": "Tradicionalna izravnava: ista rojstna zvezda, a druga četrtina (pada).",
  "nadi-same-sign": "Tradicionalna izravnava: isto lunino znamenje ob različnih rojstnih zvezdah.",
  "bhakoot-friendly-lords": "Tradicionalna izravnava: vladarja luninih znamenj sta prijatelja ali ista.",
  "manglik-both": "Tradicionalna izravnava: obe karti sta Manglik, kar se po izročilu uravnoteži.",
};
export const vedicNote: string = "Vedska (siderična) astrologija uporablja zodiak Lahiri, ki je približno 24° za zahodnim, zato je tvoje vedsko lunino znamenje lahko drugačno. Guna Milan je tradicionalni sistem s 36 točkami; po izročilu velja 18+ za sprejemljivo, 25+ za dobro in 32+ za odlično. Zgolj simbolno.";
export const gunaLabel: string = "Guna Milan";
