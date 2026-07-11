import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";
import CoreSupportPageTemplate from "@/components/templates/CoreSupportPageTemplate";
import ContentSection from "@/components/content/ContentSection";
import ComparisonTable from "@/components/content/ComparisonTable";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Peshawari Chappal Size Guide | UK, US and EU Sizes",
  description:
    "How to measure your foot and choose the right Peshawari chappal size, with a UK, US and EU conversion table, wide-foot and between-sizes guidance.",
  path: routes.sizeGuide(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Size Guide", href: routes.sizeGuide() },
];

const faqs = [
  { question: "What size should I order if I am between two sizes?", answer: "Size up. Peshawari chappals fit comfortably with a little toe room, and the adjustable heel strap takes up any slack for a secure fit." },
  { question: "Do Peshawari chappals stretch?", answer: "Genuine leather softens and moulds to your foot over the first few wears, so a snug new pair eases slightly. Suede has a little give from the start." },
  { question: `Can I exchange if the size is wrong?`, answer: `Yes. We offer an easy exchange within ${site.exchangeDays} days if the size is not right — the pair must be unworn and in original condition.` },
];

const jsonLd = [
  breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
  faqPageSchema(faqs),
];

export default function SizeGuidePage() {
  return (
    <CoreSupportPageTemplate
      crumbs={crumbs}
      hero={{
        eyebrow: "Buying help",
        title: "Peshawari Chappal Size Guide",
        subtitle: "Measure once, order right. A simple foot measurement plus our conversion table gets you the correct size the first time.",
      }}
      faqs={faqs}
      faqHeading="Sizing questions"
      related={{
        heading: "More on fit",
        eyebrow: "Keep reading",
        links: [
          { href: routes.guide("fit"), label: "Full fit guide", description: "Comfort and foot measurement" },
          { href: routes.guide("fit/wide-feet"), label: "Best fit for wide feet", description: "The roomiest styles" },
          { href: routes.guide("fit/between-sizes"), label: "Choosing between two sizes", description: "Which way to round" },
        ],
      }}
      cta={{
        heading: "Know your size?",
        body: "Browse the full range — every style lists the sizes in stock.",
        primary: { href: routes.shop(), label: "Shop all chappals" },
        secondary: { href: routes.collection("classic-chappal"), label: "Start with the classic Kheri" },
      }}
      jsonLd={jsonLd}
    >
      <ContentSection
        heading="How to measure your foot"
        body={["Peshawari chappals are sized by foot length. Measuring takes a minute and is the most reliable way to choose."]}
        bullets={[
          "Stand on a flat sheet of paper with your heel against a wall.",
          "Mark the tip of your longest toe and measure from the wall to the mark in centimetres.",
          "Measure both feet in the evening (feet are slightly larger later in the day) and use the larger measurement.",
          "Match your measurement to the table below.",
        ]}
      />

      <ContentSection tone="cream" heading="Size conversion table" body={["Conversions are approximate — foot length is the reliable guide. If you fall between two rows, choose the larger size."]}>
        <div className="mt-8">
          <ComparisonTable
            columns={["Foot length", "Zalmi & Sons size", "UK (approx.)", "US (approx.)", "EU (approx.)"]}
            rows={[
              ["Up to 24 cm", "6", "6", "7", "40"],
              ["24.5 – 25.5 cm", "7", "7", "8", "41"],
              ["26 – 27 cm", "8", "8", "9", "42"],
              ["27.5 – 28.5 cm", "9", "9", "10", "43"],
              ["29 – 30 cm", "10", "10", "11", "44"],
              ["30.5 cm and above", "11", "11", "12", "45"],
            ]}
            highlightColumn={1}
            caption="Peshawari chappal size conversion"
          />
        </div>
      </ContentSection>

      <ContentSection
        heading="Wide feet, adjustable straps and between sizes"
        body={[
          "Wide feet: the broad Balochi-cut Quetta and the wide-strap Kaptaan are the most accommodating styles. If your feet are wide, favour these over the trimmer Zalmi cut.",
          "Adjustable strap: quality Peshawari chappals have an adjustable heel strap with a metal buckle, so you can fine-tune the fit and compensate for minor width differences.",
          "Between sizes: always size up. A little toe room is comfortable and correct for this style, and the strap secures the fit.",
        ]}
      />
    </CoreSupportPageTemplate>
  );
}
