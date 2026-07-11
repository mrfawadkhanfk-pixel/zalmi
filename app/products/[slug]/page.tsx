import { notFound, permanentRedirect } from "next/navigation";
import { getAllProductSlugs, getProductBySlug } from "@/data/products";
import { getProductCanonicalPath } from "@/lib/taxonomy";

// Legacy product URLs → 301 to the canonical Root→Seed→Node path. Redirect only.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export default async function LegacyProductRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  permanentRedirect(getProductCanonicalPath(product));
}
