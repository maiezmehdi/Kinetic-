import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { BottomTabBar } from "@/components/nav/bottom-tab-bar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${GeistSans.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-dvh bg-background text-on-surface antialiased">
        <CartProvider>
          {children}
          <BottomTabBar />
        </CartProvider>
      </body>
    </html>
  );
}
