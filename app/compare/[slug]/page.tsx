import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllComparisonSlugs, getComparisonBySlug } from "@/data/comparisons";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import ComparisonPageTemplate from "@/components/templates/ComparisonPageTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllComparisonSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) return {};
  return buildMetadata({
    title: comparison.title,
    description: comparison.description,
    path: routes.comparison(comparison.slug),
    ogType: "article",
  });
}

export default async function ComparisonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) notFound();
  return <ComparisonPageTemplate comparison={comparison} />;
}
