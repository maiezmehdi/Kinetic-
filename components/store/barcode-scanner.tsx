"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { X, Star, Check, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { SmartImage } from "@/components/smart-image";
import { useCart } from "@/lib/cart";
import { formatPrice, formatReviews } from "@/lib/format";

interface BarcodeScannerProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

export function BarcodeScanner({ product, open, onClose }: BarcodeScannerProps) {
  const { add } = useCart();
  const [recognized, setRecognized] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!open) {
      setRecognized(false);
      setAdded(false);
      return;
    }
    if (navigator?.vibrate) navigator.vibrate(40);
    const t = setTimeout(() => {
      setRecognized(true);
      if (navigator?.vibrate) navigator.vibrate([30, 40, 30]);
    }, 1500);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-theme="dark"
          className="fixed inset-0 z-[60] flex flex-col bg-black text-on-surface"
        >
          {/* Mock camera feed */}
          <div className="absolute inset-0">
            <SmartImage
              src={product.images[0]}
              alt=""
              seed={`${product.id}-scan`}
              className="h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          {/* Header */}
          <div className="relative z-20 flex items-center justify-between p-container-padding pt-14">
            <span className="rounded-full glass-panel px-4 py-2 text-label-caps text-on-surface">
              {recognized ? "PRODUCT FOUND" : "SCANNING…"}
            </span>
            <button
              onClick={onClose}
              aria-label="Close scanner"
              className="flex h-11 w-11 items-center justify-center rounded-full glass-panel text-on-surface active:scale-95"
            >
              <X size={22} />
            </button>
          </div>

          {/* Reticle */}
          <div className="pointer-events-none relative z-10 m-auto flex h-64 w-72 items-center justify-center">
            <div className="relative h-full w-full">
              <span className="absolute left-0 top-0 h-10 w-10 rounded-tl-lg border-l-4 border-t-4 border-primary-container" />
              <span className="absolute right-0 top-0 h-10 w-10 rounded-tr-lg border-r-4 border-t-4 border-primary-container" />
              <span className="absolute bottom-0 left-0 h-10 w-10 rounded-bl-lg border-b-4 border-l-4 border-primary-container" />
              <span className="absolute bottom-0 right-0 h-10 w-10 rounded-br-lg border-b-4 border-r-4 border-primary-container" />
              {!recognized && (
                <div className="absolute inset-x-4 overflow-hidden">
                  <div className="scan-line" />
                </div>
              )}
            </div>
          </div>

          {/* Recognized product card slides up */}
          <AnimatePresence>
            {recognized && (
              <motion.div
                initial={{ y: 300, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 300, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="relative z-20 mt-auto p-container-padding pb-14"
              >
                <div className="flex gap-4 rounded-2xl border border-white/10 glass-panel p-4 shadow-2xl">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-container">
                    <SmartImage
                      src={product.images[0]}
                      alt={product.name}
                      seed={product.id}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <h3 className="truncate text-title-md text-on-surface">
                        {product.name}
                      </h3>
                      <div className="mt-1 flex items-center gap-1">
                        <Star size={14} className="text-tertiary" fill="currentColor" />
                        <span className="text-body-sm text-on-surface">
                          {product.rating.toFixed(1)}{" "}
                          <span className="text-on-surface-variant">
                            ({formatReviews(product.reviewCount)})
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-headline-lg-mobile text-primary-container">
                        {formatPrice(product.price)}
                      </span>
                      <span className="rounded border border-primary-container/30 bg-primary-container/20 px-2 py-0.5 text-[10px] text-primary-container">
                        Price Match
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    add(product, { size: product.sizes?.[5], colorName: product.colors[0]?.name });
                    setAdded(true);
                    if (navigator?.vibrate) navigator.vibrate(30);
                  }}
                  className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-primary-container font-bold text-on-primary-container active:scale-[0.98]"
                >
                  {added ? <Check size={20} /> : <ShoppingBag size={20} />}
                  {added ? "Added to bag" : "Add to bag"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
