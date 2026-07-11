import type { ReactNode } from "react";
import type { Crumb, FaqItem } from "@/types/content";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import FAQSection from "@/components/content/FAQSection";
import RelatedLinks, { type RelatedLink } from "@/components/content/RelatedLinks";
import CallToAction from "@/components/content/CallToAction";
import JsonLd from "@/components/seo/JsonLd";

interface CoreSupportPageTemplateProps {
  crumbs: Crumb[];
  hero: { eyebrow?: string; title: string; subtitle?: string };
  children: ReactNode;
  faqs?: FaqItem[];
  faqHeading?: string;
  related?: { heading?: string; eyebrow?: string; links: RelatedLink[] };
  cta?: {
    heading: string;
    body?: string;
    primary: { href: string; label: string };
    secondary?: { href: string; label: string };
  };
  jsonLd?: (Record<string, unknown> | null)[];
}

/** Shell for the /pages/* support pages. Bespoke body goes in `children`. */
export default function CoreSupportPageTemplate({
  crumbs,
  hero,
  children,
  faqs,
  faqHeading = "Frequently asked questions",
  related,
  cta,
  jsonLd,
}: CoreSupportPageTemplateProps) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero eyebrow={hero.eyebrow} title={hero.title} subtitle={hero.subtitle} />
        {children}
        {faqs && faqs.length > 0 ? <FAQSection faqs={faqs} heading={faqHeading} /> : null}
        {related && related.links.length > 0 ? (
          <RelatedLinks heading={related.heading} eyebrow={related.eyebrow} links={related.links} />
        ) : null}
        {cta ? (
          <CallToAction heading={cta.heading} body={cta.body} primary={cta.primary} secondary={cta.secondary} />
        ) : null}
      </main>
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
    </>
  );
}
