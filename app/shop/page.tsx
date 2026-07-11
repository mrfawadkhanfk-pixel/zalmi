import type { Metadata } from "next";
import { getAllProducts } from "@/data/products";
import { getAllCollections } from "@/data/collections";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import ProductFilterGrid from "@/components/commerce/ProductFilterGrid";
import CollectionGrid from "@/components/commerce/CollectionGrid";
import CallToAction from "@/components/content/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Buy Peshawari Chappal Online in Pakistan | All Styles",
  description:
    "Shop every handmade Peshawari chappal style — Kaptaan, Norozi, Zalmi, Charsadda, Quetta and classic Kheri — in genuine leather, with free shipping and cash on delivery across Pakistan.",
  path: routes.shop(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Shop", href: routes.shop() },
];

export default function ShopPage() {
  const products = getAllProducts();
  const collections = getAllCollections();

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero
          eyebrow="Shop"
          title="Buy Peshawari Chappal Online in Pakistan"
          subtitle="Every handmade style in one place — filter by style, colour and sole, and order with free nationwide shipping and cash on delivery."
        />

        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-6">
            <ProductFilterGrid products={products} />
          </div>
        </section>

        <section className="bg-[#F2EBD8] py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-8 text-center">
              <p className="mb-2 text-xs uppercase tracking-widest text-[#C4963B]">Shop by style</p>
              <h2 className="font-serif text-2xl font-bold text-[#1B2D1B] md:text-3xl">Browse the collections</h2>
            </div>
            <CollectionGrid collections={collections} />
          </div>
        </section>

        <CallToAction
          heading="Need help choosing?"
          body="Read the buying guide, check your size, or message us on WhatsApp for a personal recommendation."
          primary={{ href: routes.buyingGuide(), label: "Read the buying guide" }}
          secondary={{ href: routes.sizeGuide(), label: "Size guide" }}
        />
      </main>

      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
          itemListSchema(products, routes.shop()),
        ]}
      />
    </>
  );
}
