import Link from "next/link";
import type { Collection } from "@/types/collection";
import { getCollectionBySlug } from "@/data/collections";
import { routes } from "@/lib/routes";
import CollectionCard from "@/components/commerce/CollectionCard";
import SectionHeading from "./SectionHeading";

const STYLE_ORDER = [
  "norozi-chappal",
  "kaptaan-chappal",
  "charsadda-chappal",
  "zalmi-chappal",
  "quetta-chappal",
  "classic-chappal",
  "panjedar-chappal",
];

export default function ShopByStyle() {
  const styleCollections = STYLE_ORDER.map(getCollectionBySlug).filter(
    (c): c is Collection => Boolean(c),
  );

  return (
    <section className="bg-[#F2EBD8] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="The Collections"
          title="Shop by Style"
          subtitle="Seven handmade styles, each rooted in a region and a purpose. Find the silhouette that fits your occasion and outfit."
        />
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {styleCollections.map((collection) => (
            <li key={collection.slug}>
              <CollectionCard collection={collection} />
            </li>
          ))}
          <li>
            <Link
              href={routes.shop()}
              className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C4963B]/50 bg-white/40 p-6 text-center transition-colors hover:border-[#C4963B] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
            >
              <span className="font-serif text-lg font-bold text-[#1B2D1B]">View All</span>
              <span className="mt-1 text-sm font-semibold text-[#C4963B]">All Peshawari chappals →</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
