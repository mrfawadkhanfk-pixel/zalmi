import Link from "next/link";
import { site } from "@/lib/site";
import { getPrimaryNav } from "@/data/navigation";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";

/**
 * Site header (server component). Renders the static shell — logo and the
 * search / account / cart icons — and delegates the interactive Shop mega menu
 * and mobile menu to two small client components.
 */
export default function Header() {
  const items = getPrimaryNav();

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2D0B0] bg-[#F2EBD8]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B2D1B] font-serif text-sm font-bold text-white">
            Z
          </span>
          <span className="leading-none">
            <span className="block font-serif text-sm font-bold tracking-wide text-[#1B2D1B]">ZALMI &amp; SONS</span>
            <span className="block text-[9px] uppercase tracking-widest text-[#C4963B]">
              Peshawari Heritage · Est. {site.since}
            </span>
          </span>
        </Link>

        {/* Desktop navigation (interactive) */}
        <DesktopNav items={items} />

        {/* Right cluster: icons + mobile trigger */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4 text-[#1B2D1B]">
            <button type="button" aria-label="Search" className="transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path strokeLinecap="round" d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button type="button" aria-label="Account" className="transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
            <button type="button" aria-label="Cart" className="relative transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </button>
          </div>

          <MobileMenu items={items} />
        </div>
      </div>
    </header>
  );
}
