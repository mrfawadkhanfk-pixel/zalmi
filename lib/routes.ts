import { site } from "./site";

// Style families live under the entity root; everything else stays as-is.
const STYLE_COLLECTION_SLUGS = new Set([
  "norozi-chappal",
  "kaptaan-chappal",
  "zalmi-chappal",
  "charsadda-chappal",
  "quetta-chappal",
  "classic-chappal",
  "panjedar-chappal",
]);
const seedOf = (collectionSlug: string) => collectionSlug.replace(/-chappal$/, "");

/** Canonical URL builders — one place, one pattern per intent. */
export const routes = {
  home: () => "/",
  shop: () => "/shop",
  /** Central entity Root (commercial hub). */
  entityRoot: () => "/peshawari-chappal",
  /** Style-family Seed. */
  seed: (seedKey: string) => `/peshawari-chappal/${seedKey}`,
  /** Category-child or product under a Seed (same depth). */
  child: (seedKey: string, childSlug: string) => `/peshawari-chappal/${seedKey}/${childSlug}`,
  collections: () => "/collections",
  /** Style collections resolve to the entity root; merchandising stays under /collections. */
  collection: (slug: string) =>
    STYLE_COLLECTION_SLUGS.has(slug) ? `/peshawari-chappal/${seedOf(slug)}` : `/collections/${slug}`,
  /** A category-child under its Seed (accepts the legacy "-chappal" parent slug). */
  node: (seedSlug: string, nodeSlug: string) => `/peshawari-chappal/${seedOf(seedSlug)}/${nodeSlug}`,
  /** Legacy product path — used only by the redirect route. Internal links use getProductCanonicalPath(). */
  product: (slug: string) => `/products/${slug}`,
  guides: () => "/guides",
  guide: (slug: string) => `/guides/${slug}`,
  compare: () => "/compare",
  comparison: (slug: string) => `/compare/${slug}`,
  contact: () => "/contact",
  priceGuide: () => "/price-guide",
  sizeGuide: () => "/size-guide",
  originalCopy: () => "/original-copy",
  buyingGuide: () => "/buying-guide",
  store: () => "/pages/store",
} as const;

/** Absolute URL for canonicals, sitemap and structured data. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}
