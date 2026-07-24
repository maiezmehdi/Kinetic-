"use client";

import { useCallback, useEffect, useState } from "react";
import { Bolt } from "lucide-react";
import { RefineChips } from "./refine-chips";
import { ProductCard } from "@/components/product/product-card";
import { StreamingText } from "@/components/ai/streaming-text";
import { productById } from "@/lib/products";
import type { SearchResponse } from "@/lib/search";

export function SearchResults({ query }: { query: string }) {
  const [refinements, setRefinements] = useState<string[]>([]);
  const [data, setData] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const run = useCallback(
    async (refs: string[]) => {
      setLoading(true);
      try {
        const res = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query, refinements: refs }),
        });
        const json = (await res.json()) as SearchResponse;
        setData(json);
      } catch {
        // Never surface an error — client-side fallback keeps the grid full.
        const { keywordSearch } = await import("@/lib/search");
        setData(keywordSearch(query, refs));
      } finally {
        setLoading(false);
      }
    },
    [query],
  );

  useEffect(() => {
    run(refinements);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const toggle = (key: string) => {
    setRefinements((prev) => {
      const next = prev.includes(key)
        ? prev.filter((k) => k !== key)
        : [...prev, key];
      run(next);
      return next;
    });
  };

  return (
    <div className="space-y-section-gap">
      {/* AI summary — the moment that sells the product */}
      <section>
        <div className="ai-glow relative overflow-hidden rounded-xl border border-primary-container/40 glass-card p-stack-lg">
          <div className="absolute right-0 top-0 h-32 w-32 -mr-16 -mt-16 rounded-full bg-primary-container/10 blur-3xl" />
          <div className="relative flex items-start gap-4">
            <div className="rounded-lg bg-primary-container p-2">
              <Bolt size={22} className="text-on-primary-container" fill="currentColor" />
            </div>
            <div className="min-w-0 space-y-2">
              <p className="text-label-caps uppercase tracking-widest text-primary">
                AI Intelligence Summary
              </p>
              {loading || !data ? (
                <SummarySkeleton />
              ) : (
                <p className="text-title-md leading-relaxed text-on-surface-variant">
                  <StreamingText text={data.summary} />
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Refine chips */}
      <section>
        <RefineChips active={refinements} onToggle={toggle} />
      </section>

      {/* Results */}
      <section>
        {loading ? (
          <ResultsSkeleton />
        ) : data && data.matches.length > 0 ? (
          <div className="grid grid-cols-1 gap-container-padding md:grid-cols-2">
            {data.matches.map((m, i) => {
              const product = productById(m.id);
              if (!product) return null;
              return (
                <ProductCard
                  key={m.id}
                  product={product}
                  reason={m.reason}
                  index={i}
                />
              );
            })}
          </div>
        ) : (
          <EmptyState query={query} />
        )}
      </section>

      <div className="border-t border-outline-variant/30 py-stack-lg text-center">
        <p className="text-body-sm italic text-on-surface-variant">
          Looking for something more specific? Try &ldquo;Running shoes with
          ankle support for rainy hikes.&rdquo;
        </p>
      </div>
    </div>
  );
}

function SummarySkeleton() {
  return (
    <div className="space-y-2">
      <div className="h-4 w-full animate-pulse rounded bg-surface-container-highest" />
      <div className="h-4 w-2/3 animate-pulse rounded bg-surface-container-highest" />
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-container-padding md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl glass-card">
          <div className="aspect-[4/5] w-full animate-pulse bg-surface-container-high" />
          <div className="space-y-2 p-4">
            <div className="h-5 w-2/3 animate-pulse rounded bg-surface-container-highest" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-surface-container-highest" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <div className="rounded-2xl border border-outline-variant/40 glass-card p-stack-lg text-center">
      <p className="text-title-md text-on-surface">No exact matches</p>
      <p className="mt-2 text-body-sm text-on-surface-variant">
        Nothing lined up perfectly for &ldquo;{query}&rdquo;. Try a broader
        phrase or drop a refinement.
      </p>
    </div>
  );
}
