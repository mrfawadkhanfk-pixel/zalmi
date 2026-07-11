import Link from "next/link";
import type { Crumb } from "@/types/content";

/** Accessible breadcrumb trail. The final item is the current page. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#E2D0B0] bg-[#F2EBD8]">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-6 py-3 text-xs text-gray-600">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className="font-medium text-[#1B2D1B]">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
                >
                  {item.label}
                </Link>
              )}
              {!isLast ? (
                <span aria-hidden="true" className="text-[#C4963B]">
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
