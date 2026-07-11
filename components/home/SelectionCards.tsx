import Link from "next/link";
import { routes } from "@/lib/routes";
import SectionHeading from "./SectionHeading";

const cards = [
  {
    icon: "👞",
    title: "Choose by Style",
    body: "Norozi, Kaptaan, Charsadda, Zalmi and more — learn which style suits you.",
    href: routes.guide("types"),
    cta: "Explore the styles",
  },
  {
    icon: "🔩",
    title: "Choose by Sole",
    body: "Tyre, vibram or leather — compare soles for comfort, grip and durability.",
    href: routes.comparison("leather-tyre"),
    cta: "Compare the soles",
  },
  {
    icon: "📅",
    title: "Choose by Occasion",
    body: "Eid, weddings or everyday wear — find the right pair for the moment.",
    href: routes.guide("occasions"),
    cta: "Shop by occasion",
  },
];

export default function SelectionCards() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Find Your Pair"
          title="Not Sure Where to Start?"
          subtitle="Pick how you want to choose and we'll point you to the right chappal — the details are one tap away."
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <li key={c.title}>
              <Link
                href={c.href}
                className="group flex h-full flex-col rounded-2xl border border-[#E2D0B0] bg-[#F2EBD8] p-6 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
              >
                <span aria-hidden="true" className="text-3xl">{c.icon}</span>
                <h3 className="mt-3 font-serif text-lg font-bold text-[#1B2D1B] group-hover:text-[#C4963B]">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm text-gray-600">{c.body}</p>
                <span aria-hidden="true" className="mt-4 text-sm font-semibold text-[#C4963B]">{c.cta} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
