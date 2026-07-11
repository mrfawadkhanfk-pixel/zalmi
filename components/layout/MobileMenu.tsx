"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { PrimaryNavItem } from "@/data/navigation";
import { cn, isActivePath } from "@/lib/utils";

const PANEL_ID = "mobile-menu";
const SHOP_ID = "mobile-shop-section";

export default function MobileMenu({ items }: { items: PrimaryNavItem[] }) {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const pathname = usePathname();

  // Prevent body scrolling while the menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="text-[#1B2D1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {open ? (
        <div
          id={PANEL_ID}
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-[#E2D0B0] bg-[#F2EBD8]"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-7xl px-6 py-2">
            <ul className="divide-y divide-[#E2D0B0]">
              {items.map((item) => {
                if (item.mega) {
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={shopOpen}
                        aria-controls={SHOP_ID}
                        onClick={() => setShopOpen((s) => !s)}
                        className="flex w-full items-center justify-between py-3 text-sm font-semibold text-[#1B2D1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
                      >
                        {item.label}
                        <span aria-hidden="true" className={cn("text-[#C4963B] transition-transform", shopOpen && "rotate-180")}>
                          ⌄
                        </span>
                      </button>
                      {shopOpen ? (
                        <div id={SHOP_ID} className="pb-3">
                          {item.mega.columns.map((col) => (
                            <div key={col.heading} className="mb-3">
                              <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-[#C4963B]">
                                {col.heading}
                              </p>
                              <ul>
                                {col.links.map((link) => {
                                  const active = isActivePath(pathname, link.href);
                                  return (
                                    <li key={link.href}>
                                      <Link
                                        href={link.href}
                                        onClick={close}
                                        aria-current={active ? "page" : undefined}
                                        className={cn(
                                          "block py-2 pl-3 text-sm transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]",
                                          active ? "font-semibold text-[#C4963B]" : "text-gray-600",
                                        )}
                                      >
                                        {link.label}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  );
                }

                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]",
                        active ? "text-[#C4963B]" : "text-[#1B2D1B]",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
