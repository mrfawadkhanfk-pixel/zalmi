import Link from "next/link";

export interface RelatedLink {
  href: string;
  label: string;
  description?: string;
}

interface RelatedLinksProps {
  heading?: string;
  eyebrow?: string;
  links: RelatedLink[];
  columns?: 2 | 3;
}

/** Contextual internal links with descriptive anchor text (never "click here"). */
export default function RelatedLinks({
  heading = "Related reading",
  eyebrow,
  links,
  columns = 3,
}: RelatedLinksProps) {
  if (links.length === 0) return null;
  return (
    <section className="bg-[#F2EBD8] py-14 md:py-16">
      <div className="mx-auto max-w-5xl px-6">
        {eyebrow ? (
          <p className="mb-2 text-xs uppercase tracking-widest text-[#C4963B]">{eyebrow}</p>
        ) : null}
        <h2 className="mb-8 font-serif text-2xl font-bold text-[#1B2D1B] md:text-3xl">{heading}</h2>
        <ul className={`grid grid-cols-1 gap-4 ${columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex h-full flex-col rounded-2xl border border-[#E2D0B0] bg-white p-5 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
              >
                <span className="font-serif font-bold text-[#1B2D1B] group-hover:text-[#C4963B]">
                  {link.label}
                </span>
                {link.description ? (
                  <span className="mt-1 text-sm text-gray-500">{link.description}</span>
                ) : null}
                <span aria-hidden="true" className="mt-3 text-sm font-semibold text-[#C4963B]">
                  Read more →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
