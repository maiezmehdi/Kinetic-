"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Truck, Store, ArrowRight } from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { useCart } from "@/lib/cart";
import { NEAREST_STORE } from "@/lib/stores";
import { Suspense } from "react";

function ConfirmationInner() {
  const params = useSearchParams();
  const fulfillment = params.get("f") === "pickup" ? "pickup" : "delivery";
  const { clear } = useCart();

  const orderNumber = useMemo(
    () => `CS-${Math.floor(100000 + Math.random() * 899999)}`,
    [],
  );
  const [cleared, setCleared] = useState(false);

  // Clear the bag once the order is placed.
  useEffect(() => {
    if (!cleared) {
      clear();
      setCleared(true);
    }
  }, [cleared, clear]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-container-padding pb-32 text-center">
      {/* Success burst */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="relative mb-8"
      >
        <motion.span
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
          className="absolute inset-0 rounded-full bg-primary-container/40"
        />
        <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary-container">
          <Check size={44} className="text-on-primary-container" strokeWidth={3} />
        </span>
      </motion.div>

      <span className="mb-2 text-label-caps text-primary">ORDER CONFIRMED</span>
      <h1 className="mb-3 text-display-xl">You&apos;re all set</h1>
      <p className="mb-8 text-body-lg text-on-surface-variant">
        Order{" "}
        <span className="font-mono text-on-surface">{orderNumber}</span>{" "}
        is confirmed. We&apos;ve sent a receipt to your email.
      </p>

      {/* Fulfillment detail */}
      <div className="mb-10 w-full rounded-2xl glass-card p-stack-md text-left">
        <div className="flex items-center gap-4">
          <span className="rounded-full bg-primary-container/20 p-3">
            {fulfillment === "pickup" ? (
              <Store size={22} className="text-primary" />
            ) : (
              <Truck size={22} className="text-primary" />
            )}
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant">
              {fulfillment === "pickup" ? "Pickup" : "Delivery"}
            </p>
            <p className="text-body-lg font-bold text-on-surface">
              {fulfillment === "pickup"
                ? `${NEAREST_STORE.name} · Ready in 2 hours`
                : "Arrives in 2–3 business days"}
            </p>
          </div>
        </div>
      </div>

      <Link
        href="/"
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface-container-low py-4 text-body-lg font-semibold text-on-surface active:scale-[0.98]"
      >
        Track order
        <ArrowRight size={18} />
      </Link>
      <Link
        href="/"
        className="mt-4 text-label-caps text-on-surface-variant hover:text-primary"
      >
        CONTINUE SHOPPING
      </Link>
    </main>
  );
}

export default function ConfirmationPage() {
  return (
    <PageTransition>
      <Suspense fallback={null}>
        <ConfirmationInner />
      </Suspense>
    </PageTransition>
  );
}
