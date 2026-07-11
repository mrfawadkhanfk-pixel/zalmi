import Link from "next/link";
import type { CollectionNode } from "@/types/collection";
import { getChildNodes, getCollectionBySlug, getProductsForNode } from "@/data/collections";
import { categoryChildBreadcrumbs } from "@/lib/taxonomy";
import { routes } from "@/lib/routes";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import ProductGrid from "@/components/commerce/ProductGrid";
import NodeNavigation from "@/components/collections/NodeNavigation";
import RelatedLinks from "@/components/content/RelatedLinks";
import FAQSection from "@/components/content/FAQSection";
import CallToAction from "@/components/content/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqPageSchema, itemListSchema, nodePageSchema } from "@/lib/structured-data";

export default function NodePageTemplate({ node }: { node: CollectionNode }) {
  const seed = getCollectionBySlug(node.parentSlug);
  const products = getProductsForNode(node);
  const siblings = getChildNodes(node.parentSlug);
  const crumbs = categoryChildBreadcrumbs(node);
  const path = routes.node(node.parentSlug, node.slug);

  const buyingLinks = [
    seed
      ? { href: routes.collection(seed.slug), label: `All ${seed.name} chappals`, description: `Back to the full ${seed.name} collection` }
      : { href: routes.shop(), label: "Shop all chappals", description: "Browse the full range" },
    { href: routes.sizeGuide(), label: "Peshawari chappal size guide", description: "Measure your foot and find the right size" },
    { href: routes.originalCopy(), label: "Original vs copy checklist", description: "How to verify a genuine handmade pair" },
  ];

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero
          eyebrow={seed ? `${seed.name} Chappal` : "Collection"}
          title={node.name}
          subtitle={node.intro}
        />

        <section className="bg-white py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-6">
            <ProductGrid products={products} columns={4} />
            {seed ? (
              <p className="mt-10 text-sm">
                <Link href={routes.collection(seed.slug)} className="font-semibold text-[#C4963B] hover:underline">
                  ← View all {seed.name} chappals
                </Link>
              </p>
            ) : null}
          </div>
        </section>

        <NodeNavigation
          nodes={siblings}
          heading={seed ? `More ${seed.name} designs` : "More designs"}
          currentNodeSlug={node.slug}
        />

        <RelatedLinks heading="Buying help" eyebrow="Before you order" links={buyingLinks} />

        {node.faq && node.faq.length > 0 ? (
          <FAQSection faqs={node.faq} heading={`${node.name} — questions`} />
        ) : null}

        <CallToAction
          heading="Ready to order?"
          body="Free shipping and cash on delivery across Pakistan, dispatched from our own workshop within 24–48 hours."
          primary={{ href: routes.shop(), label: "Shop all chappals" }}
          secondary={seed ? { href: routes.collection(seed.slug), label: `All ${seed.name} styles` } : { href: routes.collections(), label: "Shop by style" }}
        />
      </main>

      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
          nodePageSchema(node, path),
          itemListSchema(products, path),
          faqPageSchema(node.faq ?? []),
        ]}
      />
    </>
  );
}
