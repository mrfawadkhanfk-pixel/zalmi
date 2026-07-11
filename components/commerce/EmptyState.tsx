import Link from "next/link";
import { routes } from "@/lib/routes";

interface EmptyStateProps {
  title?: string;
  message?: string;
}

/** Graceful fallback when a product list resolves to nothing. */
export default function EmptyState({
  title = "No products to show yet",
  message = "This selection is being restocked. Browse the full range in the meantime.",
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-[#E2D0B0] bg-white px-6 py-16 text-center">
      <h3 className="font-serif text-xl font-bold text-[#1B2D1B]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">{message}</p>
      <Link
        href={routes.shop()}
        className="mt-6 inline-block rounded bg-[#1B2D1B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a4429] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
      >
        Shop all chappals
      </Link>
    </div>
  );
}
