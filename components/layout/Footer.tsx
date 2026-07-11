import Link from "next/link";
import { footerColumns } from "@/data/navigation";
import { site } from "@/lib/site";

const socials: { label: string; href: string; initial: string }[] = [
  { label: "Instagram", href: site.socials.instagram, initial: "I" },
  { label: "TikTok", href: site.socials.tiktok, initial: "T" },
  { label: "Facebook", href: site.socials.facebook, initial: "F" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#1B2D1B] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C4963B] font-serif text-sm font-bold text-white">
                Z
              </span>
              <span className="font-serif text-lg font-bold tracking-wide">ZALMI &amp; SONS</span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-gray-400">
              Authentic handcrafted Peshawari chappals, made by master artisans in Pakistan since {site.since}.
              100% genuine leather, built to last.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-gray-400 transition-colors hover:border-[#C4963B] hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
                >
                  <span aria-hidden="true" className="text-xs">{s.initial}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h2 className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-300">{col.heading}</h2>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {col.heading === "Learn" ? (
                <div className="mt-5 space-y-2 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true">✉</span>
                    <a href={`mailto:${site.email}`} className="hover:text-[#C4963B]">{site.email}</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true">📞</span>
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-[#C4963B]">{site.phoneDisplay}</a>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 md:flex-row">
          <p className="text-xs text-gray-500">© {year} {site.name}. Handcrafted with pride in Pakistan.</p>
          <div className="flex items-center gap-2">
            {["COD", "Visa", "Mastercard", "Easypaisa"].map((m) => (
              <span key={m} className="rounded bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-gray-300">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
