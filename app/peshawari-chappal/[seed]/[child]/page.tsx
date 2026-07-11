import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import {
  getCategoryChild,
  getChildrenForSeed,
  getEnabledSeeds,
  getProductBySeedChild,
  getProductCanonicalPath,
  getProductsForSeed,
  getSeedCollection,
  productChildSlug,
} from "@/lib/taxonomy";
import NodePageTemplate from "@/components/templates/NodePageTemplate";
import ProductPageTemplate from "@/components/templates/ProductPageTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { seed: string; child: string }[] = [];
  for (const { seed } of getEnabledSeeds()) {
    // Enabled category-children.
    for (const child of getChildrenForSeed(seed)) {
      params.push({ seed, child: child.slug });
    }
    // Products (canonical 3-level leaf).
    for (const product of getProductsForSeed(seed)) {
      params.push({ seed, child: productChildSlug(product) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ seed: string; child: string }>;
}): Promise<Metadata> {
  const { seed, child } = await params;

  const category = getCategoryChild(seed, child);
  if (category && category.enabled) {
    return buildMetadata({
      title: category.seo.title,
      description: category.seo.description,
      path: routes.child(seed, child),
      noindex: !category.indexable,
    });
  }

  const product = getProductBySeedChild(seed, child);
  if (product) {
    return buildMetadata({
      title: `${product.name} | ${product.style} Peshawari Chappal`,
      description: product.shortDescription,
      path: getProductCanonicalPath(product),
    });
  }

  return {};
}

export default async function ChildPage({
  params,
}: {
  params: Promise<{ seed: string; child: string }>;
}) {
  const { seed, child } = await params;

  // Validate the Seed first.
  const seedCollection = getSeedCollection(seed);
  if (!seedCollection || !seedCollection.enabled) notFound();

  // 1) Enabled category-child → category template.
  const category = getCategoryChild(seed, child);
  if (category && category.enabled) {
    return <NodePageTemplate node={category} />;
  }

  // 2) Product assigned to this Seed → product template.
  const product = getProductBySeedChild(seed, child);
  if (product) {
    return <ProductPageTemplate product={product} />;
  }

  // 3) Neither → 404.
  notFound();
}
