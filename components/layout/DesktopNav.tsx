"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { PrimaryNavItem } from "@/data/navigation";
import { cn, isActivePath } from "@/lib/utils";

const MEGA_ID = "shop-mega-menu";

export default function DesktopNav({ items }: { items: PrimaryNavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const shopRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close on Escape (returning focus to the trigger) and on outside click.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    function onPointerDown(e: MouseEvent) {
      if (shopRef.current && !shopRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  const shopActive = pathname.startsWith("/shop") || pathname.startsWith("/collections");

  return (
    <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
      {items.map((item) => {
        if (item.mega) {
          return (
            <div key={item.label} ref={shopRef} className="relative">
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={open}
                aria-haspopup="true"
                aria-controls={MEGA_ID}
                onClick={() => setOpen((o) => !o)}
                className={cn(
                  "flex items-center gap-1 text-sm text-[#1B2D1B] transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]",
                  (shopActive || open) && "font-semibold text-[#C4963B]",
                )}
              >
                {item.label}
                <svg
                  className={cn("h-3 w-3 transition-transform", open && "rotate-180")}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {open ? (
                <div
                  id={MEGA_ID}
                  aria-label={item.mega.label}
                  className="absolute left-0 top-full z-50 mt-2 grid w-[36rem] max-w-[calc(100vw-3rem)] grid-cols-2 gap-6 rounded-lg border border-[#E2D0B0] bg-white p-6 shadow-xl"
                >
                  {item.mega.columns.map((col) => (
                    <div key={col.heading}>
                      <h2 className="mb-3 text-[11px] font-bold uppercase tracking-widest text-[#C4963B]">
                        {col.heading}
                      </h2>
                      <ul className="space-y-1">
                        {col.links.map((link) => {
                          const active = isActivePath(pathname, link.href);
                          return (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "block rounded px-2 py-1.5 text-sm transition-colors hover:bg-[#F2EBD8] hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]",
                                  active ? "font-semibold text-[#C4963B]" : "text-[#1B2D1B]",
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
            </div>
          );
        }

        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.label}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "text-sm transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]",
              active ? "font-semibold text-[#C4963B]" : "text-[#1B2D1B]",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
