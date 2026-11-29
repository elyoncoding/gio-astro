"use client";
import { ContentProvider } from "@/lib/content-context";
import { registerShell } from "@/lib/content-lazy";
import { site } from "@/content/sl/site";
import * as ui from "@/content/sl/ui";
import * as quizzes from "@/content/sl/quizzes";
import { you, partners } from "@/content/sl/you";
import { how } from "@/content/sl/systems/how";
import { enShell, merge, PARTIAL_KEYS } from "./base";

const shell = merge(enShell, { site, ui, quizzes, you, partners, systems: { how: { link: how.link } } });
registerShell("sl", shell, PARTIAL_KEYS, () => import("./mid-sl").then((m) => m.default));
export const SlContent = ({ children }: { children: React.ReactNode }) => <ContentProvider locale="sl">{children}</ContentProvider>;
