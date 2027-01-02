"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "./CartProvider";

export default function AddToCartButton({
  id,
  option,
  productLabel,
  inStock = true,
  variant = "primary",
  className = "",
}: {
  id: string;
  option?: string;
  productLabel?: string;
  inStock?: boolean;
  variant?: "primary" | "outline";
  className?: string;
}) {
  const { add } = useCart();

  return (
    <button
      type="button"
      disabled={!inStock}
      aria-haspopup="dialog"
      aria-label={productLabel && inStock ? `Add to cart: ${productLabel}` : undefined}
      onClick={(e) => {
        // product cards are links — add without navigating
        e.preventDefault();
        e.stopPropagation();
        add(id, 1, option);
      }}
      className={`${variant === "primary" ? "btn-primary" : "btn-outline"} ${className}`}
    >
      {inStock && <ShoppingCart className="h-3.5 w-3.5" />}
      <span>{inStock ? "Add to Cart" : "Sold out"}</span>
    </button>
  );
}
