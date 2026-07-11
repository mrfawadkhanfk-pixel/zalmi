import { notFound, permanentRedirect } from "next/navigation";
import { getEnabledNodes, getNodeBySlug } from "@/data/collections";
import { routes } from "@/lib/routes";

// Legacy node URLs (/collections/{style}-chappal/{node}) → 301 to /peshawari-chappal/{seed}/{node}.
export const dynamicParams = false;

export function generateStaticParams() {
  return getEnabledNodes().map((node) => ({ collection: node.parentSlug, node: node.slug }));
}

export default async function LegacyNodeRedirect({
  params,
}: {
  params: Promise<{ collection: string; node: string }>;
}) {
  const { collection, node } = await params;
  const found = getNodeBySlug(collection, node);
  if (!found || !found.enabled || found.parentSlug !== collection) notFound();
  permanentRedirect(routes.node(found.parentSlug, found.slug));
}
