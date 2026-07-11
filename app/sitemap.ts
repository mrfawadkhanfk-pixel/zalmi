import type { MetadataRoute } from "next";
import { absoluteUrl, routes } from "@/lib/routes";
import {
  ENTITY_ROOT,
  getIndexableChildPaths,
  getIndexableProductPaths,
  getIndexableSeedPaths,
} from "@/lib/taxonomy";
import { getAllGuideSlugs } from "@/data/guides";
import { getAllComparisonSlugs } from "@/data/comparisons";

type Cf = MetadataRoute.Sitemap[number]["changeFrequency"];
type Entry = { path: string; priority: number; changeFrequency: Cf };

/**
 * Generated from taxonomy data. Includes only canonical URLs.
 * Excludes: legacy /products/* and /collections/*-chappal redirect URLs,
 * disabled seeds/children, filter/search/cart URLs, and duplicates.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { path: routes.home(), priority: 1, changeFrequency: "weekly" },
    { path: ENTITY_ROOT, priority: 0.95, changeFrequency: "weekly" },

    // Enabled + indexable Seeds, category-children and products (canonical paths).
    ...getIndexableSeedPaths().map((path) => ({ path, priority: 0.9, changeFrequency: "weekly" as const })),
    ...getIndexableChildPaths().map((path) => ({ path, priority: 0.8, changeFrequency: "weekly" as const })),
    ...getIndexableProductPaths().map((path) => ({ path, priority: 0.7, changeFrequency: "weekly" as const })),

    // Transient merchandising.
    { path: routes.collection("best-sellers"), priority: 0.7, changeFrequency: "weekly" },
    { path: routes.collection("new-arrivals"), priority: 0.7, changeFrequency: "weekly" },
    { path: routes.collection("sale"), priority: 0.6, changeFrequency: "weekly" },
    { path: routes.collection("ready-to-wear"), priority: 0.6, changeFrequency: "weekly" },

    // Outer support + core pages.
    { path: routes.sizeGuide(), priority: 0.7, changeFrequency: "monthly" },
    { path: routes.priceGuide(), priority: 0.7, changeFrequency: "monthly" },
    { path: routes.originalCopy(), priority: 0.7, changeFrequency: "monthly" },
    { path: routes.buyingGuide(), priority: 0.7, changeFrequency: "monthly" },
    { path: routes.store(), priority: 0.6, changeFrequency: "monthly" },
    { path: routes.guides(), priority: 0.7, changeFrequency: "monthly" },
    ...getAllGuideSlugs().map((slug) => ({ path: routes.guide(slug), priority: 0.6, changeFrequency: "monthly" as const })),
    { path: routes.compare(), priority: 0.7, changeFrequency: "monthly" },
    ...getAllComparisonSlugs().map((slug) => ({ path: routes.comparison(slug), priority: 0.6, changeFrequency: "monthly" as const })),
    { path: routes.contact(), priority: 0.5, changeFrequency: "yearly" },
  ];

  return entries.map((e) => ({
    url: absoluteUrl(e.path),
    priority: e.priority,
    changeFrequency: e.changeFrequency,
  }));
}
