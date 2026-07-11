import Link from "next/link";
import type { Product } from "@/types/product";
import { getCollectionBySlug, getNodeBySlug } from "@/data/collections";
import { getRelatedProducts, productImageSrc, productPrimarySeedSlug } from "@/data/products";
import { routes } from "@/lib/routes";
import { productBreadcrumbs } from "@/lib/taxonomy";
import { site } from "@/lib/site";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ProductGallery from "@/components/commerce/ProductGallery";
import ProductPurchase from "@/components/commerce/ProductPurchase";
import ProductRecommendations from "@/components/commerce/ProductRecommendations";
import Price from "@/components/commerce/Price";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, productSchema } from "@/lib/structured-data";

export default function ProductPageTemplate({ product }: { product: Product }) {
  const seed = getCollectionBySlug(productPrimarySeedSlug(product));
  const node = product.nodeSlug && seed ? getNodeBySlug(seed.slug, product.nodeSlug) : undefined;
  const activeNode = node && node.enabled && node.indexable ? node : undefined;
  const related = getRelatedProducts(product, 4);
  // Canonical 3-level breadcrumb: Home → Peshawari Chappal → Seed → Product.
  const crumbs = productBreadcrumbs(product);

  const specs: [string, string][] = [
    ["Style", `${product.style} Peshawari chappal`],
    ["Colour", product.color],
    ["Leather / material", product.material],
    ["Sole", product.sole],
    ["Construction", product.construction],
    ["Fit", product.fit],
    ["Care", product.care],
  ];

  const delivery = [
    "Free shipping nationwide",
    "Cash on delivery — pay when it arrives",
    `Dispatched within ${site.dispatchHours} working hours`,
    `Delivery in ${site.deliveryDays} working days`,
    `Easy exchange within ${site.exchangeDays} days if the size is wrong`,
  ];

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <ProductGallery images={product.images} name={product.name} fallbackSrc={productImageSrc(product)} />

            <div>
              <p className="text-xs uppercase tracking-widest text-[#C4963B]">{product.style} Chappal</p>
              <h1 className="mt-2 font-serif text-3xl font-black text-[#1B2D1B] md:text-4xl">{product.name}</h1>
              <div className="mt-4">
                <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
              </div>
              <p className={`mt-2 text-sm font-medium ${product.inStock ? "text-[#1B2D1B]" : "text-red-700"}`}>
                {product.inStock ? "In stock — ready to ship" : "Currently out of stock"}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">{product.description}</p>

              <ProductPurchase product={product} />

              <ul className="mt-8 space-y-2 border-t border-[#E2D0B0] pt-6 text-sm text-gray-600">
                {delivery.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-[#C4963B]">✓</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <section className="mt-14 border-t border-[#E2D0B0] pt-10">
            <h2 className="mb-6 font-serif text-2xl font-bold text-[#1B2D1B]">Product details</h2>
            <dl className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
              {specs.map(([term, value]) => (
                <div key={term} className="border-b border-[#E2D0B0] pb-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#C4963B]">{term}</dt>
                  <dd className="mt-1 text-sm text-gray-600">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {activeNode ? (
                <Link href={routes.node(activeNode.parentSlug, activeNode.slug)} className="font-semibold text-[#C4963B] hover:underline">
                  ← More {activeNode.name}
                </Link>
              ) : null}
              {seed ? (
                <Link href={routes.collection(seed.slug)} className="font-semibold text-[#C4963B] hover:underline">
                  All {seed.name} chappals
                </Link>
              ) : null}
              <Link href={routes.sizeGuide()} className="font-semibold text-[#C4963B] hover:underline">
                Size guide
              </Link>
              <Link href={routes.guide("care")} className="font-semibold text-[#C4963B] hover:underline">
                Care guide
              </Link>
            </div>
          </section>
        </div>
      </main>

      <ProductRecommendations products={related} heading={`More ${product.style} styles you may like`} />

      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
          productSchema(product),
        ]}
      />
    </>
  );
}
