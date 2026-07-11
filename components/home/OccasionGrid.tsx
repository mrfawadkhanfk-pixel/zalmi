import Link from "next/link";
import AppImage from "@/components/media/AppImage";
import { routes } from "@/lib/routes";
import SectionHeading from "./SectionHeading";

const occasions = [
  {
    name: "Eid",
    img: "/images/occasions/eid.svg",
    alt: "Polished Peshawari chappals styled for Eid",
    desc: "Polished styles for Eid prayers and family visits.",
    href: routes.guide("occasions/eid"),
  },
  {
    name: "Weddings",
    img: "/images/occasions/wedding.svg",
    alt: "Formal patent-leather Peshawari chappals for a wedding",
    desc: "Formal patent and high-lustre pairs for baraat and valima.",
    href: routes.guide("occasions/wedding"),
  },
  {
    name: "Everyday",
    img: "/images/occasions/everyday.svg",
    alt: "Durable everyday Peshawari chappals",
    desc: "Durable, comfortable chappals for daily wear.",
    href: routes.collection("classic-chappal"),
  },
];

export default function OccasionGrid() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="For Every Moment" title="Shop by Occasion" />
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {occasions.map((o) => (
            <li key={o.name}>
              <Link
                href={o.href}
                className="group block overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
              >
                <div className="relative">
                  <AppImage src={o.img} alt={o.alt} ratio="landscape" rounded={false} sizes="(min-width: 640px) 33vw, 100vw" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1B2D1B]/85 via-[#1B2D1B]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-serif text-2xl font-black text-white">{o.name}</h3>
                    <p className="mt-1 text-sm text-gray-200">{o.desc}</p>
                    <span aria-hidden="true" className="mt-2 inline-block text-sm font-semibold text-[#C4963B] transition-colors group-hover:text-white">
                      Shop {o.name} →
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
