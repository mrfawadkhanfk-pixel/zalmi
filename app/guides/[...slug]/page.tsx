import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllGuideSlugs, getGuideBySlug } from "@/data/guides";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import GuidePageTemplate from "@/components/templates/GuidePageTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug: slug.split("/") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug.join("/"));
  if (!guide) return {};
  return buildMetadata({
    title: guide.title,
    description: guide.description,
    path: routes.guide(guide.slug),
    ogType: "article",
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug.join("/"));
  if (!guide) notFound();
  return <GuidePageTemplate guide={guide} />;
}
