import type { PairSet } from ".";
import { pairSl1 } from "./sl-1";
import { pairSl2 } from "./sl-2";
import { pairSl3 } from "./sl-3";
import { pairSl4 } from "./sl-4";
import { pairSl5 } from "./sl-5";
import { pairSl6 } from "./sl-6";
import { pairSl7 } from "./sl-7";
import { pairSl8 } from "./sl-8";
import { pairSl9 } from "./sl-9";
import { pairSl10 } from "./sl-10";
import { pairSl11 } from "./sl-11";
import { pairSl12 } from "./sl-12";
import { pairSl13 } from "./sl-13";

/** All 78 Slovenian life path pair pages. The text lives in the part files because of its size. */
export const pairSl: PairSet = {
  ...pairSl1, ...pairSl2, ...pairSl3, ...pairSl4, ...pairSl5, ...pairSl6, ...pairSl7,
  ...pairSl8, ...pairSl9, ...pairSl10, ...pairSl11, ...pairSl12, ...pairSl13,
};

/** Hub copy for /numerology/compatibility/. */
export const pairHubSl = {
  title: "Združljivost po življenjski poti: vsak par števil",
  crumb: "Združljivost",
  sub: "Kako se dve življenjski poti ujemata v ljubezni, prijateljstvu in pri delu. Izberi svoj par med 78 kombinacijami števil.",
  intro: [
    "Vsak par življenjskih poti ima svoj ritem. Izberi par, ki ustreza tebi in osebi, na katero misliš, ali pa v kalkulatorju izračunaj obe števili iz datumov rojstva.",
    "Tu najdeš tudi to, kar ljudje navadno iščejo kot numerološko združljivost ali ujemanje števil v ljubezni. Števila niso razsodba, ampak ogledalo za pogovor v dvoje.",
  ],
};
