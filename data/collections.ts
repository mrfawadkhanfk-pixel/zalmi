import type { Collection, CollectionNode } from "@/types/collection";
import type { Product } from "@/types/product";
import type { Crumb } from "@/types/content";
import { routes } from "@/lib/routes";
import {
  getBestSellers,
  getNewArrivals,
  getProductBySlug,
  getSaleProducts,
} from "./products";

// Seeds/merchandising authored without the architecture flags; classified below.
type RawCollection = Omit<Collection, "type" | "enabled" | "indexable" | "childSlugs">;

const rawCollections: RawCollection[] = [
  {
    slug: "norozi-chappal",
    name: "Norozi",
    title: "Norozi Peshawari Chappal | Original Handmade Styles",
    description:
      "Shop original handmade Norozi chappals — high-lustre leather with fuller front coverage, the classic choice for Eid, weddings and formal shalwar kameez.",
    intro:
      "The Norozi draws its character from Quetta's craftsmanship tradition: a high-lustre, polished surface and fuller front coverage than a standard Kheri. It is the Peshawari chappal for formal occasions — a baraat, a valima, or a formal Eid gathering — and the style most likely to draw a second look for the quality of its shine.",
    image: { src: "", alt: "Collection of handmade Norozi Peshawari chappals in black and dark brown leather" },
    productSlugs: ["black-norozi-leather-sole", "dark-brown-norozi-calf", "black-norozi-patent"],
    relatedCollectionSlugs: ["kaptaan-chappal", "quetta-chappal", "classic-chappal"],
    characteristics: [
      "High-lustre, polished leather finish",
      "Fuller front coverage than a standard Kheri",
      "Refined shape suited to formal wear",
      "Best in black or dark brown for baraat and valima",
    ],
    materials:
      "Available in genuine cow leather, premium calf leather and sharply formal patent leather, most often on a stitched leather sole (a rubber sole is offered where extra grip is wanted).",
    faq: [
      { question: "Is the Norozi suitable for weddings?", answer: "Yes. The Norozi's high-lustre finish and fuller coverage make it the strongest formal option. For a baraat or valima, choose black or dark brown, or patent leather for maximum finish." },
      { question: "Which leather should I pick for a Norozi?", answer: "Cow leather is the dependable standard; calf leather is finer and softer for a premium pair; patent leather is the sharpest, most formal option for wedding functions." },
      { question: "Does the Norozi come with a rubber sole?", answer: "The classic Norozi uses a stitched leather sole for a clean formal look. We offer a rubber sole on selected pairs when you want more grip and durability underfoot." },
    ],
  },
  {
    slug: "kaptaan-chappal",
    name: "Kaptaan",
    title: "Kaptaan Peshawari Chappal | Handmade Khan Styles",
    description:
      "Shop handmade Kaptaan chappals — the bold, structured wide-strap style in premium leather, on tyre, vibram and double soles.",
    intro:
      "The Kaptaan is the most recognised Peshawari style outside KPK: a wide, structured front strap with a clean edge and a pronounced toe — bold without being showy. It works with formal shalwar kameez for Eid and equally well with a casual kurta for everyday wear, which is exactly why it has become a mainstream men's staple.",
    image: { src: "", alt: "Collection of handmade Kaptaan Peshawari chappals with wide structured front straps" },
    productSlugs: ["black-kaptaan-double-sole", "brown-kaptaan-dotted", "tan-kaptaan-suede", "oxblood-kaptaan-formal"],
    relatedCollectionSlugs: ["norozi-chappal", "zalmi-chappal", "quetta-chappal"],
    characteristics: [
      "Wide, structured front strap with a clean edge",
      "Bold, confident silhouette",
      "Works for both formal and casual outfits",
      "Available in leather, suede and dotted detailing",
    ],
    materials:
      "Made from premium cow leather, calf leather and suede, on a tyre, vibram or double sole depending on whether you want rugged wear, cushioned comfort or a formal finish.",
    faq: [
      { question: "Why is it called the Kaptaan chappal?", answer: "The style became widely associated with Imran Khan's public style during his political years, which carried it into mainstream Pakistani men's fashion well beyond its Pashtun origins." },
      { question: "Is the Kaptaan good for wide feet?", answer: "Yes. The wide, structured front strap makes the Kaptaan one of the most accommodating styles for medium-to-wide feet." },
      { question: "Which sole should I choose for a Kaptaan?", answer: "A tyre sole for rugged everyday wear, a vibram sole for cushioned all-day comfort on hard surfaces, or a leather sole for a formal pair." },
    ],
  },
  {
    slug: "zalmi-chappal",
    name: "Zalmi",
    title: "Zalmi Peshawari Chappal | Modern Handmade Styles",
    description:
      "Shop Zalmi chappals — a contemporary Peshawari style with clean lines and a modern sole, in leather and suede for everyday wear.",
    intro:
      "The Zalmi leans contemporary — clean lines, a slightly narrower strap profile and a modern sole construction that suits younger buyers and urban professionals. It is comfortable for extended wear and easy to pair with both casual kurtas and smart-casual outfits, keeping the Peshawari heritage in a fresh, lighter silhouette.",
    image: { src: "", alt: "Collection of modern Zalmi Peshawari chappals in black and olive" },
    productSlugs: ["black-zalmi-modern", "olive-zalmi-lightweight"],
    relatedCollectionSlugs: ["kaptaan-chappal", "classic-chappal", "charsadda-chappal"],
    characteristics: [
      "Clean, contemporary lines",
      "Slightly narrower strap profile",
      "Modern, lightweight sole construction",
      "Popular with younger and urban buyers",
    ],
    materials:
      "Offered in cow leather and soft suede on lightweight and vibram soles, tuned for comfort and a modern look rather than heavy-duty ruggedness.",
    faq: [
      { question: "Is the Zalmi a traditional or modern style?", answer: "Both — it keeps the Peshawari heritage but updates the proportions and sole for a lighter, more contemporary feel." },
      { question: "Can I wear the Zalmi with jeans?", answer: "Yes. The trimmer, modern cut pairs cleanly with jeans as well as with kurtas and smart-casual outfits." },
      { question: "Is the Zalmi comfortable for all-day wear?", answer: "Yes. Its lightweight sole and modern last are built for extended, comfortable wear." },
    ],
  },
  {
    slug: "charsadda-chappal",
    name: "Charsadda",
    title: "Charsadda Peshawari Chappal | Gol T and Classic Styles",
    description:
      "Shop Charsadda chappals — the rugged everyday Gol T with a round toe, T-strap and thick tyre sole, built for durability.",
    intro:
      "The Charsadda Gol T is the workhorse of the family. It comes from Charsadda district in KPK — historically one of the most productive regions for handmade chappal craft — and its design is straightforward: a round toe, a T-shaped strap and a thick tyre sole built for rough ground. Not a formal chappal, but the honest, hard-wearing pair you reach for every day.",
    image: { src: "", alt: "Collection of rugged Charsadda Gol T Peshawari chappals with thick tyre soles" },
    productSlugs: ["mustard-charsadda-gol-t", "brown-charsadda-double-sole"],
    relatedCollectionSlugs: ["classic-chappal", "quetta-chappal", "zalmi-chappal"],
    characteristics: [
      "Round toe with a T-shaped front strap",
      "Thick, hard-wearing tyre sole",
      "Built for rough ground and daily use",
      "Leather that moulds to the foot over time",
    ],
    materials:
      "Made from sturdy cow leather on a single or double recycled tyre sole — the most durable, maintenance-free sole in the range.",
    faq: [
      { question: "What does “Gol T” mean?", answer: "“Gol” refers to the round toe and “T” to the T-shaped strap across the front — the two features that define the Charsadda Gol T." },
      { question: "Is the Charsadda good for walking on rough ground?", answer: "Yes — that is exactly what it is built for. The thick tyre sole grips well and resists wear for years." },
      { question: "Is the Charsadda formal enough for a wedding?", answer: "No. It is an everyday style. For weddings and formal functions, choose a Norozi or a formal Kaptaan instead." },
    ],
  },
  {
    slug: "quetta-chappal",
    name: "Quetta",
    title: "Quetta Peshawari Chappal | Leather and Suede Styles",
    description:
      "Shop Quetta chappals — the broad Balochi cut with Quetta's high-lustre finishing, in leather and suede for roomy comfort.",
    intro:
      "The Quetta chappal carries the broad, sturdy Balochi cut and Quetta's renowned high-lustre finishing tradition. Roomy and dependable, it suits wider feet especially well and sits comfortably between everyday comfort and formal polish — from a leather-soled Norozi cut to a cushioned suede pair.",
    image: { src: "", alt: "Collection of broad-cut Quetta Peshawari chappals in camel and grey" },
    productSlugs: ["camel-quetta-norozi", "grey-quetta-suede"],
    relatedCollectionSlugs: ["norozi-chappal", "charsadda-chappal", "kaptaan-chappal"],
    characteristics: [
      "Broad, sturdy Balochi cut",
      "High-lustre Quetta finishing tradition",
      "Roomy fit, excellent for wider feet",
      "Available in leather and soft suede",
    ],
    materials:
      "Offered in cow leather and suede on leather or vibram soles — a broad last with a refined finish.",
    faq: [
      { question: "Is the Quetta chappal good for wide feet?", answer: "Yes. The broad Balochi cut is one of the roomiest in the range and is ideal for wider feet. Narrow feet may prefer to size down." },
      { question: "How is the Quetta different from a Peshawar Norozi?", answer: "It shares the Norozi's high-lustre finish but uses a broader, sturdier Balochi last for a roomier fit." },
      { question: "Can I dress up a Quetta chappal?", answer: "Yes — a camel or dark leather Quetta with its high-lustre finish dresses up well for semi-formal occasions." },
    ],
  },
  {
    slug: "classic-chappal",
    name: "Classic",
    title: "Classic Peshawari Chappal | Traditional Handmade Designs",
    description:
      "Shop classic Peshawari chappals — the timeless Kheri silhouette with crossed straps and an adjustable buckle, the ideal first pair.",
    intro:
      "The classic Kheri is what most people picture when they hear “Peshawari chappal” — a semi-closed front, crossed leather straps, an adjustable heel buckle and a flat profile. It is the oldest and most widely worn style, versatile across casual wear, light formal occasions and daily use. If you are buying your first Peshawari chappal, this is where to start.",
    image: { src: "", alt: "Collection of classic Kheri Peshawari chappals in black, brown and beige" },
    productSlugs: ["black-classic-vibram", "brown-classic-kheri", "beige-classic-suede"],
    relatedCollectionSlugs: ["charsadda-chappal", "zalmi-chappal", "norozi-chappal"],
    characteristics: [
      "Semi-closed front with crossed leather straps",
      "Adjustable heel buckle for a tuned fit",
      "Flat, versatile profile",
      "The most widely worn, all-rounder style",
    ],
    materials:
      "Made in cow leather and suede on tyre, vibram or leather soles — available in black, brown, camel, mustard and beige.",
    faq: [
      { question: "Is the classic Kheri a good first Peshawari chappal?", answer: "Yes. Its versatility across casual, light-formal and daily wear makes it the easiest, safest first pair to buy." },
      { question: "What is the difference between a Kheri and a Peshawari chappal?", answer: "“Peshawari Kheri” is simply the traditional name for the classic Peshawari chappal — the crossed-strap, semi-closed silhouette. They are the same thing." },
      { question: "Does the adjustable buckle help with fit?", answer: "Yes. The adjustable heel strap lets you tune the fit and compensates for minor width differences." },
    ],
  },
  {
    slug: "panjedar-chappal",
    name: "Panjedar",
    title: "Panjedar Peshawari Chappal | Handmade Leather Styles",
    description:
      "Shop handmade Panjedar chappals — the distinctive five-panel woven front strap in genuine leather, on tyre and cushioned double soles.",
    intro:
      "The Panjedar is defined by its front strap: five leather panels interwoven by hand into a basket-weave across the top of the foot. It is the most intricate style to make, and the one that shows an artisan's skill most clearly — comfortable, distinctive and unmistakably handmade.",
    image: { src: "", alt: "Collection of handmade Panjedar Peshawari chappals with five-panel woven front straps" },
    productSlugs: ["honey-panjedar-woven", "brown-panjedar-classic", "black-panjedar-double-sole"],
    relatedCollectionSlugs: ["classic-chappal", "kaptaan-chappal", "charsadda-chappal"],
    characteristics: [
      "Distinctive five-panel hand-woven front strap",
      "Comfortable, flexible coverage across the top of the foot",
      "The most intricate style to craft by hand",
      "Available on tyre and cushioned double soles",
    ],
    materials:
      "Made from genuine cow leather with a hand-woven front, on a recycled tyre sole or a bonded-and-stitched double sole.",
    faq: [
      { question: "What makes the Panjedar chappal different?", answer: "Its front strap is five leather panels woven together by hand into a basket-weave — a more intricate construction than the single or crossed straps of other styles." },
      { question: "Is the woven front comfortable?", answer: "Yes. The weave flexes with the top of your foot and eases slightly with wear, so it is comfortable for everyday use." },
      { question: "Is the Panjedar fully handmade?", answer: "Very much so — the woven front takes more hand-work than any other style in the range, which is part of its appeal." },
    ],
  },
  {
    slug: "best-sellers",
    name: "Best Sellers",
    title: "Best Peshawari Chappal in Pakistan | Popular Styles",
    description:
      "The best-selling Peshawari chappals at Zalmi & Sons — the handmade styles buyers across Pakistan choose most.",
    intro:
      "The pairs buyers across Pakistan reach for most — a tried-and-tested mix of Kaptaan, Norozi, Zalmi, Charsadda and classic Kheri styles. If you want a safe, popular choice backed by demand, start here.",
    image: { src: "", alt: "Best-selling handmade Peshawari chappals across Kaptaan, Norozi and classic styles" },
    productSlugs: [],
    dynamic: "best-sellers",
    relatedCollectionSlugs: ["new-arrivals", "sale", "classic-chappal"],
    characteristics: [
      "Most popular styles by demand",
      "A spread across every major style family",
      "Reliable, buyer-approved choices",
    ],
    materials:
      "A cross-section of the range: genuine cow leather, calf leather and suede on tyre, vibram, double and leather soles.",
    faq: [
      { question: "Which is the best-selling Peshawari chappal?", answer: "Our best sellers span styles, but the black Norozi, black Kaptaan double sole, mustard Charsadda Gol T and black classic Kheri are consistently among the most popular." },
      { question: "Are best sellers restocked?", answer: "Yes. Because they are handmade in limited daily batches, popular sizes can sell out — but best-selling styles are restocked regularly." },
    ],
  },
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    title: "New Peshawari Chappal Styles | Latest Arrivals",
    description:
      "The latest handmade Peshawari chappal arrivals at Zalmi & Sons — new colours, leathers and seasonal styles.",
    intro:
      "Our newest handmade styles — fresh colours, leathers and seasonal takes on the Peshawari chappal, added as our artisans complete each batch. Be the first to wear the latest designs.",
    image: { src: "", alt: "Newly arrived handmade Peshawari chappal styles in new colours and leathers" },
    productSlugs: [],
    dynamic: "new-arrivals",
    relatedCollectionSlugs: ["best-sellers", "sale", "norozi-chappal"],
    characteristics: [
      "The latest styles and colourways",
      "Seasonal leathers and suedes",
      "Small handmade batches",
    ],
    materials:
      "New releases across cow leather, calf leather and suede, on the full range of soles.",
    faq: [
      { question: "How often do new styles arrive?", answer: "New pairs are added as each handmade batch is completed. Follow us on Instagram to see arrivals first." },
      { question: "Are new arrivals limited?", answer: "Often, yes. New colours and seasonal styles are made in small batches, so popular sizes can go quickly." },
    ],
  },
  {
    slug: "sale",
    name: "Sale",
    title: "Peshawari Chappal Sale | Discounted Handmade Styles",
    description:
      "Shop discounted handmade Peshawari chappals — genuine leather styles on sale while stocks last, with nationwide cash on delivery.",
    intro:
      "Genuine handmade Peshawari chappals at reduced prices — the same original leather and construction, at a lower cost while stocks last. Discounts apply to selected sizes and colours across the range.",
    image: { src: "", alt: "Discounted handmade Peshawari chappals on sale in leather and suede" },
    productSlugs: [],
    dynamic: "sale",
    relatedCollectionSlugs: ["best-sellers", "new-arrivals", "charsadda-chappal"],
    characteristics: [
      "Genuine handmade pairs at reduced prices",
      "Selected sizes and colours",
      "Same leather and construction as full price",
    ],
    materials:
      "Discounted stock across cow leather, calf leather and suede on various soles.",
    faq: [
      { question: "Are sale chappals lower quality?", answer: "No. Sale pairs use the same original leather and handmade construction as the full-price range — they are discounted by size, colour or season, not by quality." },
      { question: "Can I still pay cash on delivery on sale items?", answer: "Yes. Cash on delivery and free nationwide shipping apply to sale orders too." },
    ],
  },
];

