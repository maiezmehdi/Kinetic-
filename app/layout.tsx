import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { BottomTabBar } from "@/components/nav/bottom-tab-bar";

export const metadata: Metadata = {
  title: "CyberShop — Bridge the gap between showroom and online",
  description:
    "A 2026 redesign of CyberShop: multimodal AI search, in-store mode, AR preview, and one-tap checkout.",
};

export const viewport: Viewport = {
  themeColor: "#0e0e10",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        {/*
          Set the theme before first paint to avoid a flash. Uses the stored
          choice, else the OS preference, else dark.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('cybershop:theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`,
          }}
        />
        {/*
          Inter + JetBrains Mono are loaded at runtime (not via next/font),
          so the production build never depends on reaching Google Fonts —
          the Vercel build stays deterministic and offline-safe. Geist is
          bundled locally by the `geist` package.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh bg-background text-on-surface antialiased">
        <CartProvider>
          {children}
          <BottomTabBar />
        </CartProvider>
      </body>
    </html>
  );
}
