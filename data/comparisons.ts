import type { Comparison } from "@/types/content";

export const comparisons: Comparison[] = [
  {
    slug: "norozi-kaptaan",
    name: "Norozi vs Kaptaan",
    title: "Norozi vs Kaptaan Chappal | Design, Comfort and Price",
    h1: "Norozi vs Kaptaan Chappal",
    description:
      "Norozi vs Kaptaan Peshawari chappal compared — design, formality, sole, comfort and price to help you pick the right style.",
    intro:
      "The Norozi and the Kaptaan are two of the most popular Peshawari styles, but they pull in different directions: one formal and polished, the other bold and everyday.",
    optionA: { label: "Norozi", collectionSlug: "norozi-chappal" },
    optionB: { label: "Kaptaan", collectionSlug: "kaptaan-chappal" },
    rows: [
      { feature: "Front design", a: "Fuller coverage, high-lustre polished finish", b: "Wide, structured, bold front strap" },
      { feature: "Best for", a: "Eid, weddings and formal shalwar kameez", b: "Everyday and casual wear, dressed up or down" },
      { feature: "Typical sole", a: "Stitched leather sole", b: "Tyre, vibram or double sole" },
      { feature: "Formality", a: "High, especially in black or patent", b: "Medium; smart but versatile" },
      { feature: "Comfort", a: "Refined fit, less cushioning underfoot", b: "Cushioned on vibram or double sole" },
      { feature: "Durability", a: "Leather sole wears faster, resole-friendly", b: "Rugged tyre and double soles last longest" },
      { feature: "Price factor", a: "Finishing and leather sole raise cost", b: "Sole choice and leather grade set the price" },
    ],
    bestFor: {
      a: "Choose the Norozi when you want a formal, polished pair for Eid, weddings and dressy shalwar kameez.",
      b: "Choose the Kaptaan when you want one bold, versatile pair for everyday wear that still looks smart.",
    },
    comfort:
      "The Kaptaan usually wins on all-day comfort because it is built on cushioned vibram or double soles that absorb shock on hard surfaces. The Norozi, on a stitched leather sole, feels refined and firm underfoot and is at its best for occasions rather than long days of walking. Both have a secure fit, and sizing up if you are between sizes keeps either comfortable.",
    construction:
      "Both styles are hand-cut, lasted over a wooden form and stitched with waxed thread. The Norozi is finished to a high lustre and set on a bonded-and-stitched leather sole. The Kaptaan is built for wear on a tyre, vibram or double sole, the last of which stitches two layers together for durability. In both cases, stitched construction means the pair can be resoled rather than thrown away.",
    priceFactors:
      "Price comes down to leather and sole. A Norozi's cost is driven by its high-lustre finishing and leather sole, with patent and calf leather at the top. A Kaptaan's price tracks its sole choice and leather grade, with double soles and premium leathers costing more than a basic tyre-soled pair.",
    recommendedProductSlugs: [
      "black-norozi-leather-sole",
      "black-kaptaan-double-sole",
      "dark-brown-norozi-calf",
      "oxblood-kaptaan-formal",
    ],
    faq: [
      {
        question: "Is the Norozi or Kaptaan more formal?",
        answer:
          "The Norozi is more formal thanks to its high-lustre finish and leather sole, especially in black or patent. The Kaptaan is smart but more versatile across casual and semi-formal wear.",
      },
      {
        question: "Which is more comfortable for all-day wear?",
        answer:
          "The Kaptaan on a vibram or double sole is more cushioned for long days. The Norozi's leather sole is firmer and suits occasions more than heavy walking.",
      },
      {
        question: "Which lasts longer?",
        answer:
          "A Kaptaan on a tyre or double sole is the most hard-wearing. A Norozi's leather sole wears faster but is easily resoled, so both can last for years with care.",
      },
    ],
  },

  {
    slug: "single-double",
    name: "Single vs Double Sole",
    title: "Single Sole vs Double Sole Peshawari Chappal",
    h1: "Single Sole vs Double Sole Chappal",
    description:
      "Single sole vs double sole Peshawari chappal — compare comfort, weight, durability and price to choose the right build.",
    intro:
      "The number of sole layers changes how a chappal feels and lasts. A single sole is lighter and sleeker; a double sole is cushioned and more durable.",
    optionA: { label: "Single sole", collectionSlug: "classic-chappal" },
    optionB: { label: "Double sole", collectionSlug: "kaptaan-chappal" },
    rows: [
      { feature: "Construction", a: "One sole layer", b: "Two bonded and stitched layers" },
      { feature: "Best for", a: "Lighter, sleeker everyday and formal wear", b: "Cushioned, hard-wearing daily use" },
      { feature: "Weight", a: "Lighter and more flexible", b: "Heavier and more substantial" },
      { feature: "Comfort", a: "Closer to the ground, firmer feel", b: "More cushioning and shock absorption" },
      { feature: "Durability", a: "Good, but thinner underfoot", b: "Excellent, built for long life" },
      { feature: "Profile", a: "Low and flat", b: "Raised and sturdy" },
      { feature: "Price factor", a: "Less material, typically lower cost", b: "Extra layer and stitching add cost" },
    ],
    bestFor: {
      a: "Choose a single sole for a lighter, sleeker pair that suits both formal wear and easy everyday use.",
      b: "Choose a double sole when you want maximum cushioning and durability for regular, hard wear.",
    },
    comfort:
      "A double sole is the more cushioned choice: two layers absorb shock and take the sting out of hard urban surfaces, which suits long days on your feet. A single sole keeps you closer to the ground with a firmer, more flexible feel that many prefer for a lighter, more traditional experience. If you walk a lot on concrete, the double sole is the more forgiving option.",
    construction:
      "A single sole is one layer bonded and stitched to the upper for a low, flat profile. A double sole bonds and stitches two layers together, creating a thicker, sturdier base that resists wear far longer. Both rely on stitched construction rather than glue alone, so either can be resoled by a cobbler when the tread eventually wears down.",
    priceFactors:
      "A double sole uses more material and extra stitching, so it usually costs more than an equivalent single-sole pair. Beyond the sole, the leather grade and the style still influence price, so a premium single-sole pair can cost more than a basic double-sole one.",
    recommendedProductSlugs: [
      "black-classic-vibram",
      "black-kaptaan-double-sole",
      "brown-charsadda-double-sole",
    ],
    faq: [
      {
        question: "Is a double sole more comfortable than a single sole?",
        answer:
          "For long days on hard surfaces, yes — two layers add cushioning and shock absorption. A single sole is lighter and firmer, which some prefer for a sleeker, more traditional feel.",
      },
      {
        question: "Does a double sole last longer?",
        answer:
          "Generally yes. The extra bonded and stitched layer resists wear better, making double soles the more durable choice for heavy daily use.",
      },
      {
        question: "Is a single sole too thin for everyday wear?",
        answer:
          "No. A quality single sole is perfectly durable for everyday and formal wear; it simply sits lower and lighter than a double sole and can be resoled when needed.",
      },
    ],
  },

  {
    slug: "leather-tyre",
    name: "Leather vs Tyre Sole",
    title: "Leather Sole vs Tyre Sole Peshawari Chappal",
    h1: "Leather Sole vs Tyre Sole Chappal",
    description:
      "Leather sole vs tyre sole Peshawari chappal — compare formality, grip, durability, maintenance and price to choose.",
    intro:
      "Leather and tyre soles sit at opposite ends of the range: one formal and refined, the other rugged and virtually maintenance-free.",
    optionA: { label: "Leather sole", collectionSlug: "norozi-chappal" },
    optionB: { label: "Tyre sole", collectionSlug: "charsadda-chappal" },
    rows: [
      { feature: "Material", a: "Stitched leather", b: "Recycled truck rubber" },
      { feature: "Best for", a: "Formal wear, Eid and weddings", b: "Rugged everyday and rough terrain" },
      { feature: "Formality", a: "High, clean dress-shoe finish", b: "Casual and utilitarian" },
      { feature: "Grip", a: "Smoother, less grip on wet ground", b: "Strong grip on most surfaces" },
      { feature: "Durability", a: "Wears faster, dislikes water", b: "Very hard-wearing and weather-resistant" },
      { feature: "Maintenance", a: "Needs care; keep dry and resole in time", b: "Virtually maintenance-free" },
      { feature: "Price factor", a: "Refined finish can raise cost", b: "Inexpensive and long-lasting" },
    ],
    bestFor: {
      a: "Choose a leather sole for formal occasions where a clean, polished dress-shoe finish matters most.",
      b: "Choose a tyre sole for everyday, all-weather wear where grip, durability and low upkeep matter most.",
    },
    comfort:
      "A leather sole feels firm and refined, moulding to the foot over time, which suits occasion wear more than long walks. A tyre sole is more rugged and grippy underfoot, giving sure footing on rough or wet ground. Neither is heavily cushioned on its own, so if all-day cushioning is your priority, look to a vibram or double sole instead.",
    construction:
      "A leather sole is bonded and stitched to the upper for a clean, low, formal finish, but it wears faster and should be kept away from prolonged water. A tyre sole, cut from recycled truck rubber, is fitted for maximum grip and toughness and shrugs off rough use and weather. Both are stitched rather than only glued, so a cobbler can resole either when it wears.",
    priceFactors:
      "A tyre sole is inexpensive and long-lasting, keeping the overall price down, which is why rugged everyday styles like the Charsadda are so accessible. A leather sole and the refined finishing that goes with it add cost, so leather-soled formal pairs such as the Norozi tend to sit higher in price.",
    recommendedProductSlugs: [
      "black-norozi-leather-sole",
      "mustard-charsadda-gol-t",
      "brown-charsadda-double-sole",
    ],
    faq: [
      {
        question: "Which sole is more formal, leather or tyre?",
        answer:
          "A leather sole is far more formal, with a clean dress-shoe finish ideal for Eid and weddings. A tyre sole is casual and utilitarian, best for everyday wear.",
      },
      {
        question: "Is a tyre sole more durable than leather?",
        answer:
          "Yes. Recycled truck-rubber tyre soles are very hard-wearing, weather-resistant and virtually maintenance-free, while a leather sole wears faster and dislikes water.",
      },
      {
        question: "Can I wear a leather sole in the rain?",
        answer:
          "It is best avoided. Water softens and wears leather soles faster and offers less grip. For wet conditions, a tyre sole is the safer, grippier choice.",
      },
    ],
  },

  {
    slug: "traditional-lightweight",
    name: "Traditional vs Lightweight",
    title: "Traditional vs Lightweight Peshawari Chappal",
    h1: "Traditional vs Lightweight Chappal",
    description:
      "Traditional vs lightweight Peshawari chappal — compare style, weight, comfort and use to pick a classic or modern pair.",
    intro:
      "Some chappals stay true to the traditional cut; others are reworked for a lighter, more modern feel. Here is how the classic and contemporary approaches compare.",
    optionA: { label: "Traditional", collectionSlug: "classic-chappal" },
    optionB: { label: "Lightweight", collectionSlug: "zalmi-chappal" },
    rows: [
      { feature: "Style", a: "Classic Kheri: semi-closed, crossed straps", b: "Zalmi: contemporary, clean lines, narrow strap" },
      { feature: "Best for", a: "Traditional and semi-formal wear", b: "Smart-casual, jeans and modern outfits" },
      { feature: "Weight", a: "Substantial, grounded feel", b: "Light and easy to wear" },
      { feature: "Sole", a: "Flat traditional profile", b: "Modern lightweight sole" },
      { feature: "Versatility", a: "The oldest, most versatile design", b: "Modern look, pairs well with Western wear" },
      { feature: "Comfort", a: "Adjustable heel buckle, firm feel", b: "Light underfoot, easy all-day wear" },
      { feature: "Price factor", a: "Set by leather and construction", b: "Set by leather and modern soling" },
    ],
    bestFor: {
      a: "Choose the traditional Classic Kheri for a timeless, versatile pair that anchors traditional and semi-formal outfits.",
      b: "Choose the lightweight Zalmi for a modern, easy-wearing pair that works with jeans and smart-casual dressing.",
    },
    comfort:
      "The lightweight Zalmi is the easiest to wear for long, casual days: its modern lightweight sole and narrower strap keep it light underfoot. The traditional Classic Kheri has a firmer, more grounded feel, with an adjustable heel buckle that dials in a secure fit. Both are comfortable once sized correctly; the choice is really about a light modern feel versus a classic, substantial one.",
    construction:
      "The Classic Kheri keeps the traditional build: a semi-closed front with crossed straps and an adjustable heel buckle on a flat profile, hand-stitched throughout. The Zalmi keeps the same hand craftsmanship but pares the strap down and sets it on a modern lightweight sole for a cleaner, contemporary silhouette. Both are stitched and can be resoled.",
    priceFactors:
      "For both styles, price is driven mainly by leather grade and construction quality rather than the look. A premium leather Classic can cost as much as a Zalmi and vice versa, so choose on style and feel first, then pick the leather and sole that fit your budget.",
    recommendedProductSlugs: [
      "black-classic-vibram",
      "olive-zalmi-lightweight",
      "black-zalmi-modern",
      "brown-classic-kheri",
    ],
    faq: [
      {
        question: "What is the difference between traditional and lightweight chappals?",
        answer:
          "The traditional Classic Kheri keeps the semi-closed, crossed-strap design on a flat profile, while the lightweight Zalmi has a narrower strap and a modern lightweight sole for an easier, contemporary feel.",
      },
      {
        question: "Which is better with jeans?",
        answer:
          "The lightweight Zalmi, with its clean lines and modern sole, pairs most naturally with jeans and smart-casual outfits. The Classic Kheri leans more traditional.",
      },
      {
        question: "Is a lightweight chappal less durable?",
        answer:
          "Not necessarily. Durability depends on leather grade and stitched construction, both of which the Zalmi shares with the Classic. A lightweight sole can still be resoled when it wears.",
      },
    ],
  },
];

export function getAllComparisons(): Comparison[] {
  return comparisons;
}

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}

export function getAllComparisonSlugs(): string[] {
  return comparisons.map((c) => c.slug);
}
