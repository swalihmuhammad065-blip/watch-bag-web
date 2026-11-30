"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/Toast";

export default function AddToBag({ slug, name }: { slug: string; name: string }) {
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const { toast } = useToast();

  return (
    <button
      className="w-full min-h-12 px-6 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary-container transition-colors"
      onClick={() => {
        add(slug);
        setAdded(true);
        toast(`${name} added to your bag.`);
      }}
      type="button"
    >
      {added ? "Added to Bag" : "Add to Bag"}
    </button>
  );
}
