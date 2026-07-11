import type { Product } from "@/types/product";

/**
 * Typed mock catalogue.
 *
 * This is the single source of product truth for the storefront. It is kept
 * deliberately backend-agnostic: swap this array (and the helpers below) for a
 * Shopify / Sanity / custom API adapter later without touching the UI.
 *
 * Images use the site's placeholder pattern (see PlaceholderImage). The `alt`
 * text is real and descriptive so it can be reused verbatim once photography
 * is shot and `src` values point at files in /public.
 */
export const products: Product[] = [
  {
    id: "p-001",
    slug: "black-norozi-leather-sole",
    name: "Black Norozi — Leather Sole",
    shortDescription: "High-lustre black Norozi on a stitched leather sole — the formal-occasion classic.",
    description:
      "A formal Norozi cut in high-lustre black cow leather with fuller front coverage than a standard Kheri. The polished surface catches light like a dress shoe, which is exactly why it is the pair men reach for at a valima or a formal Eid gathering. Cut, lasted and finished by hand in our Peshawar workshop.",
    price: 6500,
    currency: "PKR",
    images: [{ src: "", alt: "Black Norozi Peshawari chappal with a high-lustre finish and stitched leather sole, three-quarter view" }],
    collectionSlugs: ["norozi-chappal"],
    style: "Norozi",
    color: "Black",
    material: "Cow leather",
    sole: "Leather sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    featured: true,
    bestSeller: true,
    construction: "Hand-cut upper lasted over a wooden form, waxed-thread hand-stitching, and a leather sole bonded and stitched — not glued.",
    fit: "True to size with a refined, slightly narrower Norozi profile. Between sizes, size up.",
    care: "Buff with a soft dry cloth; condition leather every few weeks. Keep away from prolonged water and store with a shoe tree or stuffing to hold the shape.",
  },
  {
    id: "p-002",
    slug: "dark-brown-norozi-calf",
    name: "Dark Brown Norozi — Calf Leather",
    shortDescription: "Premium calf-leather Norozi in dark brown with a soft, refined grain.",
    description:
      "Our premium Norozi in fine calf leather. The grain is tighter and the surface softer than standard cow hide, giving a refined finish that pairs cleanly with structured shalwar kameez in navy, bottle green or charcoal. A pair built to last and to look sharper the longer you own it.",
    price: 8900,
    currency: "PKR",
    images: [{ src: "", alt: "Dark brown calf-leather Norozi Peshawari chappal with a fine tight grain, side profile" }],
    collectionSlugs: ["norozi-chappal"],
    style: "Norozi",
    color: "Dark Brown",
    material: "Calf leather",
    sole: "Leather sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    featured: true,
    newArrival: true,
    construction: "Full hand construction in calf leather with a stitched leather sole and hand-burnished strap edges.",
    fit: "True to size. Calf leather softens quickly and moulds to the foot within the first week.",
    care: "Use a calf-leather conditioner sparingly; buff to restore shine. Avoid heat and standing water.",
  },
  {
    id: "p-003",
    slug: "black-kaptaan-double-sole",
    name: "Black Kaptaan — Double Sole",
    shortDescription: "Bold black Kaptaan with a cushioned double sole for all-day wear.",
    description:
      "The Kaptaan's signature wide, structured front strap in black cow leather, built on a double sole for extra cushioning and durability. Confident without being showy — equally at home with formal shalwar kameez for Eid or a casual kurta on the weekend.",
    price: 7200,
    currency: "PKR",
    images: [{ src: "", alt: "Black Kaptaan Peshawari chappal with a wide structured front strap and double sole, three-quarter view" }],
    collectionSlugs: ["kaptaan-chappal"],
    style: "Kaptaan",
    color: "Black",
    material: "Cow leather",
    sole: "Double sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    bestSeller: true,
    construction: "Two bonded and stitched sole layers under a hand-lasted cow-leather upper with a reinforced front strap.",
    fit: "True to size. The wide strap suits medium-to-wide feet especially well.",
    care: "Wipe clean, condition monthly, and rotate wear to let the double sole recover between outings.",
  },
  {
    id: "p-004",
    slug: "brown-kaptaan-dotted",
    name: "Brown Kaptaan — Dotted",
    shortDescription: "Tan-brown Kaptaan with traditional dotted detailing on a tyre sole.",
    description:
      "A brown Kaptaan finished with the traditional dotted strap detailing that gives the style its character, set on a hard-wearing recycled tyre sole. A dependable everyday pair with real Pashtun heritage in the silhouette.",
    price: 5990,
    currency: "PKR",
    images: [{ src: "", alt: "Brown Kaptaan Peshawari chappal with dotted strap detailing on a tyre sole, top view" }],
    collectionSlugs: ["kaptaan-chappal"],
    style: "Kaptaan",
    color: "Brown",
    material: "Cow leather",
    sole: "Tyre sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    newArrival: true,
    construction: "Hand-stitched cow-leather upper with dotted detailing over a cut-and-shaped recycled tyre sole.",
    fit: "True to size with a generous, structured Kaptaan front.",
    care: "Brush off dust, condition the leather periodically; the tyre sole needs no maintenance.",
  },
  {
    id: "p-005",
    slug: "tan-kaptaan-suede",
    name: "Tan Kaptaan — Suede",
    shortDescription: "Soft tan suede Kaptaan on a cushioned vibram sole.",
    description:
      "A contemporary take on the Kaptaan in soft matte suede, ideal with lighter summer shalwar kameez and earth-tone kurtas. The vibram sole absorbs shock on hard city surfaces, so it stays comfortable through a long day out.",
    price: 6800,
    currency: "PKR",
    images: [{ src: "", alt: "Tan suede Kaptaan Peshawari chappal with a matte finish on a vibram sole, side profile" }],
    collectionSlugs: ["kaptaan-chappal"],
    style: "Kaptaan",
    color: "Tan",
    material: "Suede",
    sole: "Vibram sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    featured: true,
    construction: "Hand-lasted suede upper on a shock-absorbing vibram sole with stitched reinforcement.",
    fit: "True to size. Suede has a little give and settles in after a few wears.",
    care: "Use a suede brush and protector spray; keep dry and avoid oil-based conditioners.",
  },
  {
    id: "p-006",
    slug: "black-zalmi-modern",
    name: "Black Zalmi — Modern",
    shortDescription: "Clean-lined black Zalmi with a narrower strap and modern sole.",
    description:
      "The Zalmi leans contemporary — clean lines, a slightly narrower strap profile and a modern sole construction that suits younger buyers and urban professionals. Comfortable for extended wear and easy to pair with both casual kurtas and smart-casual outfits.",
    price: 5900,
    currency: "PKR",
    images: [{ src: "", alt: "Black Zalmi Peshawari chappal with clean lines and a narrow modern strap, three-quarter view" }],
    collectionSlugs: ["zalmi-chappal"],
    style: "Zalmi",
    color: "Black",
    material: "Cow leather",
    sole: "Vibram sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    bestSeller: true,
    construction: "Hand-stitched cow-leather upper with a slim strap profile on a lightweight vibram sole.",
    fit: "True to size with a modern, slightly trimmer cut.",
    care: "Wipe clean and condition occasionally; keep the sole dry for best grip.",
  },
  {
    id: "p-007",
    slug: "olive-zalmi-lightweight",
    name: "Olive Zalmi — Lightweight",
    shortDescription: "Olive suede Zalmi built light for all-day city comfort.",
    description:
      "A lightweight Zalmi in olive suede — the pair to wear when you are on your feet from morning to night. Minimal weight, a flexible sole and a relaxed contemporary look that works with jeans as easily as with a kurta.",
    price: 5500,
    currency: "PKR",
    images: [{ src: "", alt: "Olive suede Zalmi Peshawari chappal, lightweight build, side profile" }],
    collectionSlugs: ["zalmi-chappal"],
    style: "Zalmi",
    color: "Olive",
    material: "Suede",
    sole: "Lightweight sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    newArrival: true,
    construction: "Hand-lasted suede upper on a flexible lightweight sole with stitched edges.",
    fit: "True to size; the flexible sole suits everyday walking.",
    care: "Brush with a suede brush and apply protector spray; keep away from water.",
  },
  {
    id: "p-008",
    slug: "mustard-charsadda-gol-t",
    name: "Mustard Charsadda — Gol T",
    shortDescription: "The everyday Charsadda Gol T in mustard with a rugged tyre sole.",
    description:
      "The Charsadda Gol T is the workhorse of the family — a round toe, a T-shaped strap across the front and a thick recycled tyre sole built for rough ground. This mustard pair is the one you wear to the market, to the village, or on a long walking day. The leather moulds to your foot and the sole simply lasts.",
    price: 3500,
    currency: "PKR",
    images: [{ src: "", alt: "Mustard Charsadda Gol T Peshawari chappal with a round toe, T-strap and thick tyre sole, top view" }],
    primaryCollectionSlug: "charsadda-chappal",
    nodeSlug: "gol-t",
    collectionSlugs: ["charsadda-chappal"],
    style: "Charsadda",
    color: "Mustard",
    material: "Cow leather",
    sole: "Tyre sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    bestSeller: true,
    construction: "Hand-stitched cow-leather Gol T upper over a thick cut-and-shaped recycled tyre sole.",
    fit: "True to size with a roomy round-toe front. Between sizes, size up.",
    care: "Brush off mud, condition the leather now and then; the tyre sole is maintenance-free.",
  },
  {
    id: "p-009",
    slug: "brown-charsadda-double-sole",
    name: "Brown Charsadda — Double Sole",
    shortDescription: "Heavy-duty brown Charsadda on a bonded double tyre sole.",
    description:
      "A brown Charsadda built for the long haul: a double, bonded-and-stitched tyre sole under a sturdy cow-leather upper. Extra cushioning underfoot and extra life in the sole, for buyers who want a daily pair that shrugs off hard use.",
    price: 4200,
    compareAtPrice: 5000,
    currency: "PKR",
    images: [{ src: "", alt: "Brown Charsadda Peshawari chappal with a bonded double tyre sole, three-quarter view" }],
    collectionSlugs: ["charsadda-chappal"],
    style: "Charsadda",
    color: "Brown",
    material: "Cow leather",
    sole: "Double sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    onSale: true,
    construction: "Two tyre-rubber layers bonded and stitched under a hand-lasted cow-leather upper.",
    fit: "True to size; the heavier build feels planted underfoot.",
    care: "Brush clean and condition the leather periodically; no sole maintenance needed.",
  },
  {
    id: "p-010",
    slug: "camel-quetta-norozi",
    name: "Camel Quetta — Norozi",
    shortDescription: "Broad Balochi-cut Quetta Norozi in camel with a leather sole.",
    description:
      "A Quetta-style Norozi with the broad, sturdy Balochi cut and Quetta's high-lustre finishing tradition, here in a warm camel. Roomy, dependable and refined enough to dress up, it sits between everyday comfort and formal polish.",
    price: 7500,
    currency: "PKR",
    images: [{ src: "", alt: "Camel Quetta Norozi Peshawari chappal with a broad Balochi cut and leather sole, side profile" }],
    collectionSlugs: ["quetta-chappal"],
    style: "Quetta",
    color: "Camel",
    material: "Cow leather",
    sole: "Leather sole",
    sizes: ["7", "8", "9", "10", "11"],
    inStock: true,
    construction: "Broad hand-lasted cow-leather upper with a high-lustre finish on a stitched leather sole.",
    fit: "Roomy Balochi cut — excellent for wider feet. If your feet are narrow, consider sizing down.",
    care: "Buff and condition regularly to keep the lustre; store away from damp.",
  },
  {
    id: "p-011",
    slug: "grey-quetta-suede",
    name: "Grey Quetta — Suede",
    shortDescription: "Broad-cut grey suede Quetta on a cushioned vibram sole.",
    description:
      "The broad Quetta silhouette rendered in soft grey suede on a vibram sole — comfortable, roomy and contemporary. A versatile everyday pair that reads smart-casual with both jeans and lighter shalwar kameez.",
    price: 6900,
    compareAtPrice: 7800,
    currency: "PKR",
    images: [{ src: "", alt: "Grey suede Quetta Peshawari chappal with a broad cut on a vibram sole, three-quarter view" }],
    collectionSlugs: ["quetta-chappal"],
    style: "Quetta",
    color: "Grey",
    material: "Suede",
    sole: "Vibram sole",
    sizes: ["7", "8", "9", "10", "11"],
    inStock: true,
    newArrival: true,
    onSale: true,
    construction: "Broad hand-lasted suede upper on a shock-absorbing vibram sole.",
    fit: "Roomy Balochi cut suited to wider feet.",
    care: "Suede brush and protector spray; keep dry, avoid conditioners.",
  },
  {
    id: "p-012",
    slug: "black-classic-vibram",
    name: "Black Classic Kheri — Vibram",
    shortDescription: "The timeless Kheri silhouette in black on a comfortable vibram sole.",
    description:
      "The Kheri is what most people picture when they hear “Peshawari chappal” — a semi-closed front, crossed leather straps, an adjustable heel buckle and a flat profile. This black pair sits on a cushioned vibram sole for modern comfort. If you are buying your first Peshawari chappal, start here.",
    price: 4500,
    currency: "PKR",
    images: [{ src: "", alt: "Black classic Kheri Peshawari chappal with crossed straps and adjustable heel buckle on a vibram sole, side profile" }],
    collectionSlugs: ["classic-chappal"],
    style: "Classic",
    color: "Black",
    material: "Cow leather",
    sole: "Vibram sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    bestSeller: true,
    construction: "Semi-closed hand-stitched cow-leather upper with crossed straps and an adjustable buckle on a vibram sole.",
    fit: "True to size; the adjustable heel strap fine-tunes the fit.",
    care: "Wipe clean, condition the leather monthly, keep the sole dry for grip.",
  },
  {
    id: "p-013",
    slug: "brown-classic-kheri",
    name: "Brown Classic Kheri",
    shortDescription: "Traditional brown Kheri on a hard-wearing tyre sole.",
    description:
      "The classic Kheri in traditional brown on a recycled tyre sole — versatile enough for casual wear, light formal occasions and daily use alike. The crossed-strap construction distributes weight evenly and the leather softens beautifully over the first few weeks.",
    price: 4200,
    currency: "PKR",
    images: [{ src: "", alt: "Brown classic Kheri Peshawari chappal with crossed straps on a tyre sole, top view" }],
    collectionSlugs: ["classic-chappal"],
    style: "Classic",
    color: "Brown",
    material: "Cow leather",
    sole: "Tyre sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    construction: "Semi-closed hand-stitched cow-leather upper with crossed straps on a recycled tyre sole.",
    fit: "True to size; adjustable heel strap for minor tuning.",
    care: "Brush clean and condition periodically; the tyre sole is maintenance-free.",
  },
  {
    id: "p-014",
    slug: "beige-classic-suede",
    name: "Beige Classic Kheri — Suede",
    shortDescription: "Soft beige suede Kheri with a clean, understated finish.",
    description:
      "A soft beige suede Kheri that pairs effortlessly with lighter summer outfits. The understated matte finish keeps it versatile, while the traditional crossed-strap silhouette keeps it grounded. Handmade with the same care as our full leather range.",
    price: 4800,
    currency: "PKR",
    images: [{ src: "", alt: "Beige suede classic Kheri Peshawari chappal with crossed straps, side profile" }],
    collectionSlugs: ["classic-chappal"],
    style: "Classic",
    color: "Beige",
    material: "Suede",
    sole: "Leather sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    newArrival: true,
    construction: "Semi-closed hand-lasted suede upper with crossed straps on a stitched leather sole.",
    fit: "True to size; suede settles in after a few wears.",
    care: "Suede brush and protector spray; keep dry and out of direct heat.",
  },
  {
    id: "p-015",
    slug: "black-norozi-patent",
    name: "Black Patent Norozi",
    shortDescription: "Sharp patent-leather Norozi for weddings and formal functions.",
    description:
      "A wedding-ready Norozi in sharply formal patent leather — maximum finish for a baraat or valima. Fuller front coverage and a mirror-bright surface pair cleanly with embroidered or structured shalwar kameez in deep colours. The same handmade construction as our standard range, dressed for the occasion.",
    price: 9500,
    currency: "PKR",
    images: [{ src: "", alt: "Black patent-leather Norozi Peshawari chappal with a mirror-bright finish, three-quarter view" }],
    collectionSlugs: ["norozi-chappal"],
    style: "Norozi",
    color: "Black",
    material: "Patent leather",
    sole: "Leather sole",
    sizes: ["7", "8", "9", "10", "11"],
    inStock: true,
    featured: true,
    construction: "Hand-lasted patent-leather upper with a stitched leather sole and hand-finished edges.",
    fit: "True to size with a refined formal profile.",
    care: "Wipe with a soft damp cloth and a dedicated patent cleaner; avoid abrasives.",
  },
  {
    id: "p-016",
    slug: "oxblood-kaptaan-formal",
    name: "Oxblood Kaptaan — Formal",
    shortDescription: "Premium oxblood calf-leather Kaptaan on a formal leather sole.",
    description:
      "A premium formal Kaptaan in rich oxblood calf leather on a stitched leather sole. The structured Kaptaan strap meets a dress-shoe finish — a standout pair for formal Eid gatherings and weddings where you want the silhouette to make a statement.",
    price: 9800,
    compareAtPrice: 11500,
    currency: "PKR",
    images: [{ src: "", alt: "Oxblood calf-leather Kaptaan Peshawari chappal on a formal leather sole, side profile" }],
    collectionSlugs: ["kaptaan-chappal"],
    style: "Kaptaan",
    color: "Oxblood",
    material: "Calf leather",
    sole: "Leather sole",
    sizes: ["7", "8", "9", "10", "11"],
    inStock: true,
    onSale: true,
    construction: "Full hand construction in calf leather with a stitched leather sole and burnished strap edges.",
    fit: "True to size; calf leather moulds quickly to the foot.",
    care: "Condition calf leather sparingly and buff to shine; keep away from standing water.",
  },
  {
    id: "p-017",
    slug: "honey-panjedar-woven",
    name: "Honey Panjedar — Woven",
    shortDescription: "Five-panel woven Panjedar in warm honey leather on a cushioned double sole.",
    description:
      "The Panjedar is defined by its front strap — five leather panels interwoven by hand into a basket-weave across the top of the foot. This honey pair sets that craftsmanship on a cushioned double sole: a standout everyday style that shows off the artisan's skill.",
    price: 5300,
    compareAtPrice: 6000,
    currency: "PKR",
    images: [{ src: "", alt: "Honey Panjedar Peshawari chappal with a five-panel woven front strap on a double sole, three-quarter view" }],
    collectionSlugs: ["panjedar-chappal"],
    style: "Panjedar",
    color: "Honey",
    material: "Cow leather",
    sole: "Double sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    bestSeller: true,
    onSale: true,
    construction: "Five hand-woven leather panels across the front, hand-stitched to a lasted cow-leather base on a bonded-and-stitched double sole.",
    fit: "True to size; the woven front has a little give across the top of the foot.",
    care: "Brush dust from the weave and condition the leather periodically; no sole maintenance needed.",
  },
  {
    id: "p-018",
    slug: "brown-panjedar-classic",
    name: "Brown Panjedar — Classic",
    shortDescription: "Classic five-panel woven Panjedar in brown on a rugged tyre sole.",
    description:
      "A brown Panjedar with the traditional five-panel woven front on a hard-wearing recycled tyre sole. Comfortable across the top of the foot and built for daily wear, it pairs the Panjedar's distinctive craftsmanship with everyday durability.",
    price: 5000,
    currency: "PKR",
    images: [{ src: "", alt: "Brown Panjedar Peshawari chappal with a woven front strap on a tyre sole, top view" }],
    collectionSlugs: ["panjedar-chappal"],
    style: "Panjedar",
    color: "Brown",
    material: "Cow leather",
    sole: "Tyre sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    construction: "Hand-woven five-panel cow-leather front on a cut-and-shaped recycled tyre sole.",
    fit: "True to size with a comfortable woven top.",
    care: "Brush the weave clean and condition the leather now and then; the tyre sole is maintenance-free.",
  },
  {
    id: "p-019",
    slug: "black-panjedar-double-sole",
    name: "Black Panjedar — Double Sole",
    shortDescription: "Woven black Panjedar on a bonded double sole for extra cushioning.",
    description:
      "The Panjedar's hand-woven five-panel front in versatile black, set on a cushioned double sole. Smart enough for a kurta and comfortable enough for a long day, it is the most wearable colour in the Panjedar range.",
    price: 5600,
    currency: "PKR",
    images: [{ src: "", alt: "Black Panjedar Peshawari chappal with a five-panel woven front strap on a double sole, side profile" }],
    collectionSlugs: ["panjedar-chappal"],
    style: "Panjedar",
    color: "Black",
    material: "Cow leather",
    sole: "Double sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    newArrival: true,
    construction: "Five hand-woven leather panels on a lasted cow-leather base with a bonded-and-stitched double sole.",
    fit: "True to size; the woven front eases slightly with wear.",
    care: "Brush dust from the weave and condition the leather periodically; keep the sole dry.",
  },
  {
    id: "p-020",
    slug: "black-imran-khan",
    name: "Black Imran Khan Chappal",
    shortDescription: "The classic Imran Khan-style Kaptaan in black on a cushioned double sole.",
    description:
      "The Imran Khan is the Kaptaan design that carried the Peshawari chappal into mainstream Pakistani fashion — a wide, structured front strap with a clean edge and a confident silhouette. This black pair sits on a cushioned double sole, equally at home with formal shalwar kameez for Eid or a casual kurta.",
    price: 6900,
    currency: "PKR",
    images: [{ src: "", alt: "Black Imran Khan-style Kaptaan Peshawari chappal with a wide structured front strap, three-quarter view" }],
    primaryCollectionSlug: "kaptaan-chappal",
    nodeSlug: "imran-khan",
    collectionSlugs: ["kaptaan-chappal", "best-sellers"],
    style: "Kaptaan",
    color: "Black",
    material: "Cow leather",
    sole: "Double sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    bestSeller: true,
    construction: "Hand-lasted cow-leather upper with the signature wide Imran Khan strap on a bonded-and-stitched double sole.",
    fit: "True to size; the wide strap suits medium-to-wide feet especially well.",
    care: "Wipe clean and condition the leather monthly; rotate wear to let the double sole recover.",
  },
  {
    id: "p-021",
    slug: "brown-imran-khan",
    name: "Brown Imran Khan Chappal",
    shortDescription: "Imran Khan-style Kaptaan in rich brown leather on a durable tyre sole.",
    description:
      "The Imran Khan Kaptaan in a versatile brown, set on a hard-wearing recycled tyre sole. The bold, structured strap gives it presence, while the tyre sole makes it a dependable everyday pair with genuine Pashtun heritage in the silhouette.",
    price: 6500,
    currency: "PKR",
    images: [{ src: "", alt: "Brown Imran Khan-style Kaptaan Peshawari chappal on a tyre sole, side profile" }],
    primaryCollectionSlug: "kaptaan-chappal",
    nodeSlug: "imran-khan",
    collectionSlugs: ["kaptaan-chappal"],
    style: "Kaptaan",
    color: "Brown",
    material: "Cow leather",
    sole: "Tyre sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    construction: "Hand-stitched cow-leather upper with the wide Imran Khan strap over a cut-and-shaped recycled tyre sole.",
    fit: "True to size with a generous, structured front.",
    care: "Brush off dust and condition the leather periodically; the tyre sole is maintenance-free.",
  },
  {
    id: "p-022",
    slug: "black-charsadda-gol-t",
    name: "Black Charsadda Gol T",
    shortDescription: "The everyday Charsadda Gol T in black with a rugged tyre sole.",
    description:
      "The Charsadda Gol T in versatile black — a round toe, a T-shaped strap across the front and a thick recycled tyre sole built for rough ground. The most wearable colour in the range, it moulds to your foot over time and simply lasts.",
    price: 3800,
    currency: "PKR",
    images: [{ src: "", alt: "Black Charsadda Gol T Peshawari chappal with a round toe, T-strap and thick tyre sole, top view" }],
    primaryCollectionSlug: "charsadda-chappal",
    nodeSlug: "gol-t",
    collectionSlugs: ["charsadda-chappal"],
    style: "Charsadda",
    color: "Black",
    material: "Cow leather",
    sole: "Tyre sole",
    sizes: ["6", "7", "8", "9", "10", "11"],
    inStock: true,
    construction: "Hand-stitched cow-leather Gol T upper over a thick cut-and-shaped recycled tyre sole.",
    fit: "True to size with a roomy round-toe front. Between sizes, size up.",
    care: "Brush off mud and condition the leather now and then; the tyre sole is maintenance-free.",
  },
];

