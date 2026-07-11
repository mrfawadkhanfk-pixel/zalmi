import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "dark" | "cream";
  align?: "center" | "left";
  children?: ReactNode;
}

/** Interior-page hero band. The page's single <h1> lives here. */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  tone = "cream",
  align = "left",
  children,
}: PageHeroProps) {
  const dark = tone === "dark";
  return (
    <section className={cn(dark ? "bg-[#1B2D1B]" : "bg-[#F2EBD8]")}>
      <div
        className={cn(
          "mx-auto max-w-4xl px-6 py-14 md:py-16",
          align === "center" && "text-center",
        )}
      >
        {eyebrow ? (
          <p className="mb-3 text-xs uppercase tracking-widest text-[#C4963B]">{eyebrow}</p>
        ) : null}
        <h1
          className={cn(
            "font-serif text-3xl font-black leading-tight md:text-4xl",
            dark ? "text-white" : "text-[#1B2D1B]",
          )}
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            className={cn(
              "mt-4 max-w-2xl text-base leading-relaxed",
              align === "center" && "mx-auto",
              dark ? "text-gray-300" : "text-gray-600",
            )}
          >
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
