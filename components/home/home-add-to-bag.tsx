"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/lib/cart";

/** Add-to-bag chip used inside the hero card (which is itself a link). */
export function HomeAddToBag({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        add(product, {
          size: product.sizes?.[5],
          colorName: product.colors[0]?.name,
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 1400);
      }}
      className="flex items-center gap-1 rounded-full bg-white px-4 py-2 text-[10px] tracking-widest text-black transition-all active:scale-95 hover:bg-primary-container hover:text-white"
    >
      {added ? (
        <>
          <Check size={12} /> ADDED
        </>
      ) : (
        "ADD TO BAG"
      )}
    </button>
  );
}
