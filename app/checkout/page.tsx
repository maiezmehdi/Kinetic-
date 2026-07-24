"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  X,
  HelpCircle,
  Truck,
  Store,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { PageTransition } from "@/components/page-transition";
import { ApplePayButton } from "@/components/checkout/apple-pay-button";
import { SmartImage } from "@/components/smart-image";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { NEAREST_STORE } from "@/lib/stores";

type Fulfillment = "delivery" | "pickup";

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, subtotal, setQty } = useCart();
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");

  const empty = lines.length === 0;

  return (
    <PageTransition>
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between bg-surface/80 px-container-padding py-4 backdrop-blur-md">
        <button
          onClick={() => router.back()}
          aria-label="Close"
          className="flex h-11 w-11 items-center justify-center rounded-full text-on-surface active:opacity-70"
        >
          <X size={24} />
        </button>
        <h1 className="text-headline-lg-mobile font-black tracking-tighter">
          CyberShop
        </h1>
        <button
          aria-label="Help"
          className="flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant active:opacity-70"
        >
          <HelpCircle size={22} />
        </button>
      </header>

      <main className="mx-auto w-full max-w-2xl px-container-padding pb-40 pt-24">
        <section className="mb-stack-lg">
          <span className="mb-2 block text-label-caps text-primary">
            ORDER SUMMARY
          </span>
          <h2 className="text-display-xl">Review</h2>
        </section>

        {empty ? (
          <EmptyBag />
        ) : (
          <>
            {/* Items */}
            <section className="mb-section-gap space-y-4">
              {lines.map((line) => (
                <div key={line.product.id} className="flex items-center gap-4">
                  <Link
                    href={`/product/${line.product.id}`}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-container"
                  >
                    <SmartImage
                      src={line.product.images[0]}
                      alt={line.product.name}
                      seed={line.product.id}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-title-md text-on-surface">
                          {line.product.name}
                        </p>
                        <p className="mt-1 text-label-caps text-on-surface-variant">
                          {line.size ? `SIZE: ${line.size} — ` : ""}
                          {line.colorName ?? "Default"}
                        </p>
                      </div>
                      <p className="text-title-md tabular-nums text-on-surface">
                        {formatPrice(line.product.price * line.qty)}
                      </p>
                    </div>
                    {/* Inline qty editor */}
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center gap-3 rounded-full border border-outline-variant px-3 py-1">
                        <button
                          onClick={() => setQty(line.product.id, line.qty - 1)}
                          aria-label="Decrease quantity"
                          className="text-on-surface-variant active:scale-90"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="min-w-[16px] text-center text-body-sm tabular-nums">
                          {line.qty}
                        </span>
                        <button
                          onClick={() => setQty(line.product.id, line.qty + 1)}
                          aria-label="Increase quantity"
                          className="text-on-surface active:scale-90"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        onClick={() => setQty(line.product.id, 0)}
                        className="text-label-caps text-on-surface-variant hover:text-error"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="h-px w-full bg-outline-variant" />
              <div className="flex items-center justify-between py-1">
                <p className="text-body-lg text-on-surface-variant">Shipping</p>
                <p className="text-body-lg text-on-surface">
                  {fulfillment === "pickup" ? "Free" : "Calculated next"}
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <p className="text-headline-lg-mobile text-on-surface">Total</p>
                <p className="text-headline-lg-mobile tabular-nums text-primary">
                  {formatPrice(subtotal)}
                </p>
              </div>
            </section>

            {/* Fulfillment toggle */}
            <section className="mb-section-gap">
              <h3 className="mb-4 text-label-caps uppercase text-on-surface-variant">
                Fulfillment
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <FulfillmentOption
                  active={fulfillment === "delivery"}
                  onClick={() => setFulfillment("delivery")}
                  icon={<Truck size={22} />}
                  title="Standard Delivery"
                  subtitle="Arrives in 2–3 business days"
                />
                <FulfillmentOption
                  active={fulfillment === "pickup"}
                  onClick={() => setFulfillment("pickup")}
                  icon={<Store size={22} />}
                  title={`Pick up at ${NEAREST_STORE.name}`}
                  subtitle="Ready in 2 hours"
                />
              </div>
            </section>

            {/* Payment */}
            <section className="mb-section-gap">
              <h3 className="mb-4 text-label-caps uppercase text-on-surface-variant">
                Payment
              </h3>
              <div className="flex items-center justify-between rounded-xl border border-outline-variant bg-surface-container-low p-4">
                <div className="flex items-center gap-3">
                  <CreditCard size={22} className="text-on-surface" />
                  <div>
                    <p className="text-body-lg text-on-surface">
                      Visa ending in 4242
                    </p>
                    <p className="text-body-sm text-on-surface-variant">
                      Exp: 12/26
                    </p>
                  </div>
                </div>
                <button className="text-label-caps text-primary hover:underline">
                  EDIT
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Fixed CTA */}
      {!empty && (
        <footer
          className="fixed inset-x-0 bottom-0 z-40 px-container-padding pb-24 pt-6"
          style={{
            background:
              "linear-gradient(to top, rgba(14,14,16,1) 0%, rgba(14,14,16,0) 100%)",
          }}
        >
          <div className="mx-auto max-w-2xl">
            <ApplePayButton
              label={`Buy · ${formatPrice(subtotal)}`}
              onClick={() => router.push(`/confirmation?f=${fulfillment}`)}
            />
            <p className="mt-4 text-center text-body-sm text-on-surface-variant opacity-60">
              Your card will be charged immediately.
            </p>
          </div>
        </footer>
      )}
    </PageTransition>
  );
}

function FulfillmentOption({
  active,
  onClick,
  icon,
  title,
  subtitle,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center justify-between rounded-xl border p-4 text-left transition-colors ${
        active
          ? "border-primary-container bg-surface-container-high"
          : "border-outline-variant bg-surface-container-low hover:bg-surface-container"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className={active ? "text-primary-container" : "text-on-surface-variant"}>
          {icon}
        </span>
        <div>
          <p className="text-body-lg font-semibold text-on-surface">{title}</p>
          <p className="text-body-sm text-on-surface-variant">{subtitle}</p>
        </div>
      </div>
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
          active ? "border-primary-container" : "border-outline"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full bg-primary-container transition-opacity ${
            active ? "opacity-100" : "opacity-0"
          }`}
        />
      </span>
    </button>
  );
}

function EmptyBag() {
  return (
    <div className="rounded-2xl border border-outline-variant/40 glass-card p-stack-lg text-center">
      <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high">
        <ShoppingBag size={26} className="text-on-surface-variant" />
      </span>
      <p className="text-title-md text-on-surface">Your bag is empty</p>
      <p className="mt-2 text-body-sm text-on-surface-variant">
        Add something you love — the whole checkout is a single tap away.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-primary-container px-6 font-bold text-on-primary-container active:scale-95"
      >
        Browse products
      </Link>
    </div>
  );
}
