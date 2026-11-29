import type { MoonPhase } from "@/engine/daily";

export const moonPhases: Record<MoonPhase, { name: string; icon: string; text: string }> = {
  new: { name: "Mlaj", icon: "🌑", text: "Prazna stran. Postavi si en tih namen." },
  "waxing-crescent": { name: "Naraščajoči srp", icon: "🌒", text: "Majhni prvi koraki. Hrani tisto, kar se je začelo." },
  "first-quarter": { name: "Prvi krajec", icon: "🌓", text: "Trenutek odločitve: prebij se skozi malo odpora." },
  "waxing-gibbous": { name: "Naraščajoča Luna", icon: "🌔", text: "Izpili in prilagodi. Skoraj je končano." },
  full: { name: "Polna Luna", icon: "🌕", text: "Stvari pridejo na plano. Čustva so močna: ravnaj nežno." },
  "waning-gibbous": { name: "Pojemajoča Luna", icon: "🌖", text: "Deli naučeno. Hvaležnost raste." },
  "last-quarter": { name: "Zadnji krajec", icon: "🌗", text: "Spusti tisto, kar ti ne ustreza več." },
  "waning-crescent": { name: "Pojemajoči srp", icon: "🌘", text: "Počij in razmisli pred naslednjim ciklom." },
};

/** Bare verbs that take the accusative, so a template can follow them with bAcc(planet): "izziva Venero", "spremlja Mars". */
export const transitTone: Record<string, string> = {
  conjunction: "srečuje", sextile: "nežno podpira", square: "izziva", trine: "spremlja", opposition: "zrcali",
};
export const transitMood: Record<string, string> = {
  sun: "pozornost in vitalnost", moon: "tvoje današnje razpoloženje", mercury: "pogovori in razmišljanje", venus: "ljubezen, užitek in lepota",
  mars: "zagon in nestrpnost", jupiter: "rast in velikodušnost", saturn: "odgovornost in meje", uranus: "presenečenja in svoboda",
  neptune: "sanje in občutljivost", pluto: "globoke spremembe in intenzivnost",
};
export const transitAdvice: Record<string, string> = {
  conjunction: "To energijo usmeri namerno: danes je močna.",
  sextile: "Majhen trud prinese lahko zmago.",
  square: "Trenje je znak za rast: ustavi se, preden se odzoveš.",
  trine: "Stvari tečejo; izkoristi to za nekaj, kar odlašaš.",
  opposition: "Išči ravnovesje: druga oseba ti je lahko zrcalo.",
};

export const personalDay: Record<number, string> = {
  1: "Dan za začetek: reci ja novemu startu.", 2: "Dan za sodelovanje in nežno poslušanje.", 3: "Dan za izražanje in igro.",
  4: "Dan za gradnjo: vztrajno delo se obrestuje.", 5: "Dan za spremembo: poskusi nekaj drugačnega.", 6: "Dan za skrb: dom in dragi ljudje.",
  7: "Dan za razmislek: vzemi si tih čas.", 8: "Dan za ambicijo: naredi drzno, praktično potezo.", 9: "Dan za zaključevanje in spuščanje.",
};

export const prompts: string[] = [
  "Kateri odnos mi je ta teden dal energijo in zakaj?",
  "Kaj zdaj potrebujem, pa za to še ne prosim?",
  "Kdaj me je nekdo nazadnje res razumel? Kaj je to omogočilo?",
  "Kakšno zgodbo si pripovedujem o nekom, ki mi je blizu? Je to vsa zgodba?",
  "Kaj bi mi danes rekel moj najbolj prijazen prijatelj?",
  "Česa se oklepam, pa lahko to nežno odložim?",
  "Ob kom se najbolj počutim to, kar sem?",
  "Katero majhno obljubo sebi lahko danes izpolnim?",
  "Kje v telesu čutim stres in kaj ta stres prosi?",
  "Kaj me je nedavni spor naučil o tem, kar cenim?",
  "Katera moja senca se je pred kratkim pokazala in kakšen dar je skrivala?",
  "Kako bi danes zame izgledalo „dovolj“?",
  "Komu lahko ta teden na glas povem, da ga cenim?",
  "Kaj me ta trenutek zanima?",
  "Katera meja bi zavarovala moj mir?",
  "Kdaj preklopim na avtopilota in kaj bi namesto tega naredil moj raziskovalni um?",
  "Kaj me je nedavno nasmejalo? Kako lahko pride v moje dni več tega?",
  "Kateri odnos me zdravi in kako ga lahko negujem?",
  "Česa si bojim želeti?",
  "Kakšen bi bil moj današnji dan s popolnim zaupanjem vase?",
  "Kateri vzorec v odnosih vedno znova ponavljam? Čemu mi služi?",
  "Kaj mi dom pomeni zdaj?",
  "Čigavo mnenje o meni šteje preveč in čigavo premalo?",
  "Česa me je naučil nekdo, ki je zelo drugačen od mene?",
  "Kateri del moje rojstne karte (ali profila) se mi danes zdi najbolj resničen?",
  "Kaj je ena stvar, ki jo lahko odpustim, sebi ali komu drugemu?",
  "Kaj bi jutrišnji dan naredilo lažjega?",
  "Kje dajem več, kot prejemam, ali obratno?",
  "Kaj se želi igrati moj notranji otrok?",
  "Za kaj se danes lahko zahvalim svojemu telesu?",
];
