import type { ProductImage } from "@/types/product";
import AppImage from "@/components/media/AppImage";

/**
 * Product gallery. Renders next/image at a fixed aspect ratio (no layout
 * shift). `fallbackSrc` is a style-appropriate placeholder used until each
 * product has its own photography.
 */
export default function ProductGallery({
  images,
  name,
  fallbackSrc,
}: {
  images: ProductImage[];
  name: string;
  fallbackSrc: string;
}) {
  const primary = images[0];
  return (
    <div className="space-y-3">
      <AppImage
        src={primary?.src || fallbackSrc}
        alt={primary?.alt ?? name}
        ratio="square"
        priority
        sizes="(min-width: 768px) 45vw, 100vw"
      />
      {images.length > 1 ? (
        <ul className="grid grid-cols-4 gap-3">
          {images.slice(0, 4).map((img, i) => (
            <li key={i}>
              <AppImage src={img.src || fallbackSrc} alt={img.alt} ratio="square" sizes="20vw" />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
