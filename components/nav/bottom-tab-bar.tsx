"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ScanLine, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/lib/cart";

const TABS = [
  { href: "/", label: "Home", icon: Home, match: (p: string) => p === "/" },
  {
    href: "/search",
    label: "Search",
    icon: Search,
    match: (p: string) => p.startsWith("/search"),
  },
  {
    href: "/in-store",
    label: "Scan",
    icon: ScanLine,
    center: true,
    match: (p: string) => p.startsWith("/in-store"),
  },
  {
    href: "/checkout",
    label: "Bag",
    icon: ShoppingBag,
    match: (p: string) => p.startsWith("/checkout") || p.startsWith("/confirmation"),
  },
  {
    href: "/profile",
    label: "Profile",
    icon: User,
    match: (p: string) => p.startsWith("/profile"),
  },
];

export function BottomTabBar() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-surface-container-lowest/80 px-4 pb-8 pt-4 backdrop-blur-xl"
      style={{ boxShadow: "0 -8px 32px rgba(45,91,255,0.15)" }}
      aria-label="Primary"
    >
      {TABS.map((tab) => {
        const active = tab.match(pathname);
        const Icon = tab.icon;

        if (tab.center) {
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-label={tab.label}
              className="flex min-h-[44px] flex-col items-center justify-center text-on-surface-variant transition-transform"
            >
              <span className="-mt-6 mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-primary-container shadow-lg shadow-primary-container/40 active:scale-95">
                <Icon className="text-on-primary-container" size={22} />
              </span>
              <span className="text-label-caps">{tab.label}</span>
            </Link>
          );
        }

        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-label={tab.label}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center transition-colors ${
              active
                ? "scale-110 text-primary"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            <span className="relative">
              <Icon size={24} fill={active ? "currentColor" : "none"} />
              {tab.label === "Bag" && count > 0 && (
                <span className="absolute -right-2 -top-1 flex min-h-[16px] min-w-[16px] items-center justify-center rounded-full bg-primary-container px-1 text-[10px] font-bold text-on-primary-container">
                  {count}
                </span>
              )}
            </span>
            <span className="mt-1 text-label-caps">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