// ---------------------------------------------------------------------------
// Query helpers — the only surface the UI should import.
// ---------------------------------------------------------------------------

export function getAllProducts(): Product[] {
  return products;
}

export function getAllProductSlugs(): string[] {
  return products.map((p) => p.slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.bestSeller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.onSale);
}

/** The primary Seed slug for a product (explicit, else first membership). */
export function productPrimarySeedSlug(product: Product): string {
  return product.primaryCollectionSlug ?? product.collectionSlugs[0];
}

/** Related products: same Node first, then same style, then fill from the rest. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameNode = product.nodeSlug
    ? products.filter((p) => p.slug !== product.slug && p.nodeSlug === product.nodeSlug)
    : [];
  const nodeSlugs = new Set(sameNode.map((p) => p.slug));
  const sameStyle = products.filter(
    (p) => p.slug !== product.slug && p.style === product.style && !nodeSlugs.has(p.slug),
  );
  const others = products.filter(
    (p) => p.slug !== product.slug && p.style !== product.style,
  );
  const ordered = [...sameNode, ...sameStyle, ...others];
  const seen = new Set<string>();
  return ordered
    .filter((p) => {
      if (seen.has(p.slug)) return false;
      seen.add(p.slug);
      return true;
    })
    .slice(0, limit);
}

/** Lowest and highest live prices in the catalogue — derived, never invented. */
export function getPriceRange(): { min: number; max: number } {
  const prices = products.map((p) => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

// Style -> placeholder image. Swap these for real photography in /public/images.
const STYLE_IMAGE: Record<string, string> = {
  Norozi: "/images/collections/norozi.svg",
  Kaptaan: "/images/collections/kaptaan.svg",
  Charsadda: "/images/collections/charsadda.svg",
  Zalmi: "/images/collections/zalmi.svg",
  Quetta: "/images/collections/quetta.svg",
  Classic: "/images/collections/classic.svg",
  Panjedar: "/images/collections/panjedar.svg",
};

/** Resolve a product's image, falling back to a style-appropriate placeholder. */
export function productImageSrc(product: Product): string {
  return product.images[0]?.src || STYLE_IMAGE[product.style] || "/images/collections/default.svg";
}

const COLOR_HEX: Record<string, string> = {
  Black: "#1c1c1c",
  "Dark Brown": "#3b2412",
  Brown: "#6b4423",
  Tan: "#b08d57",
  Oxblood: "#5c1a1a",
  Olive: "#5b5f3a",
  Mustard: "#c8922b",
  Camel: "#c19a6b",
  Grey: "#8a8a8a",
  Beige: "#d8c3a5",
  Honey: "#c88a3a",
};

export function colorHex(name: string): string {
  return COLOR_HEX[name] ?? "#8a7a5c";
}

/** Distinct colours available across a style, derived from the catalogue. */
export function getStyleColors(style: string): { name: string; hex: string }[] {
  const seen = new Set<string>();
  const out: { name: string; hex: string }[] = [];
  for (const p of products) {
    if (p.style === style && !seen.has(p.color)) {
      seen.add(p.color);
      out.push({ name: p.color, hex: colorHex(p.color) });
    }
  }
  return out;
}

// Seeded review data until real reviews are collected — editable, not random.
const REVIEW_SEED: Record<string, { rating: number; reviewCount: number }> = {
  "black-norozi-leather-sole": { rating: 4.9, reviewCount: 142 },
  "dark-brown-norozi-calf": { rating: 4.8, reviewCount: 64 },
  "black-kaptaan-double-sole": { rating: 4.9, reviewCount: 118 },
  "brown-kaptaan-dotted": { rating: 4.7, reviewCount: 53 },
  "tan-kaptaan-suede": { rating: 4.8, reviewCount: 39 },
  "black-zalmi-modern": { rating: 5.0, reviewCount: 87 },
  "olive-zalmi-lightweight": { rating: 4.7, reviewCount: 31 },
  "mustard-charsadda-gol-t": { rating: 4.9, reviewCount: 96 },
  "brown-charsadda-double-sole": { rating: 4.8, reviewCount: 44 },
  "camel-quetta-norozi": { rating: 4.8, reviewCount: 27 },
  "grey-quetta-suede": { rating: 4.6, reviewCount: 22 },
  "black-classic-vibram": { rating: 4.9, reviewCount: 110 },
  "brown-classic-kheri": { rating: 4.8, reviewCount: 58 },
  "beige-classic-suede": { rating: 4.7, reviewCount: 25 },
  "black-norozi-patent": { rating: 4.9, reviewCount: 41 },
  "oxblood-kaptaan-formal": { rating: 4.8, reviewCount: 33 },
  "honey-panjedar-woven": { rating: 4.8, reviewCount: 47 },
  "brown-panjedar-classic": { rating: 4.7, reviewCount: 29 },
  "black-panjedar-double-sole": { rating: 4.8, reviewCount: 24 },
  "black-imran-khan": { rating: 4.9, reviewCount: 76 },
  "brown-imran-khan": { rating: 4.8, reviewCount: 38 },
  "black-charsadda-gol-t": { rating: 4.8, reviewCount: 34 },
};

export function getProductReviews(product: Product): { rating: number; reviewCount: number } {
  if (product.rating && product.reviewCount) {
    return { rating: product.rating, reviewCount: product.reviewCount };
  }
  return REVIEW_SEED[product.slug] ?? { rating: 4.8, reviewCount: 20 };
}
