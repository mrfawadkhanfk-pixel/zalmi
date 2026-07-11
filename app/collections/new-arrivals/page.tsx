import type { Metadata } from "next";
import { getNewArrivals } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import MerchandisingTemplate from "@/components/templates/MerchandisingTemplate";

const PATH = routes.collection("new-arrivals");

export const metadata: Metadata = buildMetadata({
  title: "New Peshawari Chappal Styles | Latest Handmade Arrivals",
  description:
    "The latest handmade Peshawari chappal arrivals — new colours, leathers and seasonal styles, with free shipping and cash on delivery across Pakistan.",
  path: PATH,
});

export default function NewArrivalsPage() {
  return (
    <MerchandisingTemplate
      eyebrow="Just Landed"
      title="New Peshawari Chappal Arrivals"
      subtitle="Fresh colours, leathers and seasonal styles, added as each handmade batch is completed."
      products={getNewArrivals()}
      path={PATH}
    />
  );
}
