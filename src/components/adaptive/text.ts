"use client";
import { useContent } from "@/lib/content-context";
import { adaptive as en } from "@/content/en/adaptive";
import { adaptive as mk } from "@/content/mk/adaptive";
import { adaptive as de } from "@/content/de/adaptive";
import { adaptive as sr } from "@/content/sr/adaptive";
import { adaptive as sl } from "@/content/sl/adaptive";
export const adaptiveFor = (locale: string) => (locale === "mk" ? mk : locale === "de" ? de : locale === "sr" ? sr : locale === "sl" ? sl : en);
export const useAdaptive = () => adaptiveFor(useContent().locale);
