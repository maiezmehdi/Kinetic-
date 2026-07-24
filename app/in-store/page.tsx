"use client";

import { useState } from "react";
import { Menu, Bell, ScanBarcode, MessageCircle, CornerUpLeft } from "lucide-react";
import { IndoorMap } from "@/components/store/indoor-map";
import { BarcodeScanner } from "@/components/store/barcode-scanner";
import { AgentSheet } from "@/components/store/agent-sheet";
import { PageTransition } from "@/components/page-transition";
import { productById } from "@/lib/products";
import { NEAREST_STORE } from "@/lib/stores";

export default function InStorePage() {
  const [scanOpen, setScanOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);
  const scanProduct = productById("vapormax-cyber-edition")!;

  return (
    <PageTransition>
      {/* In-Store Mode is a deliberately distinct, always-dark context. */}
      <div data-theme="dark" className="fixed inset-0 bg-surface-dim">
        {/* Header */}
        <header className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between bg-surface/80 px-container-padding py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              aria-label="Menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-primary active:opacity-70"
            >
              <Menu size={24} />
            </button>
            <div className="flex flex-col leading-tight">
              <span className="text-headline-lg-mobile font-black tracking-tighter">
                CyberShop
              </span>
              <span className="text-[10px] uppercase tracking-widest text-primary-container">
                In-Store Mode · {NEAREST_STORE.name}
              </span>
            </div>
          </div>
          <button
            aria-label="Notifications"
            className="flex h-11 w-11 items-center justify-center rounded-full text-primary active:opacity-70"
          >
            <Bell size={22} />
          </button>
        </header>

        {/* Map canvas */}
        <div className="absolute inset-0">
          <IndoorMap targetAisle="Aisle 7" />
        </div>

        {/* Turn-by-turn strip */}
        <div className="absolute inset-x-0 top-24 z-20 px-container-padding">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 glass-panel px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-container text-white">
              <CornerUpLeft size={18} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-body-lg text-on-surface">
                Aisle 7 · 40m · turn left at Home &amp; Living
              </p>
              <p className="text-label-caps text-on-surface-variant">
                Performance footwear ahead
              </p>
            </div>
          </div>
        </div>

        {/* Ask (agent) entry point */}
        <button
          onClick={() => setAgentOpen(true)}
          className="absolute right-container-padding top-44 z-20 flex items-center gap-2 rounded-full border border-primary-container/30 glass-panel px-4 py-3 text-label-caps text-primary active:scale-95"
        >
          <MessageCircle size={18} />
          ASK
        </button>

        {/* Scan FAB */}
        <div className="absolute inset-x-0 bottom-32 z-20 flex justify-center">
          <button
            onClick={() => setScanOpen(true)}
            className="flex items-center gap-3 rounded-full bg-primary-container px-8 py-5 text-on-primary-container active:scale-95"
            style={{ boxShadow: "0 8px 32px rgba(45,91,255,0.4)" }}
          >
            <ScanBarcode size={22} />
            <span className="text-label-caps font-bold tracking-widest">
              Scan Barcode
            </span>
          </button>
        </div>
      </div>

      <BarcodeScanner
        product={scanProduct}
        open={scanOpen}
        onClose={() => setScanOpen(false)}
      />
      <AgentSheet open={agentOpen} onClose={() => setAgentOpen(false)} />
    </PageTransition>
  );
}
