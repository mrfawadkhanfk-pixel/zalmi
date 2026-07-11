import Link from "next/link";
import type { Collection } from "@/types/collection";
import { routes } from "@/lib/routes";
import { collectionImageSrc } from "@/data/collections";
import AppImage from "@/components/media/AppImage";

export default function CollectionCard({ collection }: { collection: Collection }) {
  const label = collection.dynamic ? collection.name : `${collection.name} Chappal`;
  return (
    <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={routes.collection(collection.slug)}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
      >
        <AppImage
          src={collectionImageSrc(collection)}
          alt={collection.image.alt}
          ratio="landscape"
          rounded={false}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-1 font-serif text-lg font-bold text-[#1B2D1B] group-hover:text-[#C4963B]">{label}</h3>
          <p className="mb-3 text-sm text-gray-500">{collection.description}</p>
          <span aria-hidden="true" className="mt-auto text-sm font-semibold text-[#C4963B]">
            View collection →
          </span>
        </div>
      </Link>
    </article>
  );
}
