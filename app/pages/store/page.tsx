import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { site, storeInfo } from "@/lib/site";
import { whatsappLink } from "@/lib/utils";
import CoreSupportPageTemplate from "@/components/templates/CoreSupportPageTemplate";
import ContentSection from "@/components/content/ContentSection";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Peshawari Chappal Store | Location, Hours and Contact",
  description:
    "Contact the Zalmi & Sons Peshawari chappal workshop — order online with free nationwide shipping and cash on delivery, or reach us on WhatsApp, phone and email.",
  path: routes.store(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Store", href: routes.store() },
];

const jsonLd = [
  breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
  localBusinessSchema(), // renders only when a real address is configured
];

const contactMethods = [
  {
    label: "WhatsApp",
    value: "Message us to order or ask a question",
    href: whatsappLink(site.whatsapp, "Assalam o Alaikum! I have a question about your Peshawari chappals."),
    external: true,
  },
  { label: "Phone", value: site.phoneDisplay, href: `tel:${site.phone.replace(/\s/g, "")}`, external: false },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, external: false },
];

export default function StorePage() {
  return (
    <CoreSupportPageTemplate
      crumbs={crumbs}
      hero={{
        eyebrow: "Visit & contact",
        title: "The Zalmi & Sons Store",
        subtitle: "We ship handmade Peshawari chappals from our own workshop to every city in Pakistan — with free delivery and cash on delivery.",
      }}
      cta={{
        heading: "Ready to order?",
        body: "Browse the full range and order online, or message us on WhatsApp and we will help you choose.",
        primary: { href: routes.shop(), label: "Shop all chappals" },
        secondary: { href: routes.contact(), label: "Contact us" },
      }}
      jsonLd={jsonLd}
    >
      <ContentSection
        heading="How to reach us"
        body={[
          `We are an online-first workshop based in Pakistan. Orders are dispatched within ${site.dispatchHours} working hours and delivered in ${site.deliveryDays} working days, with free shipping and cash on delivery nationwide.`,
        ]}
      >
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {contactMethods.map((m) => (
            <a
              key={m.label}
              href={m.href}
              {...(m.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="rounded-2xl border border-[#E2D0B0] bg-white p-6 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
            >
              <h3 className="font-serif text-lg font-bold text-[#1B2D1B]">{m.label}</h3>
              <p className="mt-1 text-sm text-gray-600">{m.value}</p>
            </a>
          ))}
        </div>
      </ContentSection>

      <ContentSection tone="cream" heading="Showroom & opening hours">
        {storeInfo.hasPhysicalStore && storeInfo.streetAddress ? (
          <address className="mt-4 not-italic text-sm leading-relaxed text-gray-700">
            {storeInfo.streetAddress}
            <br />
            {storeInfo.city}
            {storeInfo.region ? `, ${storeInfo.region}` : ""} {storeInfo.postalCode ?? ""}
            <br />
            {storeInfo.country}
            {storeInfo.openingHours ? (
              <span className="mt-4 block">
                {storeInfo.openingHours.map((oh) => (
                  <span key={oh.days} className="block">
                    {oh.days}: {oh.hours}
                  </span>
                ))}
              </span>
            ) : null}
            {storeInfo.mapUrl ? (
              <a href={storeInfo.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-[#C4963B] hover:underline">
                View on the map →
              </a>
            ) : null}
          </address>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-gray-600">
            We currently sell online only. A physical showroom address and opening hours will be listed here once
            our store opens — in the meantime, order online or reach us on WhatsApp, phone or email above.
          </p>
        )}
      </ContentSection>
    </CoreSupportPageTemplate>
  );
}
