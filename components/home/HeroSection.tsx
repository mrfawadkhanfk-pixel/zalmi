import Link from "next/link";
import AppImage from "@/components/media/AppImage";
import { routes } from "@/lib/routes";

export default function HeroSection() {
  return (
    <section className="bg-[#1B2D1B]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-20">
        <div className="text-white">
          <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-[#C4963B]">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-[#C4963B]" />
            Handmade in Peshawar
          </p>
          <h1 className="font-serif text-4xl font-black leading-tight md:text-5xl">
            Original Peshawari Chappals, Crafted by Hand
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-gray-300">
            Authentic leather Peshawari chappals made by experienced artisans and delivered across Pakistan.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={routes.shop()}
              className="rounded bg-[#C4963B] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b3852e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Shop All Chappals
            </Link>
            <Link
              href={routes.collection("new-arrivals")}
              className="rounded border border-white px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
            >
              Explore New Arrivals
            </Link>
          </div>
        </div>

        <div className="w-full">
          <AppImage
            src="/images/hero-artisan.svg"
            alt="Artisan hand-stitching a leather Peshawari chappal in a Peshawar workshop"
            ratio="landscape"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
