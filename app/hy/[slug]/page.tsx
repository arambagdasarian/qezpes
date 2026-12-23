import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { infoDoc } from "@/lib/info";
import { INFO_PAGES, type InfoSlug } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return INFO_PAGES.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!INFO_PAGES.includes(slug as InfoSlug)) return {};
  const doc = infoDoc("hy", slug as InfoSlug);
  return {
    title: `${doc.title} · QezPes`,
    description: doc.intro,
    alternates: { languages: { en: `/${slug}`, hy: `/hy/${slug}` } },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!INFO_PAGES.includes(slug as InfoSlug)) notFound();
  return <InfoPage lang="hy" slug={slug as InfoSlug} />;
}
