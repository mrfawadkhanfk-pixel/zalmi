import { cn } from "@/lib/utils";

const ratioClass = {
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
} as const;

interface PlaceholderImageProps {
  /** Real, descriptive alt text — also becomes the accessible name. */
  alt: string;
  ratio?: keyof typeof ratioClass;
  tone?: "light" | "dark";
  rounded?: boolean;
  className?: string;
}

/**
 * Design-system image placeholder used until real photography is added.
 * Reserves aspect ratio (no layout shift) and exposes the alt text as an
 * accessible name. Swap for next/image once files exist in /public.
 */
export default function PlaceholderImage({
  alt,
  ratio = "landscape",
  tone = "light",
  rounded = true,
  className,
}: PlaceholderImageProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        tone === "dark" ? "placeholder-dark" : "placeholder-light",
        ratioClass[ratio],
        rounded && "rounded-2xl",
        "relative flex items-end overflow-hidden p-3",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "text-[9px] uppercase tracking-wider",
          tone === "dark" ? "text-white/25" : "text-[#1B2D1B]/25",
        )}
      >
        {alt}
      </span>
    </div>
  );
}
