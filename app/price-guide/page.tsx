import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { formatPrice } from "@/lib/utils";
import { getPriceRange } from "@/data/products";
import CoreSupportPageTemplate from "@/components/templates/CoreSupportPageTemplate";
import ContentSection from "@/components/content/ContentSection";
import FeatureGrid from "@/components/content/FeatureGrid";
import ComparisonTable from "@/components/content/ComparisonTable";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Peshawari Chappal Price in Pakistan | 2026 Buying Guide",
  description:
    "What a Peshawari chappal costs in Pakistan and why — leather quality, handmade vs factory construction, sole type, single vs double sole, style and custom orders.",
  path: routes.priceGuide(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Price Guide", href: routes.priceGuide() },
];

const factors = [
  { title: "Leather quality", body: "Genuine cow leather is the standard; finer calf leather and formal patent cost more. Bonded or synthetic uppers are cheaper but crack within months — and are not truly handmade." },
  { title: "Handmade vs factory-made", body: "Hand-cutting, lasting and waxed-thread stitching take far longer than machine production, and the materials are better — so a genuine handmade pair costs more but lasts far longer." },
  { title: "Sole material", body: "A recycled tyre sole is economical and rugged; a vibram sole adds cushioning; a stitched leather sole is formal but wears faster. Each changes the price." },
  { title: "Single vs double sole", body: "A double sole — two bonded and stitched layers — adds cushioning and durability, and adds to the cost over a single sole." },
  { title: "Style family", body: "Everyday Charsadda and classic Kheri styles sit lower; formal Norozi and premium Kaptaan styles, with finer leather and finishing, sit higher." },
  { title: "Ready-to-wear vs custom", body: "Stock sizes and colours are priced as listed. Custom colours, sizes or details are made to order and can carry a modest premium for the extra work." },
];

const faqs = [
  { question: "How much does a good Peshawari chappal cost in Pakistan?", answer: "Most buyers find a genuine handmade pair in the mid-range — roughly Rs 5,500 to Rs 7,500 — which covers cow leather on a tyre or vibram sole. Everyday styles start lower and premium calf-leather or patent styles cost more." },
  { question: "Why are handmade chappals more expensive than factory ones?", answer: "They take longer to make and use better leather and stitching. Over two to three years a mid-range handmade pair is better value than replacing cheaper machine-made pairs repeatedly." },
  { question: "Do you charge for delivery?", answer: "No. Shipping is free nationwide and cash on delivery is available, so there is no delivery cost added to the prices shown." },
];

const jsonLd = [
  breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
  faqPageSchema(faqs),
];

export default function PriceGuidePage() {
  const { min, max } = getPriceRange();

  return (
    <CoreSupportPageTemplate
      crumbs={crumbs}
      hero={{
        eyebrow: "Buying help",
        title: "Peshawari Chappal Price in Pakistan",
        subtitle: "What a handmade Peshawari chappal costs, and the six things that move the price up or down.",
      }}
      faqs={faqs}
      faqHeading="Price questions"
      related={{
        heading: "Shop by budget",
        eyebrow: "Put it into practice",
        links: [
          { href: routes.collection("sale"), label: "Sale — discounted handmade pairs", description: "Genuine styles at reduced prices" },
          { href: routes.collection("best-sellers"), label: "Best sellers", description: "Popular mid-range styles" },
          { href: routes.shop(), label: "Shop all chappals", description: "Filter by style, colour and sole" },
        ],
      }}
      cta={{
        heading: "Find your pair",
        body: "Browse the full handmade range with free shipping and cash on delivery nationwide.",
        primary: { href: routes.shop(), label: "Shop all chappals" },
        secondary: { href: routes.buyingGuide(), label: "Read the buying guide" },
      }}
      jsonLd={jsonLd}
    >
      <ContentSection
        heading="What you can expect to pay"
        body={[
          `Our handmade range currently runs from ${formatPrice(min)} to ${formatPrice(max)}, depending on the leather, sole and style. Price tracks materials and labour, not markup — every pair is cut, lasted and stitched by hand.`,
          "The table below groups the range into three practical tiers so you can match a budget to what you actually get.",
        ]}
      >
        <div className="mt-8">
          <ComparisonTable
            columns={["Tier", "What you get", "Typical price"]}
            rows={[
              ["Everyday", "Cow leather, tyre sole, classic and Charsadda styles", `${formatPrice(3500)} – ${formatPrice(4800)}`],
              ["Mid-range", "Cow leather, tyre or vibram sole — Kaptaan, Zalmi, classic Kheri", `${formatPrice(5500)} – ${formatPrice(7500)}`],
              ["Premium", "Calf or patent leather, formal finishing — Norozi and formal Kaptaan", `${formatPrice(8900)}+`],
            ]}
            highlightColumn={1}
            caption="Peshawari chappal price tiers"
          />
        </div>
      </ContentSection>

      <ContentSection tone="cream" heading="The six things that move the price">
        <div className="mt-6">
          <FeatureGrid items={factors} columns={3} />
        </div>
      </ContentSection>
    </CoreSupportPageTemplate>
  );
}
