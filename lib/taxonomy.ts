import type { Product } from "@/types/product";
import type { Collection, CollectionNode } from "@/types/collection";
import type { Crumb } from "@/types/content";
import { getAllProducts, getProductBySlug } from "@/data/products";
import {
  getCollectionBySlug,
  getChildNodes,
  getEnabledNodes,
  getNodeBySlug,
  getProductsForNode,
} from "@/data/collections";

/**
 * Root → Seed → Node URL architecture.
 *
 * Root:  /peshawari-chappal
 * Seed:  /peshawari-chappal/{seed}                 (short slug, e.g. "norozi")
 * Child: /peshawari-chappal/{seed}/{child}         (product OR category-child, same depth)
 *
 * Seeds reuse the existing style collections (slug "norozi-chappal" ⇄ seed "norozi").
 * Category-children reuse the existing Node data. Products get an explicit short
 * child slug (parent context removed) — never parsed from the product name.
 */

export const ENTITY_ROOT = "/peshawari-chappal";

export const SEED_KEYS = [
  "norozi",
  "kaptaan",
  "zalmi",
  "charsadda",
  "quetta",
  "classic",
  "panjedar",
] as const;
export type SeedKey = (typeof SEED_KEYS)[number];

export function seedToCollectionSlug(seed: string): string {
  return `${seed}-chappal`;
}
export function collectionSlugToSeed(slug: string): string {
  return slug.replace(/-chappal$/, "");
}

/**
 * Explicit short child slug per product — context supplied by the parent Seed is
 * removed. Authored, never inferred from the product name (products with mixed
 * style terms still map to exactly one Seed via primaryCollectionSlug).
 */
const PRODUCT_CHILD_SLUG: Record<string, string> = {
  "black-norozi-leather-sole": "black-leather-sole",
  "dark-brown-norozi-calf": "dark-brown-calf",
  "black-norozi-patent": "black-patent",
  "black-kaptaan-double-sole": "black-double-sole",
  "brown-kaptaan-dotted": "brown-dotted",
  "tan-kaptaan-suede": "tan-suede",
  "oxblood-kaptaan-formal": "oxblood-formal",
  "black-imran-khan": "black-imran-khan",
  "brown-imran-khan": "brown-imran-khan",
  "black-zalmi-modern": "black-modern",
  "olive-zalmi-lightweight": "olive-lightweight",
  "mustard-charsadda-gol-t": "mustard-gol-t",
  "brown-charsadda-double-sole": "brown-double-sole",
  "black-charsadda-gol-t": "black-gol-t",
  "camel-quetta-norozi": "camel-norozi",
  "grey-quetta-suede": "grey-suede",
  "black-classic-vibram": "black-vibram",
  "brown-classic-kheri": "brown-kheri",
  "beige-classic-suede": "beige-suede",
  "honey-panjedar-woven": "honey-woven",
  "brown-panjedar-classic": "brown-classic",
  "black-panjedar-double-sole": "black-double-sole",
};

/** The one stable Seed for a product (from data, never the name). */
export function productPrimarySeed(product: Product): string {
  const collectionSlug = product.primaryCollectionSlug ?? product.collectionSlugs[0];
  return collectionSlugToSeed(collectionSlug);
}

export function productChildSlug(product: Product): string {
  const child = PRODUCT_CHILD_SLUG[product.slug];
  if (!child) throw new Error(`taxonomy: missing child slug for product "${product.slug}"`);
  return child;
}

/** Canonical 3-level product path: /peshawari-chappal/{seed}/{childSlug}. */
export function getProductCanonicalPath(product: Product): string {
  return `${ENTITY_ROOT}/${productPrimarySeed(product)}/${productChildSlug(product)}`;
}

// --- Seed helpers (short slug ⇄ existing style collection) ------------------

export function getSeedCollection(seed: string): Collection | undefined {
  const collection = getCollectionBySlug(seedToCollectionSlug(seed));
  return collection && collection.type === "style" ? collection : undefined;
}

export function isSeedLive(seed: string): boolean {
  const c = getSeedCollection(seed);
  return Boolean(c && c.enabled);
}

export function getEnabledSeeds(): { seed: string; collection: Collection }[] {
  const out: { seed: string; collection: Collection }[] = [];
  for (const seed of SEED_KEYS) {
    const collection = getSeedCollection(seed);
    if (collection && collection.enabled) out.push({ seed, collection });
  }
  return out;
}

