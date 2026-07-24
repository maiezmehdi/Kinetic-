"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import type { Product } from "@/lib/types";
import { SmartImage } from "@/components/smart-image";
import { formatPrice, formatReviews } from "@/lib/format";
import { storeById } from "@/lib/stores";

interface ProductCardProps {
  product: Product;
  reason?: string;
  index?: number;
}

export function ProductCard({ product, reason, index = 0 }: ProductCardProps) {
  const stock = product.storeStock[0];
  const store = stock ? storeById(stock.storeId) : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.4) }}
    >
      <Link
        href={`/product/${product.id}`}
        className="group block overflow-hidden rounded-2xl glass-card transition-transform duration-300 active:scale-[0.98]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            seed={product.id}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="scrim-gradient pointer-events-none absolute inset-0" />
          {store && (
            <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-surface-container-highest/80 px-2.5 py-1 text-[10px] tracking-wide text-on-surface backdrop-blur-md">
              <MapPin size={12} className="text-primary" />
              {store.distanceKm}km away
            </div>
          )}
        </div>

        <div className="space-y-1.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-title-md text-on-surface">
                {product.name}
              </h3>
              <p className="truncate text-body-sm text-on-surface-variant">
                {product.brand}
              </p>
            </div>
            <p className="shrink-0 text-title-md font-semibold tabular-nums text-primary">
              {formatPrice(product.price)}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <span className="flex items-center gap-1 text-tertiary">
              <Star size={15} fill="currentColor" />
              <span className="text-label-caps">
                {product.rating.toFixed(1)} ({formatReviews(product.reviewCount)})
              </span>
            </span>
          </div>

          {reason && (
            <p className="pt-1 text-body-sm italic text-on-surface-variant">
              {reason}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