const STYLE_SEED_SLUGS = new Set([
  "norozi-chappal",
  "kaptaan-chappal",
  "zalmi-chappal",
  "charsadda-chappal",
  "quetta-chappal",
  "classic-chappal",
  "panjedar-chappal",
]);

// Enabled + indexable child Nodes surfaced on each Seed page.
const CHILD_NODE_SLUGS: Record<string, string[]> = {
  "kaptaan-chappal": ["imran-khan"],
  "charsadda-chappal": ["gol-t"],
};

export const collections: Collection[] = rawCollections.map((c) => ({
  ...c,
  type: STYLE_SEED_SLUGS.has(c.slug) ? "style" : "merchandising",
  enabled: true,
  indexable: true,
  childSlugs: CHILD_NODE_SLUGS[c.slug],
}));

// ---------------------------------------------------------------------------
// Query helpers.
// ---------------------------------------------------------------------------

export function getAllCollections(): Collection[] {
  return collections;
}

/** Style (non-derived) collections, in display order. */
export function getStyleCollections(): Collection[] {
  return collections.filter((c) => !c.dynamic);
}

export function getAllCollectionSlugs(): string[] {
  return collections.map((c) => c.slug);
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

/** Resolve a collection's products, honouring derived (best-sellers/new/sale) rules. */
export function getProductsByCollection(slug: string): Product[] {
  const collection = getCollectionBySlug(slug);
  if (!collection) return [];
  if (collection.dynamic === "best-sellers") return getBestSellers();
  if (collection.dynamic === "new-arrivals") return getNewArrivals();
  if (collection.dynamic === "sale") return getSaleProducts();
  return collection.productSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is Product => Boolean(p));
}

