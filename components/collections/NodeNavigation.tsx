import Link from "next/link";
import type { CollectionNode } from "@/types/collection";
import { routes } from "@/lib/routes";

/** Renders links to a Seed's enabled child Nodes (or a Node's siblings). */
export default function NodeNavigation({
  nodes,
  heading = "Shop by design",
  currentNodeSlug,
}: {
  nodes: CollectionNode[];
  heading?: string;
  currentNodeSlug?: string;
}) {
  const items = nodes.filter((n) => n.slug !== currentNodeSlug);
  if (items.length === 0) return null;
  return (
    <section className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-6 font-serif text-2xl font-bold text-[#1B2D1B]">{heading}</h2>
        <ul className="flex flex-wrap gap-3">
          {items.map((n) => (
            <li key={n.slug}>
              <Link
                href={routes.node(n.parentSlug, n.slug)}
                className="inline-block rounded-full border border-[#E2D0B0] bg-[#F2EBD8] px-5 py-2.5 text-sm font-semibold text-[#1B2D1B] transition-colors hover:border-[#C4963B] hover:text-[#C4963B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
              >
                {n.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
