import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/utils";
import CoreSupportPageTemplate from "@/components/templates/CoreSupportPageTemplate";
import ContentSection from "@/components/content/ContentSection";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact Zalmi & Sons | Peshawari Chappal Help & Orders",
  description:
    "Get in touch with Zalmi & Sons about handmade Peshawari chappal orders, sizing, delivery and exchanges — on WhatsApp, phone or email.",
  path: routes.contact(),
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Contact", href: routes.contact() },
];

const faqs = [
  { question: "How quickly will I get a reply?", answer: "WhatsApp is the fastest way to reach us and usually gets a reply within working hours the same day. Email is answered within one to two working days." },
  { question: "Can I order over WhatsApp?", answer: "Yes. Send us the style, colour and size and we will confirm availability and arrange delivery with cash on delivery." },
  { question: "How do I arrange an exchange?", answer: `Message us within ${site.exchangeDays} days of delivery with your order details. The pair must be unworn and in original condition, and we will arrange the exchange.` },
];

const jsonLd = [
  breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.href }))),
  faqPageSchema(faqs),
];

const methods = [
  {
    label: "WhatsApp",
    description: "Fastest for orders, sizing help and questions.",
    action: "Message on WhatsApp",
    href: whatsappLink(site.whatsapp, "Assalam o Alaikum! I'd like some help with my Peshawari chappal order."),
    external: true,
  },
  {
    label: "Phone",
    description: site.phoneDisplay,
    action: "Call us",
    href: `tel:${site.phone.replace(/\s/g, "")}`,
    external: false,
  },
  {
    label: "Email",
    description: site.email,
    action: "Send an email",
    href: `mailto:${site.email}`,
    external: false,
  },
];

export default function ContactPage() {
  return (
    <CoreSupportPageTemplate
      crumbs={crumbs}
      hero={{
        eyebrow: "We're here to help",
        title: "Contact Zalmi & Sons",
        subtitle: "Questions about a style, your size, delivery or an exchange? Reach us any of these ways — WhatsApp is quickest.",
      }}
      faqs={faqs}
      faqHeading="Contact questions"
      cta={{
        heading: "Prefer to browse first?",
        body: "Explore the full handmade range and order online with free shipping and cash on delivery.",
        primary: { href: routes.shop(), label: "Shop all chappals" },
        secondary: { href: routes.sizeGuide(), label: "Check your size" },
      }}
      jsonLd={jsonLd}
    >
      <ContentSection
        heading="Ways to reach us"
        body={[
          `We reply during working hours and dispatch orders within ${site.dispatchHours} hours. However you get in touch, we can help you choose a style, confirm a size, or arrange delivery and exchanges.`,
        ]}
      >
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {methods.map((m) => (
            <div key={m.label} className="flex flex-col rounded-2xl border border-[#E2D0B0] bg-white p-6">
              <h3 className="font-serif text-lg font-bold text-[#1B2D1B]">{m.label}</h3>
              <p className="mt-1 flex-1 text-sm text-gray-600">{m.description}</p>
              <a
                href={m.href}
                {...(m.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-4 inline-block rounded bg-[#1B2D1B] px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#2a4429] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
              >
                {m.action}
              </a>
            </div>
          ))}
        </div>
      </ContentSection>
    </CoreSupportPageTemplate>
  );
}