export function getRelatedCollections(slug: string): Collection[] {
  const collection = getCollectionBySlug(slug);
  if (!collection) return [];
  return collection.relatedCollectionSlugs
    .map((s) => getCollectionBySlug(s))
    .filter((c): c is Collection => Boolean(c));
}

const STYLE_SLUGS = new Set([
  "norozi-chappal",
  "kaptaan-chappal",
  "charsadda-chappal",
  "zalmi-chappal",
  "quetta-chappal",
  "classic-chappal",
  "panjedar-chappal",
]);

/** Collection image, falling back to a slug-based placeholder. */
export function collectionImageSrc(collection: Collection): string {
  if (collection.image.src) return collection.image.src;
  if (STYLE_SLUGS.has(collection.slug)) {
    return `/images/collections/${collection.slug.replace("-chappal", "")}.svg`;
  }
  return "/images/collections/default.svg";
}

/** Lowest live price in a collection, or null if empty. */
export function getCollectionFromPrice(slug: string): number | null {
  const items = getProductsByCollection(slug);
  if (items.length === 0) return null;
  return Math.min(...items.map((p) => p.price));
}

// ---------------------------------------------------------------------------
// Nodes (subcategories under a Seed). Conditional: only enabled Nodes render.
// A Node is enabled when it is a real subcategory with distinct intent, has
// multiple products, can support unique content, and is explicitly enabled.
// ---------------------------------------------------------------------------

