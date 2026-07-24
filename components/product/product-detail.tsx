"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  View,
  Store,
  Truck,
  Star,
  Check,
  ShoppingBag,
  ChevronRight,
  Menu,
  Bell,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { SmartImage } from "@/components/smart-image";
import { ArPreview } from "./ar-preview";
import { ApplePayButton } from "@/components/checkout/apple-pay-button";
import { PageTransition } from "@/components/page-transition";
import { useCart } from "@/lib/cart";
import { formatPrice, formatReviews } from "@/lib/format";
import { storeById } from "@/lib/stores";

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { add } = useCart();

  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState<string | undefined>(
    product.sizes ? undefined : undefined,
  );
  const [arOpen, setArOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const stock = product.storeStock[0];
  const store = stock ? storeById(stock.storeId) : undefined;
  const needsSize = !!product.sizes;

  const handleAdd = (thenCheckout = false) => {
    add(product, {
      size,
      colorName: product.colors[colorIdx]?.name,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
    if (thenCheckout) router.push("/checkout");
  };

  return (
    <PageTransition>
      {/* Top bar (transparent over hero) */}
      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between bg-surface/60 px-container-padding py-4 backdrop-blur-md">
        <button
          onClick={() => router.back()}
          aria-label="Back"
          className="flex h-11 w-11 items-center justify-center rounded-full text-primary active:opacity-70"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-headline-lg-mobile font-black tracking-tighter">
          CyberShop
        </h1>
        <button
          aria-label="Notifications"
          className="flex h-11 w-11 items-center justify-center rounded-full text-primary active:opacity-70"
        >
          <Bell size={22} />
        </button>
      </header>

      <main className="pb-40">
        {/* Hero gallery — swipeable via scroll-snap */}
        <section className="relative">
          <div className="flex snap-x snap-mandatory overflow-x-auto no-scrollbar">
            {product.images.map((src, i) => (
              <div
                key={i}
                className="relative h-[70vh] max-h-[680px] w-full flex-none snap-center overflow-hidden bg-surface-container-lowest"
              >
                <SmartImage
                  src={src}
                  alt={`${product.name} view ${i + 1}`}
                  seed={`${product.id}-${i}`}
                  priority={i === 0}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Gallery dots */}
          {product.images.length > 1 && (
            <div className="absolute bottom-24 left-1/2 flex -translate-x-1/2 gap-1.5">
              {product.images.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === 0 ? "w-5 bg-primary" : "w-1.5 bg-on-surface/40"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Scrim + AR button */}
          <div className="scrim-gradient pointer-events-none absolute inset-x-0 bottom-0 h-40" />
          {product.arEnabled && (
            <div className="absolute inset-x-0 bottom-6 flex justify-center">
              <button
                onClick={() => setArOpen(true)}
                className="flex items-center gap-3 rounded-full glass-panel px-6 py-4 active:scale-95"
              >
                <View size={20} className="text-primary" />
                <span className="text-label-caps uppercase text-on-surface">
                  View in your space (AR)
                </span>
              </button>
            </div>
          )}
        </section>

        {/* Details */}
        <section className="px-container-padding pt-stack-lg">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-display-xl">{product.name}</h2>
              <p className="mt-1 text-label-caps uppercase text-on-surface-variant">
                {product.brand} / {product.category}
              </p>
            </div>
            <p className="text-headline-lg tabular-nums text-primary">
              {formatPrice(product.price)}
            </p>
          </div>

          <div className="mb-6 flex items-center gap-2 text-tertiary">
            <Star size={18} fill="currentColor" />
            <span className="text-label-caps text-on-surface">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-label-caps text-on-surface-variant">
              ({formatReviews(product.reviewCount)} reviews)
            </span>
          </div>

          {/* Color swatches */}
          <div className="mb-6">
            <p className="mb-2 text-label-caps uppercase text-on-surface-variant">
              Color — {product.colors[colorIdx]?.name}
            </p>
            <div className="flex gap-2">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => setColorIdx(i)}
                  aria-label={c.name}
                  aria-pressed={i === colorIdx}
                  className={`h-12 w-12 rounded-full border-2 p-1 ${
                    i === colorIdx
                      ? "border-primary-container"
                      : "border-outline-variant"
                  }`}
                >
                  <span
                    className="block h-full w-full rounded-full"
                    style={{ backgroundColor: c.hex }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size selector */}
          {needsSize && (
            <div className="mb-8">
              <p className="mb-2 text-label-caps uppercase text-on-surface-variant">
                Size {size ? `— ${size}` : ""}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes!.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={s === size}
                    className={`flex h-11 min-w-[44px] items-center justify-center rounded-lg border px-3 text-label-caps transition-colors ${
                      s === size
                        ? "border-primary-container bg-primary-container/10 text-primary-container"
                        : "border-outline-variant text-on-surface hover:bg-surface-variant"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Status bento */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {store && stock && (
              <button
                onClick={() => router.push("/in-store")}
                className="flex items-center gap-4 rounded-xl glass-panel p-4 text-left active:scale-[0.99]"
              >
                <span className="rounded-full bg-primary-container/20 p-3">
                  <Store size={22} className="text-primary" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] uppercase tracking-widest text-on-surface-variant">
                    In stock nearby
                  </span>
                  <span className="block truncate text-body-lg font-bold text-on-surface">
                    {store.name} · {store.distanceKm}km · {stock.aisle}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1 text-label-caps text-primary">
                    Navigate in store <ChevronRight size={14} />
                  </span>
                </span>
              </button>
            )}

            <div className="flex items-center gap-4 rounded-xl glass-panel p-4">
              <span className="rounded-full bg-tertiary-container/20 p-3">
                <Truck size={22} className="text-tertiary" />
              </span>
              <span>
                <span className="block text-[10px] uppercase tracking-widest text-on-surface-variant">
                  Express delivery
                </span>
                <span className="block text-body-lg font-bold text-tertiary">
                  Arrives tomorrow
                </span>
              </span>
            </div>
          </div>

          {/* Narrative */}
          <div className="mt-section-gap">
            <h3 className="mb-2 text-title-md">The evolution of speed</h3>
            <p className="text-body-lg leading-relaxed text-on-surface-variant">
              {product.description}
            </p>
          </div>
        </section>
      </main>

      {/* Sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/5 bg-surface-container-lowest/80 px-container-padding pb-24 pt-4 backdrop-blur-2xl">
        {needsSize && !size && (
          <p className="mb-2 text-center text-body-sm text-on-surface-variant">
            Select a size to continue
          </p>
        )}
        <div className="mx-auto flex max-w-screen-md items-center gap-3">
          <button
            onClick={() => handleAdd(false)}
            disabled={needsSize && !size}
            className="flex h-16 flex-1 items-center justify-center gap-2 rounded-xl bg-primary-container text-lg font-bold text-on-primary-container transition-transform active:scale-[0.98] disabled:opacity-40"
            style={{ boxShadow: "0 8px 32px rgba(45,91,255,0.3)" }}
          >
            {added ? <Check size={22} /> : <ShoppingBag size={22} />}
            {added ? "Added" : "Add to bag"}
          </button>
          <ApplePayButton
            compact
            disabled={needsSize && !size}
            onClick={() => handleAdd(true)}
          />
        </div>
      </div>

      <ArPreview
        product={product}
        open={arOpen}
        onClose={() => setArOpen(false)}
      />

      {added && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-44 left-1/2 z-50 -translate-x-1/2 rounded-full bg-surface-container-high px-5 py-2 text-body-sm text-on-surface shadow-lg"
        >
          Added to bag
        </motion.div>
      )}
    </PageTransition>
  );
}
