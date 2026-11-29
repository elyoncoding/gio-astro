import * as astro from "@/content/sl/astro";
import * as nums from "@/content/sl/numbers";
import * as daily from "@/content/sl/daily";
import * as compat from "@/content/sl/compat";
import { landing } from "@/content/sl/landing";
import { sky } from "@/content/sl/sky";
import { merge } from "./base";
import { enMid } from "./mid";

export default merge(enMid, { landing, sky, daily, astro, nums, compat });