export const nodes: CollectionNode[] = [
  {
    slug: "imran-khan",
    name: "Imran Khan Chappal",
    type: "subcategory",
    parentSlug: "kaptaan-chappal",
    description:
      "Handmade Imran Khan-style Kaptaan Peshawari chappals — the wide, structured front strap that carried the style into mainstream Pakistani fashion.",
    intro:
      "The Imran Khan is the most recognised Kaptaan design: a bold, clean-edged front strap with a confident silhouette. Shop it in genuine leather on tyre and double soles.",
    productSlugs: ["black-imran-khan", "brown-imran-khan"],
    relatedNodeSlugs: [],
    enabled: true,
    indexable: true,
    seo: {
      title: "Imran Khan Chappal | Kaptaan Peshawari Styles",
      description:
        "Shop handmade Imran Khan-style Kaptaan Peshawari chappals in genuine leather — the bold wide-strap design, with free shipping and cash on delivery in Pakistan.",
    },
    faq: [
      { question: "What is an Imran Khan chappal?", answer: "It is the Kaptaan design with a wide, structured front strap that became widely associated with Imran Khan's public style — a bold, confident silhouette in the Peshawari chappal family." },
      { question: "Is the Imran Khan style formal or casual?", answer: "Both. It works with formal shalwar kameez for Eid and public occasions, and equally well with a casual kurta for everyday wear." },
    ],
  },
  {
    slug: "gol-t",
    name: "Gol T Charsadda Chappal",
    type: "subcategory",
    parentSlug: "charsadda-chappal",
    description:
      "Handmade Gol T Charsadda Peshawari chappals — a round toe and T-shaped strap on a thick, hard-wearing tyre sole.",
    intro:
      "The Gol T is the defining Charsadda design: a round toe (gol) and a T-shaped strap, built on a rugged tyre sole for everyday durability.",
    productSlugs: ["mustard-charsadda-gol-t", "black-charsadda-gol-t"],
    relatedNodeSlugs: [],
    enabled: true,
    indexable: true,
    seo: {
      title: "Gol T Charsadda Chappal | Handmade Leather Styles",
      description:
        "Shop handmade Gol T Charsadda Peshawari chappals — round toe, T-strap and a thick tyre sole built for everyday wear, with nationwide cash on delivery.",
    },
    faq: [
      { question: "What does Gol T mean?", answer: "“Gol” refers to the round toe and “T” to the T-shaped strap across the front — the two features that define the Charsadda Gol T." },
      { question: "Is the Gol T good for daily use?", answer: "Yes. Its thick tyre sole grips well on rough ground and resists wear for years, making it a dependable everyday chappal." },
    ],
  },

  // --- Deferred Nodes: defined but not enabled. Routes return notFound(). ---
  ...deferredNodes([
    { slug: "brock", parent: "norozi-chappal", name: "Brock Norozi Chappal" },
    { slug: "shikari", parent: "norozi-chappal", name: "Shikari Norozi Chappal" },
    { slug: "china-cut", parent: "norozi-chappal", name: "China Cut Norozi Chappal" },
    { slug: "dotted", parent: "kaptaan-chappal", name: "Dotted Kaptaan Chappal" },
    { slug: "suede", parent: "kaptaan-chappal", name: "Suede Kaptaan Chappal" },
    { slug: "lightweight", parent: "kaptaan-chappal", name: "Lightweight Kaptaan Chappal" },
    { slug: "round-shape", parent: "zalmi-chappal", name: "Round Shape Zalmi Chappal" },
    { slug: "t-shape", parent: "zalmi-chappal", name: "T-Shape Zalmi Chappal" },
  ]),
];

