import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { getEnabledSeeds, getSeedCollection } from "@/lib/taxonomy";
import SeedPageTemplate from "@/components/templates/SeedPageTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return getEnabledSeeds().map(({ seed }) => ({ seed }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ seed: string }>;
}): Promise<Metadata> {
  const { seed } = await params;
  const collection = getSeedCollection(seed);
  if (!collection || !collection.enabled) return {};
  return buildMetadata({
    title: collection.title,
    description: collection.description,
    path: routes.seed(seed),
    noindex: !collection.indexable,
  });
}

export default async function SeedPage({
  params,
}: {
  params: Promise<{ seed: string }>;
}) {
  const { seed } = await params;
  const collection = getSeedCollection(seed);
  if (!collection || !collection.enabled) notFound();
  return <SeedPageTemplate seed={seed} />;
}
