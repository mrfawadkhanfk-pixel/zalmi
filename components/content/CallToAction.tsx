import Link from "next/link";
import { cn } from "@/lib/utils";

interface CtaLink {
  href: string;
  label: string;
}

interface CallToActionProps {
  heading: string;
  body?: string;
  primary: CtaLink;
  secondary?: CtaLink;
  tone?: "dark" | "gold";
}

export default function CallToAction({
  heading,
  body,
  primary,
  secondary,
  tone = "dark",
}: CallToActionProps) {
  const dark = tone === "dark";
  return (
    <section className={cn("py-16", dark ? "bg-[#1B2D1B]" : "bg-[#C4963B]")}>
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className={cn("font-serif text-2xl font-black md:text-3xl", dark ? "text-white" : "text-[#1B2D1B]")}>
          {heading}
        </h2>
        {body ? (
          <p className={cn("mx-auto mt-3 max-w-2xl text-sm md:text-base", dark ? "text-gray-300" : "text-[#1B2D1B]/80")}>
            {body}
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={primary.href}
            className={cn(
              "rounded px-7 py-3.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
              dark
                ? "bg-[#C4963B] hover:bg-[#b3852e] focus-visible:outline-white"
                : "bg-[#1B2D1B] hover:bg-[#2a4429] focus-visible:outline-[#1B2D1B]",
            )}
          >
            {primary.label}
          </Link>
          {secondary ? (
            <Link
              href={secondary.href}
              className={cn(
                "rounded border px-7 py-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]",
                dark
                  ? "border-white text-white hover:bg-white/10"
                  : "border-[#1B2D1B] text-[#1B2D1B] hover:bg-[#1B2D1B]/10",
              )}
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
