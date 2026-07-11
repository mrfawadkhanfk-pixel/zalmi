import Link from "next/link";
import type { Product } from "@/types/product";
import ProductCarousel from "@/components/commerce/ProductCarousel";
import ProductCard from "@/components/commerce/ProductCard";
import SectionHeading from "./SectionHeading";

interface ProductCarouselSectionProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref: string;
  viewAllLabel: string;
  carouselLabel: string;
  tone?: "cream" | "white";
}

export default function ProductCarouselSection({
  eyebrow,
  title,
  subtitle,
  products,
  viewAllHref,
  viewAllLabel,
  carouselLabel,
  tone = "cream",
}: ProductCarouselSectionProps) {
  if (products.length === 0) return null;
  return (
    <section className={`${tone === "cream" ? "bg-[#F2EBD8]" : "bg-white"} py-16 md:py-20`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} align="left" />
          <Link
            href={viewAllHref}
            className="text-sm font-semibold text-[#1B2D1B] transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
          >
            {viewAllLabel} →
          </Link>
        </div>
        <div className="mt-10">
          <ProductCarousel ariaLabel={carouselLabel}>
            {products.map((product) => (
              <li key={product.id} className="w-[70%] shrink-0 snap-start sm:w-[280px]">
                <ProductCard product={product} />
              </li>
            ))}
          </ProductCarousel>
        </div>
      </div>
    </section>
  );
}
