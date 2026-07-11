import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContentSectionProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  /** Heading level for correct document outline. Defaults to 2. */
  level?: 2 | 3;
  body?: string[];
  bullets?: string[];
  tone?: "cream" | "white" | "dark";
  children?: ReactNode;
  className?: string;
}

const bg = { cream: "bg-[#F2EBD8]", white: "bg-white", dark: "bg-[#1B2D1B]" };

/** Generic titled prose block with consistent spacing and heading styles. */
export default function ContentSection({
  id,
  eyebrow,
  heading,
  level = 2,
  body,
  bullets,
  tone = "white",
  children,
  className,
}: ContentSectionProps) {
  const dark = tone === "dark";
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section id={id} className={cn(bg[tone], "scroll-mt-24 py-14 md:py-16", className)}>
      <div className="mx-auto max-w-4xl px-6">
        {eyebrow ? (
          <p className="mb-2 text-xs uppercase tracking-widest text-[#C4963B]">{eyebrow}</p>
        ) : null}
        {heading ? (
          <Heading
            className={cn(
              "font-serif font-bold text-[#1B2D1B]",
              dark && "text-white",
              level === 2 ? "text-2xl md:text-3xl" : "text-xl",
            )}
          >
            {heading}
          </Heading>
        ) : null}
        {body?.map((p, i) => (
          <p
            key={i}
            className={cn(
              "mt-4 text-sm leading-relaxed md:text-base",
              dark ? "text-gray-300" : "text-gray-600",
            )}
          >
            {p}
          </p>
        ))}
        {bullets?.length ? (
          <ul className="mt-5 space-y-2">
            {bullets.map((b) => (
              <li
                key={b}
                className={cn(
                  "flex items-start gap-2 text-sm md:text-base",
                  dark ? "text-gray-300" : "text-gray-600",
                )}
              >
                <span aria-hidden="true" className="mt-0.5 text-[#C4963B]">
                  →
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {children}
      </div>
    </section>
  );
}
