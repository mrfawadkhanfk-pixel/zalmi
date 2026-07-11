import Link from "next/link";
import { routes } from "@/lib/routes";
import SectionHeading from "./SectionHeading";

const guides = [
  { title: "Size Guide", body: "Measure your foot and find the right size.", href: routes.sizeGuide() },
  { title: "Original vs Copy", body: "Spot a genuine handmade pair before you buy.", href: routes.originalCopy() },
  { title: "Types of Chappal", body: "Kheri, Norozi, Kaptaan, Charsadda and more.", href: routes.guide("types") },
  { title: "Buying Guide", body: "Choose the right style, leather and sole.", href: routes.buyingGuide() },
];

export default function GuideCards() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Learn Before You Buy" title="Buy With Confidence" />
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="group flex h-full flex-col rounded-2xl border border-[#E2D0B0] bg-[#F2EBD8] p-5 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
              >
                <h3 className="font-serif font-bold text-[#1B2D1B] group-hover:text-[#C4963B]">{g.title}</h3>
                <p className="mt-1 flex-1 text-sm text-gray-500">{g.body}</p>
                <span aria-hidden="true" className="mt-3 text-sm font-semibold text-[#C4963B]">Read more →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
