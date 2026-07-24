import Link from "next/link";
import { ChevronRight, MapPin, TrendingUp, Bolt } from "lucide-react";
import { TopAppBar } from "@/components/nav/top-app-bar";
import { SearchBar } from "@/components/search/search-bar";
import { PageTransition } from "@/components/page-transition";
import { AiBadge } from "@/components/ai/ai-badge";
import { SmartImage } from "@/components/smart-image";
import { HomeAddToBag } from "@/components/home/home-add-to-bag";
import { PRODUCTS, productsByCategory } from "@/lib/products";
import { NEAREST_STORE } from "@/lib/stores";
import { formatPrice } from "@/lib/format";

export default function HomePage() {
  const hero = PRODUCTS[0]; // Vapor-Drive X1 — AI top pick
  const footwear = productsByCategory("footwear");
  const trending = [
    PRODUCTS.find((p) => p.id === "thermal-shield-parka")!,
    PRODUCTS.find((p) => p.id === "hydro-flow-vest")!,
    PRODUCTS.find((p) => p.id === "kinetic-tights")!,
    PRODUCTS.find((p) => p.id === "meridian-smartwatch")!,
  ];
  const sideCards = [
    PRODUCTS.find((p) => p.id === "aero-core-shorts")!,
    PRODUCTS.find((p) => p.id === "pulse-link-ultra")!,
  ];

  return (
    <PageTransition>
      <TopAppBar />

      <main className="mx-auto max-w-screen-md space-y-section-gap px-container-padding pb-32 pt-24">
        {/* Multimodal search — the visual anchor */}
        <section>
          <SearchBar />
        </section>

        {/* Contextual, location-triggered banner */}
        <section>
          <Link
            href="/in-store"
            className="group relative flex h-40 flex-col justify-end overflow-hidden rounded-xl border border-primary-container/20 bg-primary-container/10 p-4"
          >
            <div className="absolute right-0 top-0 h-32 w-32 -mr-10 -mt-10 rounded-full bg-primary-container/20 blur-3xl" />
            <div className="relative mb-2 flex items-center gap-2">
              <MapPin size={16} className="text-primary-container" fill="currentColor" />
              <span className="text-label-caps text-primary">IN STORE NOW?</span>
            </div>
            <p className="relative flex items-center justify-between text-title-md leading-tight text-on-primary-container">
              You&apos;re near {NEAREST_STORE.name} — switch to In-Store Mode.
              <ChevronRight
                size={22}
                className="shrink-0 text-primary transition-transform group-hover:translate-x-1"
              />
            </p>
          </Link>
        </section>

        {/* AI-curated feed */}
        <section className="space-y-stack-lg">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-label-caps text-primary-container">
                  PERSONALIZED FEED
                </span>
                <AiBadge />
              </div>
              <h2 className="text-headline-lg-mobile">
                Because you viewed running gear
              </h2>
            </div>
            <Link
              href="/search?q=running%20gear"
              className="shrink-0 border-b border-outline-variant pb-1 text-label-caps text-on-surface-variant"
            >
              VIEW ALL
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Large hero card */}
            <Link
              href={`/product/${hero.id}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-xl"
            >
              <SmartImage
                src={hero.images[0]}
                alt={hero.name}
                seed={hero.id}
                priority
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="scrim-gradient absolute inset-0" />
              <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-primary-container px-2 py-1 text-[10px] tracking-wide text-on-primary-container">
                <Bolt size={12} fill="currentColor" />
                AI TOP PICK
              </div>
              <div className="absolute inset-x-6 bottom-6">
                <h3 className="text-title-md text-on-surface">{hero.name}</h3>
                <p className="mb-3 text-body-sm text-on-surface-variant">
                  {hero.description.split(".")[0]}.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-title-md font-bold tabular-nums text-primary">
                    {formatPrice(hero.price)}
                  </span>
                  <HomeAddToBag product={hero} />
                </div>
              </div>
            </Link>

            {/* Column of smaller items */}
            <div className="space-y-4">
              {sideCards.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.id}`}
                  className="flex h-48 overflow-hidden rounded-xl glass-card"
                >
                  <div className="relative h-full w-1/3 overflow-hidden bg-surface-container-high">
                    <SmartImage
                      src={p.images[0]}
                      alt={p.name}
                      seed={p.id}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex w-2/3 flex-col justify-center p-4">
                    <span className="mb-1 text-[10px] tracking-widest text-primary-container">
                      {p.category === "electronics" ? "NEW ARRIVAL" : "PRO-SERIES"}
                    </span>
                    <h3 className="text-title-md text-on-surface">{p.name}</h3>
                    <p className="text-title-md font-semibold tabular-nums text-primary">
                      {formatPrice(p.price)}
                    </p>
                    {p.sizes ? (
                      <div className="mt-3 flex gap-2">
                        {p.sizes.slice(4, 7).map((s, i) => (
                          <span
                            key={s}
                            className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] ${
                              i === 1
                                ? "border-primary-container text-primary-container"
                                : "border-outline-variant text-on-surface-variant"
                            }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="mt-3 w-fit rounded-full bg-surface-variant px-4 py-2 text-[10px] tracking-widest text-on-surface">
                        VIEW DETAILS
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* More footwear row (horizontal) */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-label-caps text-primary-container">
              CURATED FOR YOU
            </span>
            <AiBadge />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {footwear.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="w-40 flex-none space-y-2"
              >
                <div className="aspect-square overflow-hidden rounded-xl bg-surface-container">
                  <SmartImage
                    src={p.images[0]}
                    alt={p.name}
                    seed={p.id}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="truncate text-body-sm text-on-surface">{p.name}</p>
                <p className="text-label-caps text-primary">
                  {formatPrice(p.price)}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Trending */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-primary-container" />
            <h2 className="text-title-md">Trending in New York</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {trending.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="w-40 flex-none space-y-2"
              >
                <div className="aspect-square overflow-hidden rounded-xl bg-surface-container">
                  <SmartImage
                    src={p.images[0]}
                    alt={p.name}
                    seed={p.id}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="truncate text-body-sm text-on-surface">{p.name}</p>
                <p className="text-label-caps text-primary">
                  {formatPrice(p.price)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
