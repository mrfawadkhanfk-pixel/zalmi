"use client";
import { useMemo, useState } from "react";
import type { Product } from "@/types/product";
import ProductGrid from "./ProductGrid";

const uniq = (values: string[]) => Array.from(new Set(values)).sort();

/**
 * Client-side faceted grid. Filtering happens in the browser only — it never
 * changes the URL, so no filter combinations become indexable pages.
 */
export default function ProductFilterGrid({ products }: { products: Product[] }) {
  const facets = useMemo(
    () => ({
      styles: uniq(products.map((p) => p.style)),
      colors: uniq(products.map((p) => p.color)),
      soles: uniq(products.map((p) => p.sole)),
    }),
    [products],
  );

  const [style, setStyle] = useState("all");
  const [color, setColor] = useState("all");
  const [sole, setSole] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (style === "all" || p.style === style) &&
        (color === "all" || p.color === color) &&
        (sole === "all" || p.sole === sole) &&
        (!inStockOnly || p.inStock),
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, style, color, sole, inStockOnly, sort]);

  const select = (
    id: string,
    label: string,
    value: string,
    onChange: (v: string) => void,
    options: string[],
  ) => (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-[#E2D0B0] bg-white px-3 py-2 text-sm text-[#1B2D1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
      >
        <option value="all">All</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end gap-4 rounded-2xl border border-[#E2D0B0] bg-white p-5">
        {facets.styles.length > 1 && select("filter-style", "Style", style, setStyle, facets.styles)}
        {select("filter-color", "Color", color, setColor, facets.colors)}
        {select("filter-sole", "Sole", sole, setSole, facets.soles)}
        <div className="flex flex-col">
          <label htmlFor="filter-sort" className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
            Sort
          </label>
          <select
            id="filter-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-[#E2D0B0] bg-white px-3 py-2 text-sm text-[#1B2D1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-[#1B2D1B]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 accent-[#1B2D1B]"
          />
          In stock only
        </label>
        <p aria-live="polite" className="ml-auto text-sm text-gray-500">
          {filtered.length} {filtered.length === 1 ? "style" : "styles"}
        </p>
      </div>

      <ProductGrid products={filtered} columns={4} />
    </div>
  );
}
