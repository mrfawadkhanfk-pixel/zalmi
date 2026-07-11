import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import CoreSupportPageTemplate from "@/components/templates/CoreSupportPageTemplate";
import ContentSection from "@/components/content/ContentSection";
import FeatureGrid from "@/components/content/FeatureGrid";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "How to Buy the Best Peshawari Chappal in Pakistan",
  description:
    "A step-by-step buying guide for Peshawari chappals — choosing the style, leather, sole, colour and size, matching the occasion, and checking authenticity.",
  path: routes.buyingGuide(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Buying Guide", href: routes.buyingGuide() },
];

const steps = [
  { icon: "1", title: "Choose a style", body: "Formal Norozi for weddings and Eid, bold Kaptaan for a statement, rugged Charsadda for daily wear, modern Zalmi for a contemporary look, or the versatile classic Kheri as an all-rounder." },
  { icon: "2", title: "Select the leather", body: "Cow leather is the dependable standard; calf leather is finer and softer for a premium pair; suede is a soft summer option; patent is the sharpest for formal wear." },
  { icon: "3", title: "Select the sole", body: "Tyre for rugged everyday grip, vibram for cushioned all-day comfort on hard surfaces, or leather for a clean formal finish. A double sole adds cushioning and life." },
  { icon: "4", title: "Choose a colour", body: "Black works with white, cream and pastels; brown and camel suit earth tones; dark brown works across almost everything. Keep it neutral with patterned or embroidered outfits." },
  { icon: "5", title: "Get the size right", body: "Measure your foot length and match the size guide. Between sizes, size up — the adjustable heel strap fine-tunes the fit." },
  { icon: "6", title: "Match the occasion", body: "A polished Norozi or Kaptaan for Eid and weddings; a tyre-sole Charsadda or Kheri for everyday. The sole communicates the occasion as much as the leather." },
];

const faqs = [
  { question: "What is the best Peshawari chappal to buy first?", answer: "The classic Kheri. Its semi-closed, crossed-strap silhouette suits casual, light-formal and daily wear equally, which makes it the safest, most versatile first pair." },
  { question: "How do I choose between styles for a wedding?", answer: "Choose a formal style: a patent or high-lustre Norozi, or a formal Kaptaan. Avoid tyre-sole everyday styles at formal functions." },
  { question: "What should I check before ordering?", answer: "Confirm the leather and sole, check the size against the size guide, and run through the original-vs-copy checklist so you know you are buying a genuine handmade pair." },
];

const jsonLd = [
  breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
  faqPageSchema(faqs),
];

export default function BuyingGuidePage() {
  return (
    <CoreSupportPageTemplate
      crumbs={crumbs}
      hero={{
        eyebrow: "Buying help",
        title: "How to Buy the Best Peshawari Chappal",
        subtitle: "Six simple decisions get you to the right pair — style, leather, sole, colour, size and occasion — plus a final authenticity check.",
      }}
      faqs={faqs}
      faqHeading="Buying questions"
      related={{
        heading: "Go deeper before you buy",
        eyebrow: "Related help",
        links: [
          { href: routes.priceGuide(), label: "Price guide", description: "What a genuine pair should cost" },
          { href: routes.sizeGuide(), label: "Size guide", description: "Measure and convert your size" },
          { href: routes.originalCopy(), label: "Original vs copy checklist", description: "Verify authenticity" },
        ],
      }}
      cta={{
        heading: "Start shopping",
        body: "Browse the full handmade range — filter by style, colour and sole to find your pair.",
        primary: { href: routes.shop(), label: "Shop all chappals" },
        secondary: { href: routes.collections(), label: "Shop by style" },
      }}
      jsonLd={jsonLd}
    >
      <ContentSection
        heading="Six steps to the right pair"
        body={["Work through these in order. Each decision narrows the range until you are left with the pair that fits your occasion, outfit and foot."]}
      >
        <div className="mt-8">
          <FeatureGrid items={steps} columns={3} />
        </div>
      </ContentSection>

      <ContentSection
        tone="cream"
        heading="Then check it is the real thing"
        body={[
          "Once you have chosen, run a final authenticity check: genuine leather with a natural grain, hand-stitching you can feel along the strap, a sole that is stitched as well as bonded, and honest pricing from a transparent seller.",
          "Every pair we sell is handmade in genuine leather and quality-checked in our own workshop before it ships.",
        ]}
      />
    </CoreSupportPageTemplate>
  );
}
