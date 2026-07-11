import { notFound, permanentRedirect } from "next/navigation";
import { getCollectionBySlug, getStyleCollections } from "@/data/collections";
import { routes } from "@/lib/routes";

// Legacy style collections (/collections/{style}-chappal) → 301 to /peshawari-chappal/{seed}.
// Merchandising collections have their own static routes and are not handled here.
export const dynamicParams = false;

export function generateStaticParams() {
  return getStyleCollections().map((c) => ({ collection: c.slug }));
}

export default async function LegacyCollectionRedirect({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const found = getCollectionBySlug(collection);
  if (!found || found.type !== "style") notFound();
  permanentRedirect(routes.collection(collection));
}
