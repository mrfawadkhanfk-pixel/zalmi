import type { Metadata } from "next";
import Link from "next/link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Zalmi & Sons" },
  robots: { index: false, follow: true },
};

const links = [
  { href: routes.shop(), label: "Shop all chappals" },
  { href: routes.collections(), label: "Shop by style" },
  { href: routes.guides(), label: "Read the guides" },
  { href: routes.contact(), label: "Contact us" },
];

export default function NotFound() {
  return (
    <main className="bg-[#F2EBD8]">
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-widest text-[#C4963B]">404</p>
        <h1 className="mt-3 font-serif text-3xl font-black text-[#1B2D1B] md:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-gray-600">
          The page may have moved or never existed. Try one of these instead — or head back to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={routes.home()}
            className="rounded bg-[#1B2D1B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a4429] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
          >
            Back to homepage
          </Link>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded border border-[#1B2D1B] px-6 py-3 text-sm font-semibold text-[#1B2D1B] transition-colors hover:bg-[#1B2D1B]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
