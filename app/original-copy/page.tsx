import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import CoreSupportPageTemplate from "@/components/templates/CoreSupportPageTemplate";
import ContentSection from "@/components/content/ContentSection";
import FeatureGrid from "@/components/content/FeatureGrid";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Original vs Copy Peshawari Chappal | Quality Checklist",
  description:
    "How to tell an original handmade Peshawari chappal from a machine-made copy — leather, stitching, strap and sole construction, finishing, provenance and pricing.",
  path: routes.originalCopy(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Original vs Copy", href: routes.originalCopy() },
];

const checklist = [
  { title: "Genuine vs synthetic leather", body: "Real leather has an uneven natural grain, flexes without cracking, and carries a faint clean leather smell. Stiff, perfectly uniform surfaces with a chemical smell are usually bonded or synthetic." },
  { title: "Stitching quality", body: "Hand-stitching has slight variation in spacing and a thicker waxed cord you can feel along the strap edge. Perfectly even, fine machine stitching lacks that structural strength and character." },
  { title: "Strap construction", body: "On a genuine pair the straps are cut from a single piece of leather, hand-finished and burnished at the edges — not thin, glued-on strips." },
  { title: "Sole attachment", body: "Quality soles are both bonded and stitched to the upper. If the sole is only glued, it will peel — a common giveaway on cheap copies." },
  { title: "Shape and finishing", body: "A handmade chappal is lasted over a form for a clean, symmetrical shape with tidy edges. Copies often look slightly off-shape with rough or uneven finishing." },
  { title: "Seller transparency", body: "Genuine sellers show real photos, name the leather and sole, and explain construction. Vague listings with stock images and no material detail are a warning sign." },
  { title: "Artisan provenance", body: "Ask where and how the pair is made. Original Peshawari chappals come from KPK workshops where the craft is passed down through artisan families." },
  { title: "Pricing warning signs", body: "A genuine handmade leather pair cannot be sold for a fraction of the material and labour cost. Prices that look too good usually mean synthetic uppers and glued soles." },
];

const faqs = [
  { question: "How can I tell if a Peshawari chappal is real leather?", answer: "Bend it gently — real leather flexes without cracking and has an uneven natural grain and a faint leather smell. Synthetic and bonded materials feel stiff and uniform with a chemical odour." },
  { question: "Are machine-made Peshawari chappals bad?", answer: "Not necessarily for occasional use or a tight budget, but they use thinner leather, weaker stitching and often glued soles, so they typically last one to two years versus three to five for a handmade pair." },
  { question: "How do I know a seller is genuine?", answer: "Look for real product photos, a clear description of the leather and sole, honest pricing, and a stated workshop or artisan provenance — as we provide on every product page." },
];

const jsonLd = [
  breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
  faqPageSchema(faqs),
];

export default function OriginalCopyPage() {
  return (
    <CoreSupportPageTemplate
      crumbs={crumbs}
      hero={{
        eyebrow: "Buying help",
        title: "Original vs Copy — Quality Checklist",
        subtitle: "Machine-made copies are sold as handmade every day. Here is how to verify a genuine original Peshawari chappal before you buy.",
      }}
      faqs={faqs}
      faqHeading="Authenticity questions"
      related={{
        heading: "Buy with confidence",
        eyebrow: "Shop originals",
        links: [
          { href: routes.collection("norozi-chappal"), label: "Original Norozi chappals", description: "Genuine leather, hand-finished" },
          { href: routes.collection("classic-chappal"), label: "Classic handmade Kheri", description: "The traditional silhouette" },
          { href: routes.guide("heritage/making"), label: "How a chappal is made", description: "See the handmade process" },
        ],
      }}
      cta={{
        heading: "Shop guaranteed originals",
        body: "Every pair is handmade in genuine leather and quality-checked in our own workshop before dispatch.",
        primary: { href: routes.shop(), label: "Shop original chappals" },
        secondary: { href: routes.guide("care/leather"), label: "Leather care guide" },
      }}
      jsonLd={jsonLd}
    >
      <ContentSection
        heading="The eight-point authenticity checklist"
        body={["Run through these eight checks before buying any Peshawari chappal online. A genuine handmade pair passes all of them."]}
      >
        <div className="mt-8">
          <FeatureGrid items={checklist} columns={2} />
        </div>
      </ContentSection>
    </CoreSupportPageTemplate>
  );
}
