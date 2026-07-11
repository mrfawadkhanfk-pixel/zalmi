import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";

interface PriceProps {
  price: number;
  compareAtPrice?: number;
  className?: string;
  size?: "sm" | "lg";
}

export default function Price({ price, compareAtPrice, className, size = "sm" }: PriceProps) {
  return (
    <span className={cn("flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-bold text-[#1B2D1B]",
          size === "lg" ? "text-2xl" : "text-base",
        )}
      >
        {formatPrice(price)}
      </span>
      {compareAtPrice ? (
        <span
          className={cn(
            "text-gray-400 line-through",
            size === "lg" ? "text-base" : "text-sm",
          )}
        >
          {formatPrice(compareAtPrice)}
        </span>
      ) : null}
    </span>
  );
}
