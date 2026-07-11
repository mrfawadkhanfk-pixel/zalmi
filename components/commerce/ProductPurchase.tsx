"use client";
import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/types/product";
import { site } from "@/lib/site";
import { formatPrice, whatsappLink } from "@/lib/utils";
import { routes } from "@/lib/routes";

/**
 * Interactive purchase panel: size selection + order actions.
 *
 * There is no cart/checkout backend yet, so ordering is completed over
 * WhatsApp (the real, working channel). "Add to bag" surfaces guidance without
 * pretending a checkout exists. Keep this the only client component on the page.
 */
export default function ProductPurchase({ product }: { product: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  const message = `Assalam o Alaikum! I'd like to order the ${product.name}${
    size ? ` in size ${size}` : ""
  } (${formatPrice(product.price)}).`;
  const waHref = whatsappLink(site.whatsapp, message);

  return (
    <div className="mt-6">
      <fieldset className="mt-2">
        <legend className="mb-2 text-sm font-semibold text-[#1B2D1B]">Select size</legend>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <label
              key={s}
              className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                size === s
                  ? "border-[#1B2D1B] bg-[#1B2D1B] text-white"
                  : "border-[#E2D0B0] bg-white text-[#1B2D1B] hover:border-[#C4963B]"
              } has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#C4963B]`}
            >
              <input
                type="radio"
                name="size"
                value={s}
                checked={size === s}
                onChange={() => {
                  setSize(s);
                  setNote(null);
                }}
                className="sr-only"
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-3">
        <Link href={routes.sizeGuide()} className="text-sm font-semibold text-[#C4963B] underline-offset-2 hover:underline">
          Not sure of your size? See the size guide
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#1B2D1B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2a4429] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
        >
          Order on WhatsApp
        </a>
        <button
          type="button"
          onClick={() =>
            setNote(
              size
                ? `Great — size ${size} selected. Tap “Order on WhatsApp” or call us to confirm your order with cash on delivery.`
                : "Please choose a size first.",
            )
          }
          className="flex-1 rounded-lg border border-[#1B2D1B] px-6 py-3.5 text-sm font-semibold text-[#1B2D1B] transition-colors hover:bg-[#1B2D1B]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
        >
          Add to bag
        </button>
      </div>

      {note ? (
        <p role="status" className="mt-3 rounded-lg bg-[#F2EBD8] px-4 py-3 text-sm text-[#1B2D1B]">
          {note}
        </p>
      ) : null}
    </div>
  );
}