function deferredNodes(
  defs: { slug: string; parent: string; name: string }[],
): CollectionNode[] {
  return defs.map((d) => ({
    slug: d.slug,
    name: d.name,
    type: "subcategory" as const,
    parentSlug: d.parent,
    description: `Handmade ${d.name} — a recognised Peshawari chappal subcategory.`,
    intro: `${d.name} styles are coming soon.`,
    productSlugs: [],
    enabled: false,
    indexable: false,
    seo: { title: d.name, description: `${d.name} — coming soon.` },
  }));
}

export function getAllNodes(): CollectionNode[] {
  return nodes;
}

/** Style Seeds only (excludes merchandising collections). */
export function getAllSeeds(): Collection[] {
  return collections.filter((c) => c.type === "style");
}

/** A Seed is any live collection addressable at /collections/[seed]. */
export function getSeedBySlug(slug: string): Collection | undefined {
  return getCollectionBySlug(slug);
}

export function getNodeBySlug(seedSlug: string, nodeSlug: string): CollectionNode | undefined {
  return nodes.find((n) => n.slug === nodeSlug && n.parentSlug === seedSlug);
}

/** Enabled + indexable child Nodes of a Seed, for on-page links. */
export function getChildNodes(seedSlug: string): CollectionNode[] {
  return nodes.filter((n) => n.parentSlug === seedSlug && n.enabled && n.indexable);
}

