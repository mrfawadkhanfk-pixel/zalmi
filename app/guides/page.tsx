import type { Metadata } from "next";
import { getAllGuides } from "@/data/guides";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import RelatedLinks from "@/components/content/RelatedLinks";
import CallToAction from "@/components/content/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Peshawari Chappal Guides | Types, Style, Care and Heritage",
  description:
    "Learn everything about Peshawari chappals — the different types, how to style them, fit and sizing, care and cleaning, craftsmanship and heritage.",
  path: routes.guides(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Guides", href: routes.guides() },
];

export default function GuidesHubPage() {
  const topGuides = getAllGuides().filter((g) => !g.parent);
  const links = topGuides.map((g) => ({
    href: routes.guide(g.slug),
    label: g.name,
    description: g.description,
  }));
  links.push({
    href: routes.compare(),
    label: "Style & sole comparisons",
    description: "Norozi vs Kaptaan, single vs double sole, leather vs tyre and more",
  });

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero
          eyebrow="Learn"
          title="Peshawari Chappal Guides"
          subtitle="Everything you need to choose, wear and care for a handmade Peshawari chappal — from the different styles to fit, care, heritage and craftsmanship."
        />
        <RelatedLinks heading="Browse the guides" eyebrow="Start here" links={links} />
        <CallToAction
          heading="Ready to shop?"
          body="Put the guides into practice and browse the full handmade range."
          primary={{ href: routes.shop(), label: "Shop all chappals" }}
          secondary={{ href: routes.collections(), label: "Shop by style" }}
        />
      </main>
      <JsonLd data={breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href })))} />
    </>
  );
}
