import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
}

const colClass = {
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export default function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  if (products.length === 0) return <EmptyState />;
  return (
    <div className={`grid grid-cols-1 gap-6 ${colClass[columns]}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
