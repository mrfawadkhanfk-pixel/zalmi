import type { Metadata } from "next";
import { getAllProducts } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import MerchandisingTemplate from "@/components/templates/MerchandisingTemplate";

const PATH = routes.collection("ready-to-wear");

export const metadata: Metadata = buildMetadata({
  title: "Ready-to-Wear Peshawari Chappal | In-Stock Handmade Styles",
  description:
    "Handmade Peshawari chappals ready to ship — in-stock styles dispatched within 24–48 hours, with free shipping and cash on delivery across Pakistan.",
  path: PATH,
});

export default function ReadyToWearPage() {
  const products = getAllProducts().filter((p) => p.inStock);
  return (
    <MerchandisingTemplate
      eyebrow="Ready to Ship"
      title="Ready-to-Wear Peshawari Chappals"
      subtitle="In-stock handmade pairs dispatched within 24–48 hours — no wait, delivered across Pakistan with cash on delivery."
      products={products}
      path={PATH}
    />
  );
}
