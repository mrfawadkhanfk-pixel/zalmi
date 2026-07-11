import type { FaqItem } from "./content";

export type CollectionType = "style" | "subcategory" | "merchandising";

export interface Collection {
  slug: string;
  name: string;
  /** style = Seed, merchandising = curated Seed (best-sellers/new/sale). */
  type: CollectionType;
  title: string;
  description: string;
  intro: string;
  image: {
    src: string;
    alt: string;
  };
  /** Explicit product membership. Empty for derived collections (see `dynamic`). */
  productSlugs: string[];
  relatedCollectionSlugs: string[];
  faq: FaqItem[];
  /** Bullet points describing the style's characteristics. */
  characteristics: string[];
  /** Short paragraph on typical materials and sole options. */
  materials: string;
  /** Enabled + indexable Node slugs under this Seed (for display + linking). */
  childSlugs?: string[];
  /** Whether the collection is live and should render / be linked. */
  enabled: boolean;
  /** Whether the collection may be indexed and included in the sitemap. */
  indexable: boolean;
  /** Derived membership rule for best-sellers / new-arrivals / sale. */
  dynamic?: "best-sellers" | "new-arrivals" | "sale";
}

/**
 * A Node — a subcategory under a Seed, e.g. "imran-khan" under "kaptaan-chappal".
 * Nodes are conditional: only rendered/indexed when `enabled` (see helpers).
 */
export interface CollectionNode {
  slug: string;
  name: string;
  type: "subcategory";
  /** The Seed this Node belongs to, e.g. "kaptaan-chappal". */
  parentSlug: string;
  description: string;
  intro: string;
  productSlugs: string[];
  relatedNodeSlugs?: string[];
  /** Must be true for the Node route to render; otherwise notFound(). */
  enabled: boolean;
  /** Must be true to be indexed and included in the sitemap. */
  indexable: boolean;
  seo: {
    title: string;
    description: string;
  };
  faq?: FaqItem[];
}
