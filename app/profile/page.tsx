import Link from "next/link";
import {
  ChevronRight,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  Settings,
} from "lucide-react";
import { TopAppBar } from "@/components/nav/top-app-bar";
import { PageTransition } from "@/components/page-transition";
import { AiBadge } from "@/components/ai/ai-badge";
import { ThemeSegmented } from "@/components/theme/theme-toggle";

const ROWS = [
  { icon: Package, label: "Orders", meta: "2 active" },
  { icon: Heart, label: "Saved", meta: "14 items" },
  { icon: MapPin, label: "Addresses", meta: "Home · Work" },
  { icon: CreditCard, label: "Payment", meta: "Visa ·· 4242" },
  { icon: Bell, label: "Notifications", meta: "Location on" },
  { icon: Settings, label: "Preferences", meta: "" },
];

export default function ProfilePage() {
  return (
    <PageTransition>
      <TopAppBar title="Profile" left="none" />
      <main className="mx-auto max-w-screen-md space-y-section-gap px-container-padding pb-32 pt-24">
        {/* Identity */}
        <section className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-container text-title-md font-bold text-on-primary-container">
            MM
          </div>
          <div>
            <h2 className="text-headline-lg-mobile">Maiez M.</h2>
            <p className="text-body-sm text-on-surface-variant">
              Member since 2026 · Cobalt tier
            </p>
          </div>
        </section>

        {/* AI style profile */}
        <section className="ai-glow relative overflow-hidden rounded-xl border border-primary-container/40 glass-card p-stack-lg">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-label-caps uppercase tracking-widest text-primary">
              Your style profile
            </span>
            <AiBadge />
          </div>
          <p className="text-body-lg leading-relaxed text-on-surface-variant">
            You lean toward{" "}
            <span className="text-on-surface">performance running</span> and
            all-weather gear in cobalt and obsidian. I&apos;ll keep surfacing
            releases that fit.
          </p>
        </section>

        {/* Appearance */}
        <section className="flex items-center justify-between gap-4 rounded-2xl glass-card p-stack-md">
          <div>
            <p className="text-body-lg font-semibold text-on-surface">
              Appearance
            </p>
            <p className="text-body-sm text-on-surface-variant">
              Light or dark — follows your device by default.
            </p>
          </div>
          <ThemeSegmented />
        </section>

        {/* Rows */}
        <section className="overflow-hidden rounded-2xl glass-card">
          {ROWS.map(({ icon: Icon, label, meta }, i) => (
            <div
              key={label}
              className={`flex items-center gap-4 px-4 py-4 ${
                i !== ROWS.length - 1 ? "border-b border-outline-variant/40" : ""
              }`}
            >
              <Icon size={20} className="text-on-surface-variant" />
              <span className="flex-1 text-body-lg text-on-surface">{label}</span>
              <span className="text-body-sm text-on-surface-variant">{meta}</span>
              <ChevronRight size={18} className="text-on-surface-variant" />
            </div>
          ))}
        </section>

        <Link
          href="/"
          className="block text-center text-label-caps text-on-surface-variant hover:text-primary"
        >
          SIGN OUT
        </Link>
      </main>
    </PageTransition>
  );
}
