"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine, Product } from "./types";

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (
    product: Product,
    opts?: { size?: string; colorName?: string; qty?: number },
  ) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "cybershop:cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Restore from localStorage so the cart survives navigation/reload —
  // the app is meant to work offline-ish.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);

    return {
      lines,
      count,
      subtotal,
      add: (product, opts = {}) =>
        setLines((prev) => {
          const key = (l: CartLine) =>
            l.product.id === product.id &&
            l.size === opts.size &&
            l.colorName === opts.colorName;
          const existing = prev.find(key);
          if (existing) {
            return prev.map((l) =>
              key(l) ? { ...l, qty: l.qty + (opts.qty ?? 1) } : l,
            );
          }
          return [
            ...prev,
            {
              product,
              size: opts.size,
              colorName: opts.colorName,
              qty: opts.qty ?? 1,
            },
          ];
        }),
      remove: (id) => setLines((prev) => prev.filter((l) => l.product.id !== id)),
      setQty: (id, qty) =>
        setLines((prev) =>
          qty <= 0
            ? prev.filter((l) => l.product.id !== id)
            : prev.map((l) => (l.product.id === id ? { ...l, qty } : l)),
        ),
      clear: () => setLines([]),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
