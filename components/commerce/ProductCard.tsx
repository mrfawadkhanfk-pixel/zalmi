import Link from "next/link";
import type { Product } from "@/types/product";
import { getProductCanonicalPath } from "@/lib/taxonomy";
import { getProductReviews, getStyleColors, productImageSrc } from "@/data/products";
import AppImage from "@/components/media/AppImage";
import Price from "./Price";

function Stars({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span aria-hidden="true" className="text-[#C4963B]">
      {"★★★★★".slice(0, rounded)}
      <span className="text-[#E2D0B0]">{"★★★★★".slice(rounded)}</span>
    </span>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const badge = product.bestSeller
    ? "Bestseller"
    : product.newArrival
      ? "New"
      : product.featured
        ? "Featured"
        : null;
  const { rating, reviewCount } = getProductReviews(product);
  const colors = getStyleColors(product.style);

  return (
    <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={getProductCanonicalPath(product)}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
      >
        <div className="relative">
          <AppImage
            src={productImageSrc(product)}
            alt={product.images[0]?.alt ?? `${product.name} — handmade Peshawari chappal`}
            ratio="square"
            rounded={false}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 80vw"
          />
          {badge ? (
            <span className="absolute left-3 top-3 rounded bg-[#1B2D1B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              {badge}
            </span>
          ) : null}
          {product.onSale ? (
            <span className="absolute right-3 top-3 rounded bg-[#C4963B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              Sale
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#C4963B]">{product.style}</p>
          <h3 className="mb-1 font-serif text-base font-bold text-[#1B2D1B] group-hover:text-[#C4963B]">
            {product.name}
          </h3>

          <p className="mb-2 flex items-center gap-1.5 text-xs" aria-label={`Rated ${rating} out of 5 from ${reviewCount} reviews`}>
            <Stars rating={rating} />
            <span className="font-semibold text-[#1B2D1B]">{rating.toFixed(1)}</span>
            <span className="text-gray-400">({reviewCount})</span>
          </p>

          {colors.length > 0 ? (
            <ul className="mb-3 flex items-center gap-1.5" aria-label={`Available colours: ${colors.map((c) => c.name).join(", ")}`}>
              {colors.slice(0, 5).map((c) => (
                <li
                  key={c.name}
                  title={c.name}
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </ul>
          ) : null}

          <div className="mt-auto">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} />
            {product.inStock ? (
              <p className="mt-1 text-xs text-gray-400">In stock</p>
            ) : (
              <p className="mt-1 text-xs font-medium text-red-700">Out of stock</p>
            )}
            <span
              aria-hidden="true"
              className="mt-3 block rounded-lg border border-[#1B2D1B] py-2 text-center text-sm font-semibold text-[#1B2D1B] transition-colors group-hover:bg-[#1B2D1B] group-hover:text-white"
            >
              View product
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
