import Image from "next/image";
import { cn } from "@/lib/utils";

const ratioClass = {
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
} as const;

interface AppImageProps {
  src: string;
  /** Real, descriptive alt text. Empty string only for decorative images. */
  alt: string;
  ratio?: keyof typeof ratioClass;
  sizes?: string;
  priority?: boolean;
  rounded?: boolean;
  className?: string;
}

/**
 * next/image wrapper. Uses `fill` inside a fixed aspect-ratio box so layout is
 * reserved before load (no CLS). SVG placeholders are served unoptimized;
 * swap the src for a real raster photo and it is optimized automatically.
 */
export default function AppImage({
  src,
  alt,
  ratio = "landscape",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  rounded = true,
  className,
}: AppImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#E2D0B0]",
        ratioClass[ratio],
        rounded && "rounded-2xl",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={src.endsWith(".svg")}
        className="object-cover"
      />
    </div>
  );
}