/** Enabled Nodes (render) — a superset of the indexable ones. */
export function getEnabledNodes(): CollectionNode[] {
  return nodes.filter((n) => n.enabled);
}

/** Enabled + indexable Nodes — for generateStaticParams and the sitemap. */
export function getEnabledIndexableNodes(): CollectionNode[] {
  return nodes.filter((n) => n.enabled && n.indexable);
}

export function getProductsForNode(node: CollectionNode): Product[] {
  return node.productSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is Product => Boolean(p));
}

/** Breadcrumbs for a Seed: Home → Seed. */
export function getCollectionBreadcrumbs(collection: Collection): Crumb[] {
  const label = collection.dynamic ? collection.name : `${collection.name} Chappal`;
  return [
    { label: "Home", href: "/" },
    { label, href: routes.collection(collection.slug) },
  ];
}

/** Breadcrumbs for a Node: Home → Seed → Node. */
export function getNodeBreadcrumbs(node: CollectionNode): Crumb[] {
  const seed = getCollectionBySlug(node.parentSlug);
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }];
  if (seed) {
    crumbs.push({ label: `${seed.name} Chappal`, href: routes.collection(seed.slug) });
  }
  crumbs.push({ label: node.name, href: routes.node(node.parentSlug, node.slug) });
  return crumbs;
}

/** Indexable collection + node paths, for the sitemap. */
export function getAllIndexableCollectionRoutes(): string[] {
  const seedPaths = collections
    .filter((c) => c.enabled && c.indexable)
    .map((c) => routes.collection(c.slug));
  const nodePaths = getEnabledIndexableNodes().map((n) => routes.node(n.parentSlug, n.slug));
  return [...seedPaths, ...nodePaths];
}
