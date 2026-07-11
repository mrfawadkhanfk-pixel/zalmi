import type { Product } from "@/types/product";
import ProductGrid from "./ProductGrid";

interface ProductRecommendationsProps {
  products: Product[];
  heading?: string;
}

export default function ProductRecommendations({
  products,
  heading = "You may also like",
}: ProductRecommendationsProps) {
  if (products.length === 0) return null;
  return (
    <section className="bg-[#F2EBD8] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-8 font-serif text-2xl font-black text-[#1B2D1B] md:text-3xl">{heading}</h2>
        <ProductGrid products={products} columns={4} />
      </div>
    </section>
  );
}
