import type { Metadata } from "next";
import { getBestSellers } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";
import MerchandisingTemplate from "@/components/templates/MerchandisingTemplate";

const PATH = routes.collection("best-sellers");

export const metadata: Metadata = buildMetadata({
  title: "Best Peshawari Chappal in Pakistan | Popular Handmade Styles",
  description:
    "The best-selling handmade Peshawari chappals — the styles buyers across Pakistan choose most, with free shipping and cash on delivery.",
  path: PATH,
});

export default function BestSellersPage() {
  return (
    <MerchandisingTemplate
      eyebrow="Customer Favourites"
      title="Best-Selling Peshawari Chappals"
      subtitle="The handmade styles buyers across Pakistan reach for most — a spread across every style family."
      products={getBestSellers()}
      path={PATH}
    />
  );
}
