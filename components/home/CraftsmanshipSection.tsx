import Link from "next/link";
import AppImage from "@/components/media/AppImage";
import { routes } from "@/lib/routes";

const stats: [string, string][] = [
  ["50k+", "Pairs delivered"],
  ["100%", "Genuine leather"],
  ["4.9★", "Average rating"],
];

export default function CraftsmanshipSection() {
  return (
    <section className="bg-[#1B2D1B]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-20">
        <div className="order-2 md:order-1">
          <AppImage
            src="/images/craftsmanship.svg"
            alt="Master artisan shaping a handmade leather Peshawari chappal over a wooden last"
            ratio="landscape"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="order-1 text-white md:order-2">
          <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-[#C4963B]">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-[#C4963B]" />
            Our Craft
          </p>
          <h2 className="font-serif text-3xl font-black leading-tight md:text-4xl">
            A Craft Passed Down Through Generations
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-gray-300">
            Zalmi &amp; Sons began in 2015 with a single workshop and one belief: a chappal should be cut, stitched
            and finished entirely by hand. Every pair passes through the hands of master artisans who learned the
            craft from their fathers — using only full-grain leather and traditional techniques.
          </p>
          <dl className="mt-8 flex gap-10">
            {stats.map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-serif text-2xl font-bold text-[#C4963B]">{value}</span>
                  <span className="block text-xs text-gray-400">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <Link
            href={routes.guide("heritage")}
            className="mt-8 inline-block rounded border border-[#C4963B] px-6 py-3 text-sm font-semibold text-[#C4963B] transition-colors hover:bg-[#C4963B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Read our full story →
          </Link>
        </div>
      </div>
    </section>
  );
}
