import Link from "next/link";
import { getCollectionFromPrice } from "@/data/collections";
import { routes } from "@/lib/routes";
import { formatPrice } from "@/lib/utils";
import ComparisonTable from "@/components/content/ComparisonTable";
import SectionHeading from "./SectionHeading";

const ROWS = [
  { slug: "norozi-chappal", name: "Norozi", bestFor: "Formal — Eid and weddings" },
  { slug: "kaptaan-chappal", name: "Kaptaan", bestFor: "Bold statement, day to formal" },
  { slug: "charsadda-chappal", name: "Charsadda", bestFor: "Rugged everyday wear" },
  { slug: "zalmi-chappal", name: "Zalmi", bestFor: "Modern, lightweight comfort" },
  { slug: "classic-chappal", name: "Classic", bestFor: "Versatile all-rounder and first pair" },
];

export default function StyleComparison() {
  const rows = ROWS.map((r) => {
    const from = getCollectionFromPrice(r.slug);
    return [r.name, r.bestFor, from ? `From ${formatPrice(from)}` : "—"];
  });

  return (
    <section className="bg-[#F2EBD8] py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Find Your Fit"
          title="Compare the Styles"
          subtitle="A quick look at the most popular styles. See the full head-to-head breakdown on our comparison pages."
        />
        <div className="mt-10">
          <ComparisonTable
            columns={["Style", "Best for", "Price"]}
            rows={rows}
            caption="Peshawari chappal styles at a glance"
          />
        </div>
        <div className="mt-6 text-center">
          <Link
            href={routes.compare()}
            className="text-sm font-semibold text-[#C4963B] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
          >
            See the full style &amp; sole comparison →
          </Link>
        </div>
      </div>
    </section>
  );
}