// --- Child resolution (product OR category-child) --------------------------

export function getCategoryChild(seed: string, childSlug: string): CollectionNode | undefined {
  return getNodeBySlug(seedToCollectionSlug(seed), childSlug);
}

export function getChildrenForSeed(seed: string): CollectionNode[] {
  return getChildNodes(seedToCollectionSlug(seed));
}

/** Find the product addressed by /peshawari-chappal/{seed}/{childSlug}. */
export function getProductBySeedChild(seed: string, childSlug: string): Product | undefined {
  return getAllProducts().find(
    (p) => productPrimarySeed(p) === seed && PRODUCT_CHILD_SLUG[p.slug] === childSlug,
  );
}

export function getProductsForSeed(seed: string): Product[] {
  return getAllProducts().filter((p) => productPrimarySeed(p) === seed);
}

// --- Breadcrumbs (match the canonical hierarchy exactly) --------------------

const ROOT_CRUMB: Crumb = { label: "Home", href: "/" };
const ENTITY_CRUMB: Crumb = { label: "Peshawari Chappal", href: ENTITY_ROOT };

export function seedBreadcrumbs(seed: string): Crumb[] {
  const c = getSeedCollection(seed);
  return [ROOT_CRUMB, ENTITY_CRUMB, { label: c?.name ?? seed, href: `${ENTITY_ROOT}/${seed}` }];
}

export function categoryChildBreadcrumbs(node: CollectionNode): Crumb[] {
  const seed = collectionSlugToSeed(node.parentSlug);
  return [...seedBreadcrumbs(seed), { label: node.name, href: `${ENTITY_ROOT}/${seed}/${node.slug}` }];
}

/** Product breadcrumbs stay 3-level canonical, even inside a category-child. */
export function productBreadcrumbs(product: Product): Crumb[] {
  const seed = productPrimarySeed(product);
  return [...seedBreadcrumbs(seed), { label: product.name, href: getProductCanonicalPath(product) }];
}

// --- Sitemap paths ---------------------------------------------------------

export function getIndexableSeedPaths(): string[] {
  return getEnabledSeeds()
    .filter(({ collection }) => collection.indexable)
    .map(({ seed }) => `${ENTITY_ROOT}/${seed}`);
}

export function getIndexableChildPaths(): string[] {
  return getEnabledNodes()
    .filter((n) => n.indexable)
    .map((n) => `${ENTITY_ROOT}/${collectionSlugToSeed(n.parentSlug)}/${n.slug}`);
}

export function getIndexableProductPaths(): string[] {
  return getAllProducts().map((p) => getProductCanonicalPath(p));
}

// --- Dev-time validation (fails the build on any collision) ----------------

export function validateTaxonomy(): void {
  const products = getAllProducts();

  // 1. Every product has a child slug.
  for (const p of products) {
    if (!PRODUCT_CHILD_SLUG[p.slug]) {
      throw new Error(`taxonomy: product "${p.slug}" has no child slug`);
    }
  }

  // 2. No duplicate (seed, childSlug) among products.
  const seen = new Map<string, string>();
  for (const p of products) {
    const key = `${productPrimarySeed(p)}/${PRODUCT_CHILD_SLUG[p.slug]}`;
    if (seen.has(key)) {
      throw new Error(`taxonomy: product child-slug collision at /peshawari-chappal/${key} (${seen.get(key)} vs ${p.slug})`);
    }
    seen.set(key, p.slug);
  }

  // 3. No product child slug collides with an enabled category-child in the same seed.
  for (const node of getEnabledNodes()) {
    const seed = collectionSlugToSeed(node.parentSlug);
    const key = `${seed}/${node.slug}`;
    if (seen.has(key)) {
      throw new Error(`taxonomy: category-child "${node.slug}" collides with product "${seen.get(key)}" at /peshawari-chappal/${key}`);
    }
  }

  // 4. Enabled category-children must have products (no thin pages).
  for (const node of getEnabledNodes()) {
    if (getProductsForNode(node).length === 0) {
      throw new Error(`taxonomy: enabled category-child "${node.slug}" has no products`);
    }
  }
}

// Fail fast at import time (build) if the taxonomy is inconsistent.
validateTaxonomy();

// Re-exported for convenience.
export { getProductBySlug };
