// Shared content types used across guides, comparisons and support pages.

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Crumb {
  label: string;
  href: string;
}

export interface CollectionLink {
  slug: string;
  label: string;
}

export interface GuideSection {
  id?: string;
  heading: string;
  body: string[];
  subsections?: { heading: string; body: string[] }[];
}

export type GuideCategory =
  | "types"
  | "style"
  | "heritage"
  | "care"
  | "fit"
  | "occasions";

export interface Guide {
  /** Path segment(s) after `/guides/`, e.g. "types" or "style/jeans". */
  slug: string;
  /** Parent guide slug for breadcrumbs, e.g. "style" for "style/jeans". */
  parent?: string;
  category: GuideCategory;
  name: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  faq?: FaqItem[];
  relatedGuideSlugs?: string[];
  /** Commercial links — at least two per guide (linking rule). */
  collectionLinks: CollectionLink[];
  cta?: { heading: string; body: string; href: string; label: string };
  /** Hidden hub pages are section landing pages that list their children. */
  isHub?: boolean;
}

export interface ComparisonRow {
  feature: string;
  a: string;
  b: string;
}

export interface Comparison {
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  optionA: { label: string; collectionSlug: string };
  optionB: { label: string; collectionSlug: string };
  rows: ComparisonRow[];
  bestFor: { a: string; b: string };
  comfort: string;
  construction: string;
  priceFactors: string;
  recommendedProductSlugs: string[];
  faq?: FaqItem[];
}

export interface CoreSection {
  id?: string;
  heading: string;
  body: string[];
  bullets?: string[];
}
