import type { Metadata } from "next";
import { getStyleCollections } from "@/data/collections";
import { getFeaturedProducts } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { routes, absoluteUrl } from "@/lib/routes";
import { ENTITY_ROOT } from "@/lib/taxonomy";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import ContentSection from "@/components/content/ContentSection";
import CollectionGrid from "@/components/commerce/CollectionGrid";
import ProductGrid from "@/components/commerce/ProductGrid";
import RelatedLinks from "@/components/content/RelatedLinks";
import CallToAction from "@/components/content/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Peshawari Chappal Pakistan | Shop Original Kheri Online",
  description:
    "Shop original handmade Peshawari chappals (Peshawari Kheri) online in Pakistan — Norozi, Kaptaan, Zalmi, Charsadda, Quetta, classic and Panjedar styles in genuine leather, with free shipping and cash on delivery.",
  path: ENTITY_ROOT,
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Peshawari Chappal", href: ENTITY_ROOT },
];

const guideLinks = [
  { href: routes.sizeGuide(), label: "Size guide", description: "Measure your foot and find the right size" },
  { href: routes.priceGuide(), label: "Price guide", description: "What a genuine handmade pair should cost" },
  { href: routes.originalCopy(), label: "Original vs copy checklist", description: "Verify an authentic handmade chappal" },
  { href: routes.buyingGuide(), label: "Buying guide", description: "Choose the right style, leather and sole" },
];

const merchLinks = [
  { href: routes.collection("best-sellers"), label: "Best sellers", description: "The most popular handmade styles" },
  { href: routes.collection("new-arrivals"), label: "New arrivals", description: "The latest designs and colours" },
  { href: routes.collection("sale"), label: "Sale", description: "Discounted handmade pairs" },
];

export default function EntityRootPage() {
  const seeds = getStyleCollections();
  const featured = getFeaturedProducts();

  const entitySchema = {
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(ENTITY_ROOT)}#collection`,
    name: "Peshawari Chappal",
    description:
      "Original handmade Peshawari chappals (Peshawari Kheri) in genuine leather, across every style family.",
    url: absoluteUrl(ENTITY_ROOT),
    isPartOf: { "@id": absoluteUrl("/#website") },
  };

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero
          eyebrow="Shop · Choose · Order"
          title="Peshawari Chappal Pakistan"
          subtitle="Buy original handmade Peshawari chappals — also known as Peshawari Kheri — Pakistan's most iconic leather footwear, cut and stitched by hand by master artisans. Choose your style family below in genuine cow and calf leather, with honest pricing, free nationwide shipping and cash on delivery."
        />

        <section className="bg-[#F2EBD8] py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-8 font-serif text-2xl font-bold text-[#1B2D1B] md:text-3xl">Shop by style family</h2>
            <CollectionGrid collections={seeds} />
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-8 font-serif text-2xl font-bold text-[#1B2D1B] md:text-3xl">Featured chappals</h2>
            <ProductGrid products={featured} columns={4} />
          </div>
        </section>

        <RelatedLinks heading="Shop the edits" eyebrow="Popular right now" links={merchLinks} />

        <ContentSection
          tone="cream"
          heading="Why buy your Peshawari chappal here"
          bullets={[
            "Handmade by master artisans in Peshawar and Charsadda — never machine-stitched.",
            "Genuine cow and calf leather with tyre, vibram or leather soles.",
            "Honest pricing, free shipping and cash on delivery to every city in Pakistan.",
            "Easy exchange if the size is not right — quality-checked before dispatch.",
          ]}
          body={[
            "Every pair is cut, lasted and stitched by hand and quality-checked before it ships, so what you order is what arrives.",
          ]}
        />

        <RelatedLinks heading="Learn before you buy" eyebrow="Buying help" links={guideLinks} />

        <CallToAction
          heading="Find your pair"
          body="Pick a style family and order online with free nationwide shipping and cash on delivery."
          primary={{ href: routes.collection("best-sellers"), label: "Shop best sellers" }}
          secondary={{ href: routes.guide("types"), label: "Which style suits me?" }}
        />
      </main>

      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
          entitySchema,
          itemListSchema(featured, ENTITY_ROOT),
        ]}
      />
    </>
  );
}
