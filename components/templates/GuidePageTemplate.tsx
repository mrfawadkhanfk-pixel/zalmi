import Link from "next/link";
import type { Guide } from "@/types/content";
import { getGuideBySlug, getGuideChildren } from "@/data/guides";
import { routes } from "@/lib/routes";
import { slugifyHeading } from "@/lib/utils";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/content/PageHero";
import RelatedLinks from "@/components/content/RelatedLinks";
import FAQSection from "@/components/content/FAQSection";
import CallToAction from "@/components/content/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export default function GuidePageTemplate({ guide }: { guide: Guide }) {
  const path = routes.guide(guide.slug);
  const children = guide.isHub ? getGuideChildren(guide.slug) : [];

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Guides", href: routes.guides() },
  ];
  if (guide.parent) {
    const parent = getGuideBySlug(guide.parent);
    if (parent) crumbs.push({ label: parent.name, href: routes.guide(parent.slug) });
  }
  crumbs.push({ label: guide.name, href: path });

  const sections = guide.sections.map((s, i) => ({ ...s, id: s.id ?? (slugifyHeading(s.heading) || `section-${i}`) }));
  const showToc = sections.length >= 3;

  const collectionLinks = guide.collectionLinks.map((c) => ({
    href: routes.collection(c.slug),
    label: c.label,
  }));

  const relatedGuideLinks = (guide.relatedGuideSlugs ?? [])
    .map((slug) => getGuideBySlug(slug))
    .filter((g): g is Guide => Boolean(g))
    .map((g) => ({ href: routes.guide(g.slug), label: g.name, description: g.description }));

  const childLinks = children.map((g) => ({
    href: routes.guide(g.slug),
    label: g.name,
    description: g.description,
  }));

  return (
    <>
      <Breadcrumbs items={crumbs} />
      <main>
        <PageHero eyebrow="Guide" title={guide.h1} subtitle={guide.intro} />

        <div className="bg-white py-14 md:py-16">
          <article className="mx-auto max-w-3xl px-6">
            {showToc ? (
              <nav aria-label="On this page" className="mb-10 rounded-2xl border border-[#E2D0B0] bg-[#F2EBD8] p-5">
                <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-[#C4963B]">On this page</h2>
                <ul className="space-y-1.5">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="text-sm text-[#1B2D1B] hover:text-[#C4963B]">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            {sections.map((section) => (
              <section key={section.id} id={section.id} className="mb-10 scroll-mt-24">
                <h2 className="mb-4 font-serif text-2xl font-bold text-[#1B2D1B]">{section.heading}</h2>
                {section.body.map((p, i) => (
                  <p key={i} className="mb-4 text-sm leading-relaxed text-gray-600 md:text-base">
                    {p}
                  </p>
                ))}
                {section.subsections?.map((sub) => (
                  <div key={sub.heading} className="mt-6">
                    <h3 className="mb-2 font-serif text-lg font-bold text-[#1B2D1B]">{sub.heading}</h3>
                    {sub.body.map((p, i) => (
                      <p key={i} className="mb-3 text-sm leading-relaxed text-gray-600 md:text-base">
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </section>
            ))}

            {/* Commercial links — every guide sends readers to at least two collections. */}
            <div className="mt-8 rounded-2xl bg-[#1B2D1B] p-6">
              <h2 className="font-serif text-lg font-bold text-white">Shop the styles</h2>
              <ul className="mt-3 flex flex-wrap gap-3">
                {collectionLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block rounded border border-[#C4963B] px-4 py-2 text-sm font-semibold text-[#C4963B] transition-colors hover:bg-[#C4963B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {link.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {childLinks.length > 0 ? (
          <RelatedLinks heading="In this series" eyebrow="Read next" links={childLinks} />
        ) : null}
        {relatedGuideLinks.length > 0 ? (
          <RelatedLinks heading="Related guides" eyebrow="Keep learning" links={relatedGuideLinks} />
        ) : null}

        {guide.faq && guide.faq.length > 0 ? (
          <FAQSection faqs={guide.faq} heading="Frequently asked questions" tone={childLinks.length + relatedGuideLinks.length > 0 ? "white" : "cream"} />
        ) : null}

        {guide.cta ? (
          <CallToAction
            heading={guide.cta.heading}
            body={guide.cta.body}
            primary={{ href: guide.cta.href, label: guide.cta.label }}
            secondary={{ href: routes.shop(), label: "Shop all chappals" }}
          />
        ) : null}
      </main>

      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
          articleSchema(guide, path),
          faqPageSchema(guide.faq ?? []),
        ]}
      />
    </>
  );
}
