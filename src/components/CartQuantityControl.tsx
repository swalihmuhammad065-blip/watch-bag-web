"use client";

import { memo, useState, type MouseEvent } from "react";
import { useCartActions, useCartLine } from "@/lib/cart";
import type { Product } from "@/lib/products";

function CartQuantityControl({
  product,
  className = "",
  compact = false,
  onAdd,
}: {
  product: Pick<Product, "slug" | "name">;
  className?: string;
  compact?: boolean;
  onAdd?: () => void;
}) {
  const { add, setQty, remove } = useCartActions();
  const [pulse, setPulse] = useState(0);
  const line = useCartLine(product.slug);

  function stopClick(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
  }

  function change(event: MouseEvent<HTMLButtonElement>, delta: number) {
    stopClick(event);
    if (!line) return;
    if (delta < 0 && line.qty <= 1) remove(line.key);
    else setQty(line.key, line.qty + delta);
    setPulse((value) => value + 1);
  }

  const base = compact
    ? "h-9 min-w-9 px-2"
    : "flex-1 min-h-11 px-3";
  const visual = "bg-primary text-on-primary font-label-caps uppercase tracking-wider hover:opacity-90 transition-[transform,opacity] active:scale-95";

  if (!line) {
    return (
      <button
        className={`${base} ${visual} ${className}`}
        onClick={(event) => {
          stopClick(event);
          add(product.slug);
          setPulse((value) => value + 1);
          onAdd?.();
        }}
        type="button"
        aria-label={`Add ${product.name} to bag`}
      >
        {compact ? "+" : "Add to Bag"}
      </button>
    );
  }

  return (
    <div
      aria-label={`${product.name}, quantity ${line.qty}`}
      className={`${base} ${visual} flex items-center justify-between gap-2 ${className}`}
      role="group"
    >
      <button aria-label={`Decrease ${product.name} quantity`} className="h-8 w-8 text-base leading-none" onClick={(event) => change(event, -1)} type="button">−</button>
      <span key={`${line.qty}-${pulse}`} className="cart-quantity-pulse min-w-[1ch] text-center text-[11px] tabular-nums">{line.qty}</span>
      <button aria-label={`Increase ${product.name} quantity`} className="h-8 w-8 text-base leading-none" onClick={(event) => change(event, 1)} type="button">+</button>
    </div>
  );
}

export default memo(CartQuantityControl, (previous, next) =>
  previous.product.slug === next.product.slug &&
  previous.product.name === next.product.name &&
  previous.className === next.className &&
  previous.compact === next.compact &&
  previous.onAdd === next.onAdd,
);
