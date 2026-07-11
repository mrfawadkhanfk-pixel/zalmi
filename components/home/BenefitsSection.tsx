import FeatureGrid from "@/components/content/FeatureGrid";
import SectionHeading from "./SectionHeading";

const benefits = [
  { icon: "🧵", title: "Handcrafted by artisans", body: "Every pair is cut, lasted and stitched by hand by master artisans in Peshawar." },
  { icon: "🐄", title: "100% original leather", body: "Genuine cow and calf leather — never synthetic or bonded materials." },
  { icon: "🛡️", title: "Built to last", body: "Bonded-and-stitched soles and waxed-thread seams, made to be worn for years." },
  { icon: "🚚", title: "Free shipping & COD", body: "Free delivery to every city in Pakistan, with cash on delivery and easy exchanges." },
];

export default function BenefitsSection() {
  return (
    <section className="bg-[#F2EBD8] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Why Choose Us" title="Made by Hand, Made to Last" />
        <div className="mt-12">
          <FeatureGrid items={benefits} columns={4} />
        </div>
      </div>
    </section>
  );
}
