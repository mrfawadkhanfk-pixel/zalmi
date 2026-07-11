import type { Comparison } from "@/types/content";
import { getProductBySlug } from "@/data/products";
import { getCollectionBySlug } from "@/data/collections";
import type { Product } from "@/types/product";
import { routes } from "@/lib/routes";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import ComparisonTable from "@/components/content/ComparisonTable";
import ContentSection from "@/components/content/ContentSection";
import RelatedLinks from "@/components/content/RelatedLinks";
import FAQSection from "@/components/content/FAQSection";
import CallToAction from "@/components/content/CallToAction";
import ProductGrid from "@/components/commerce/ProductGrid";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export default function ComparisonPageTemplate({ comparison }: { comparison: Comparison }) {
  const path = routes.comparison(comparison.slug);
  const products = comparison.recommendedProductSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));

  const collA = getCollectionBySlug(comparison.optionA.collectionSlug);
  const collB = getCollectionBySlug(comparison.optionB.collectionSlug);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Comparisons", href: routes.compare() },
    { label: comparison.name, href: path },
  ];

  // Linking rule: a comparison links to both compared collections.
  const collectionLinks = [collA, collB]
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({
      href: routes.collection(c.slug),
      label: `Shop ${c.name} chappals`,
      description: c.description,
    }));

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero eyebrow="Comparison" title={comparison.h1} subtitle={comparison.intro} />

        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-4xl px-6">
            <ComparisonTable
              columns={["Feature", comparison.optionA.label, comparison.optionB.label]}
              rows={comparison.rows.map((r) => [r.feature, r.a, r.b])}
              caption={comparison.h1}
            />

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E2D0B0] bg-[#F2EBD8] p-6">
                <h2 className="font-serif text-lg font-bold text-[#1B2D1B]">Best for — {comparison.optionA.label}</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{comparison.bestFor.a}</p>
              </div>
              <div className="rounded-2xl border border-[#E2D0B0] bg-[#F2EBD8] p-6">
                <h2 className="font-serif text-lg font-bold text-[#1B2D1B]">Best for — {comparison.optionB.label}</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{comparison.bestFor.b}</p>
              </div>
            </div>
          </div>
        </section>

        <ContentSection tone="cream" heading="Comfort differences" body={[comparison.comfort]} />
        <ContentSection tone="white" heading="Construction differences" body={[comparison.construction]} />
        <ContentSection tone="cream" heading="What drives the price" body={[comparison.priceFactors]} />

        {products.length > 0 ? (
          <section className="bg-white py-14 md:py-16">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="mb-8 font-serif text-2xl font-bold text-[#1B2D1B] md:text-3xl">Recommended pairs</h2>
              <ProductGrid products={products} columns={4} />
            </div>
          </section>
        ) : null}

        <RelatedLinks heading="Shop both styles" eyebrow="Make your choice" links={collectionLinks} columns={2} />

        <FAQSection faqs={comparison.faq ?? []} heading="Frequently asked questions" />

        <CallToAction
          heading="Still deciding?"
          body="Browse the full range or message us on WhatsApp — we will help you pick the right style, sole and size."
          primary={{ href: routes.shop(), label: "Shop all chappals" }}
          secondary={{ href: routes.compare(), label: "See all comparisons" }}
        />
      </main>

      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
          faqPageSchema(comparison.faq ?? []),
        ]}
      />
    </>
  );
}
