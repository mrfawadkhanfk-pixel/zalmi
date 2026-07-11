import type { Collection } from "@/types/collection";
import { getChildNodes, getProductsByCollection, getRelatedCollections } from "@/data/collections";
import { routes } from "@/lib/routes";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import NodeNavigation from "@/components/collections/NodeNavigation";
import PageHero from "@/components/content/PageHero";
import ContentSection from "@/components/content/ContentSection";
import RelatedLinks from "@/components/content/RelatedLinks";
import FAQSection from "@/components/content/FAQSection";
import CallToAction from "@/components/content/CallToAction";
import ProductFilterGrid from "@/components/commerce/ProductFilterGrid";
import JsonLd from "@/components/seo/JsonLd";
import {
  breadcrumbSchema,
  collectionPageSchema,
  faqPageSchema,
  itemListSchema,
} from "@/lib/structured-data";

export default function CollectionPageTemplate({ collection }: { collection: Collection }) {
  const products = getProductsByCollection(collection.slug);
  const related = getRelatedCollections(collection.slug);
  const path = routes.collection(collection.slug);
  const h1 = collection.dynamic ? collection.name : `${collection.name} Chappal`;

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Collections", href: routes.collections() },
    { label: h1, href: path },
  ];

  const childNodes = getChildNodes(collection.slug);

  const relatedLinks = related.map((c) => ({
    href: routes.collection(c.slug),
    label: c.dynamic ? c.name : `${c.name} Chappal`,
    description: c.description,
  }));

  // Linking rule: every collection links to size, price and original-vs-copy.
  const buyingLinks = [
    { href: routes.sizeGuide(), label: "Peshawari chappal size guide", description: "Measure your foot and convert your size" },
    { href: routes.priceGuide(), label: "Price guide", description: "What drives the price of a handmade pair" },
    { href: routes.originalCopy(), label: "Original vs copy checklist", description: "How to verify a genuine handmade chappal" },
  ];

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero eyebrow="Collection" title={h1} subtitle={collection.intro} />

        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-6">
            <ProductFilterGrid products={products} />
          </div>
        </section>

        <NodeNavigation nodes={childNodes} heading={`Shop ${collection.name} by design`} />

        <ContentSection
          tone="cream"
          heading={`What defines the ${collection.name.toLowerCase()} ${collection.dynamic ? "range" : "chappal"}`}
          bullets={collection.characteristics}
          body={[collection.materials]}
        />

        <RelatedLinks heading="Related collections" eyebrow="Keep browsing" links={relatedLinks} />
        <RelatedLinks heading="Buying help" eyebrow="Before you order" links={buyingLinks} />

        <FAQSection faqs={collection.faq} heading={`${collection.name} chappal — questions`} />

        <CallToAction
          heading="Ready to find your pair?"
          body="Free shipping and cash on delivery across Pakistan, dispatched from our own workshop within 24–48 hours."
          primary={{ href: routes.shop(), label: "Shop all chappals" }}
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
