import type { Metadata } from "next";
import { getSaleProducts } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import MerchandisingTemplate from "@/components/templates/MerchandisingTemplate";

const PATH = routes.collection("sale");

export const metadata: Metadata = buildMetadata({
  title: "Peshawari Chappal Sale | Discounted Handmade Styles",
  description:
    "Shop discounted handmade Peshawari chappals — genuine leather styles on sale while stocks last, with nationwide cash on delivery.",
  path: PATH,
});

export default function SalePage() {
  return (
    <MerchandisingTemplate
      eyebrow="Limited Time"
      title="Peshawari Chappal Sale"
      subtitle="Genuine handmade pairs at reduced prices — the same leather and construction, at a lower cost while stocks last."
      products={getSaleProducts()}
      path={PATH}
    />
  );
}
