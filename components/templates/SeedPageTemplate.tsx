import { getProductsByCollection, getRelatedCollections } from "@/data/collections";
import { getSeedCollection, getChildrenForSeed, seedBreadcrumbs } from "@/lib/taxonomy";
import { routes } from "@/lib/routes";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import ContentSection from "@/components/content/ContentSection";
import RelatedLinks from "@/components/content/RelatedLinks";
import FAQSection from "@/components/content/FAQSection";
import CallToAction from "@/components/content/CallToAction";
import ProductFilterGrid from "@/components/commerce/ProductFilterGrid";
import NodeNavigation from "@/components/collections/NodeNavigation";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  collectionPageSchema,
  faqPageSchema,
  itemListSchema,
} from "@/lib/structured-data";

/** Style-family Seed page at /peshawari-chappal/{seed}. */
export default function SeedPageTemplate({ seed }: { seed: string }) {
  const collection = getSeedCollection(seed);
  if (!collection) return null; // guarded by the route; keeps types happy

  const products = getProductsByCollection(collection.slug);
  const related = getRelatedCollections(collection.slug);
  const children = getChildrenForSeed(seed);
  const path = routes.seed(seed);
  const crumbs = seedBreadcrumbs(seed);
  const h1 = `${collection.name} Peshawari Chappal`;

  const relatedLinks = related.map((c) => ({
    href: routes.collection(c.slug),
    label: c.dynamic ? c.name : `${c.name} Chappal`,
    description: c.description,
  }));

  // Every Seed links to size, price and authenticity guidance.
  const buyingLinks = [
    { href: routes.sizeGuide(), label: "Peshawari chappal size guide", description: "Measure your foot and find the right size" },
    { href: routes.priceGuide(), label: "Price guide", description: "What drives the price of a handmade pair" },
    { href: routes.originalCopy(), label: "Original vs copy checklist", description: "How to verify a genuine handmade chappal" },
  ];

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero eyebrow="Peshawari Chappal" title={h1} subtitle={collection.intro} />

        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-6">
            <ProductFilterGrid products={products} />
          </div>
        </section>

        <NodeNavigation nodes={children} heading={`Shop ${collection.name} by design`} />

        <ContentSection
          tone="cream"
          heading={`What defines the ${collection.name.toLowerCase()} chappal`}
          bullets={collection.characteristics}
          body={[collection.materials]}
        />

        <RelatedLinks heading="Related styles" eyebrow="Keep browsing" links={relatedLinks} />
        <RelatedLinks heading="Buying help" eyebrow="Before you order" links={buyingLinks} />

        <FAQSection faqs={collection.faq} heading={`${collection.name} chappal — questions`} />

        <CallToAction
          heading="Ready to find your pair?"
          body="Free shipping and cash on delivery across Pakistan, dispatched from our own workshop within 24–48 hours."
          primary={{ href: routes.entityRoot(), label: "Explore all Peshawari chappals" }}
          secondary={{ href: routes.compare(), label: "Compare the styles" }}
        />
      </main>

      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
          collectionPageSchema(collection, path),
          itemListSchema(products, path),
          faqPageSchema(collection.faq),
        ]}
      />
    </>
  );
}
