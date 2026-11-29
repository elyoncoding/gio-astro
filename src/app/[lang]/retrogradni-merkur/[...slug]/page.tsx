import { notFound } from "next/navigation";
import { servesFolder } from "@/lib/i18n-routes";
import { SectionPage, sectionMeta, sectionParams } from "@/components/sections/SectionRoute";

export const dynamicParams = false;
export async function generateStaticParams({ params }: { params: { lang: string } }) { return sectionParams("mercury-retrograde", params.lang, "sr"); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string[] }> }) { const { lang, slug } = await params; return servesFolder(lang, "mercury-retrograde", "sr") ? sectionMeta("mercury-retrograde", lang, slug) : {}; }
export default async function Page({ params }: { params: Promise<{ lang: string; slug: string[] }> }) {
  const { lang, slug } = await params; if (!servesFolder(lang, "mercury-retrograde", "sr")) notFound();
  return <SectionPage section="mercury-retrograde" lang={lang} slug={slug} />;
}
