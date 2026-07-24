"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Move3d, Maximize, RotateCw } from "lucide-react";
import type { Product } from "@/lib/types";
import { SmartImage } from "@/components/smart-image";

interface ArPreviewProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

/**
 * Mocked AR sheet: a "camera" backdrop with a floating product composite and
 * reticle. A static composite that reads as AR — no real camera required.
 */
export function ArPreview({ product, open, onClose }: ArPreviewProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-theme="dark"
          className="fixed inset-0 z-[60] flex flex-col text-on-surface"
        >
          {/* Mock camera feed */}
          <div className="absolute inset-0 bg-gradient-to-b from-surface-container to-background">
            <SmartImage
              src={product.images[0]}
              alt=""
              seed={`${product.id}-room`}
              className="h-full w-full object-cover opacity-20 blur-md"
            />
            <div className="absolute inset-0 bg-background/40" />
          </div>

          {/* Reticle */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative h-64 w-64">
              <span className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-primary-container" />
              <span className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-primary-container" />
              <span className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-primary-container" />
              <span className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-primary-container" />
            </div>
          </div>

          {/* Floating product composite */}
          <motion.div
            initial={{ scale: 0.85, y: 20 }}
            animate={{ scale: 1, y: [0, -10, 0] }}
            transition={{
              scale: { duration: 0.4 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative z-10 m-auto h-72 w-72 drop-shadow-[0_30px_40px_rgba(45,91,255,0.35)]"
          >
            <SmartImage
              src={product.images[0]}
              alt={product.name}
              seed={product.id}
              className="h-full w-full object-contain"
            />
            {/* Ground shadow ellipse */}
            <div className="absolute -bottom-2 left-1/2 h-6 w-40 -translate-x-1/2 rounded-[100%] bg-black/50 blur-md" />
          </motion.div>

          {/* Header */}
          <div className="relative z-20 flex items-center justify-between p-container-padding pt-14">
            <span className="flex items-center gap-2 rounded-full glass-panel px-4 py-2 text-label-caps text-on-surface">
              <Move3d size={16} className="text-primary" />
              AR PREVIEW
            </span>
            <button
              onClick={onClose}
              aria-label="Close AR preview"
              className="flex h-11 w-11 items-center justify-center rounded-full glass-panel text-on-surface active:scale-95"
            >
              <X size={22} />
            </button>
          </div>

          {/* Controls */}
          <div className="relative z-20 mt-auto flex items-center justify-center gap-4 p-container-padding pb-14">
            <ArControl icon={RotateCw} label="Rotate" />
            <ArControl icon={Maximize} label="Scale" />
            <div className="rounded-full glass-panel px-5 py-3 text-center">
              <p className="text-title-md text-on-surface">{product.name}</p>
              <p className="text-body-sm text-on-surface-variant">
                Tap surface to place
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ArControl({
  icon: Icon,
  label,
}: {
  icon: typeof RotateCw;
  label: string;
}) {
  return (
    <button
      aria-label={label}
      className="flex h-14 w-14 flex-col items-center justify-center rounded-full glass-panel text-on-surface active:scale-95"
    >
      <Icon size={20} className="text-primary" />
    </button>
  );
}
