import Link from "next/link";
import { routes } from "@/lib/routes";

export default function FinalCTA() {
  return (
    <section className="bg-[#1B2D1B] py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-3xl font-black text-white md:text-4xl">Ready to Find Your Pair?</h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-300">
          Handmade Peshawari chappals in genuine leather, delivered across Pakistan with free shipping and cash on
          delivery.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={routes.shop()}
            className="rounded bg-[#C4963B] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b3852e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Shop All Chappals
          </Link>
          <Link
            href={routes.collections()}
            className="rounded border border-white px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
          >
            Shop by Style
          </Link>
        </div>
      </div>
    </section>
  );
}
