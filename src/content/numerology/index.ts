import { numerology as en, type NumContent } from "./en";
import { numerology as mk } from "./mk";
import { numerology as de } from "./de";
import { numerology as sr } from "./sr";
import { numerology as sl } from "./sl";
const ALL: Record<string, NumContent> = { en, mk, de, sr, sl };
export const numContent = (lang: string): NumContent => ALL[lang] ?? en;
export type { NumContent };
