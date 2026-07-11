import type { Metadata } from "next";
import { getAllComparisons } from "@/data/comparisons";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import RelatedLinks from "@/components/content/RelatedLinks";
import CallToAction from "@/components/content/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Peshawari Chappal Comparisons | Styles, Soles and Materials",
  description:
    "Side-by-side Peshawari chappal comparisons — Norozi vs Kaptaan, single vs double sole, leather vs tyre sole, and traditional vs lightweight — to help you choose.",
  path: routes.compare(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Comparisons", href: routes.compare() },
];

export default function CompareHubPage() {
  const links = getAllComparisons().map((c) => ({
    href: routes.comparison(c.slug),
    label: c.name,
    description: c.description,
  }));

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero
          eyebrow="Comparisons"
          title="Peshawari Chappal Comparisons"
          subtitle="Not sure which style, sole or material is right for you? These head-to-head comparisons break down design, comfort, durability and price."
        />
        <RelatedLinks heading="Compare and decide" eyebrow="Head to head" links={links} columns={2} />
        <CallToAction
          heading="Know what you want?"
          body="Browse the full handmade range or read the buying guide for a complete walkthrough."
          primary={{ href: routes.shop(), label: "Shop all chappals" }}
          secondary={{ href: routes.buyingGuide(), label: "Buying guide" }}
        />
      </main>
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href })))} />
    </>
  );
}
