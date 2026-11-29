"use client";
import { useContent } from "@/lib/content-context";
import { admin as en } from "@/content/en/admin";
import { admin as mk } from "@/content/mk/admin";
import { admin as sr } from "@/content/sr/admin";
import { admin as sl } from "@/content/sl/admin";
export const useAdminText = () => ({ mk, sr, sl } as Record<string, typeof en>)[useContent().locale] ?? en;
