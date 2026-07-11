import type { Product } from "@/types/product";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import ProductGrid from "@/components/commerce/ProductGrid";
import CallToAction from "@/components/content/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { routes } from "@/lib/routes";
import { breadcrumbSchema, itemListSchema } from "@/lib/structured-data";

/** Transient merchandising collection at /collections/{slug}. */
export default function MerchandisingTemplate({
  eyebrow,
  title,
  subtitle,
  products,
  path,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  products: Product[];
  path: string;
}) {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: title, href: path },
  ];

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-6">
            <ProductGrid products={products} columns={4} />
          </div>
        </section>
        <CallToAction
          heading="Explore every style"
          body="Browse the full range of handmade Peshawari chappals by style family."
          primary={{ href: routes.entityRoot(), label: "Shop all Peshawari chappals" }}
          secondary={{ href: routes.sizeGuide(), label: "Size guide" }}
        />
      </main>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
          itemListSchema(products, path),
        ]}
      />
    </>
  );
}
