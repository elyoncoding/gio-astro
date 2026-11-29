import { notFound } from "next/navigation";
import { servesFolder } from "@/lib/i18n-routes";
import { SectionPage, sectionMeta, sectionParams } from "@/components/sections/SectionRoute";

export const dynamicParams = false;
export async function generateStaticParams({ params }: { params: { lang: string } }) { return sectionParams("monthly-horoscope", params.lang, "sr"); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string[] }> }) { const { lang, slug } = await params; return servesFolder(lang, "monthly-horoscope", "sr") ? sectionMeta("monthly-horoscope", lang, slug) : {}; }
export default async function Page({ params }: { params: Promise<{ lang: string; slug: string[] }> }) {
  const { lang, slug } = await params; if (!servesFolder(lang, "monthly-horoscope", "sr")) notFound();
  return <SectionPage section="monthly-horoscope" lang={lang} slug={slug} />;
}
