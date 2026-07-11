import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={cn(centered && "text-center")}>
      {eyebrow ? (
        <p className="mb-2 text-xs uppercase tracking-widest text-[#C4963B]">{eyebrow}</p>
      ) : null}
      <h2 className={cn("font-serif text-3xl font-bold md:text-4xl", dark ? "text-white" : "text-[#1B2D1B]")}>
        {title}
      </h2>
      <div className={cn("mt-3 h-0.5 w-12 bg-[#C4963B]", centered && "mx-auto")} />
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-sm leading-relaxed md:text-base",
            dark ? "text-gray-300" : "text-gray-600",
            centered && "mx-auto max-w-2xl",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
