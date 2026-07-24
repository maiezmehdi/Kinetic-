import { PRODUCTS } from "./products";
import type { Product } from "./types";

export interface SearchMatch {
  id: string;
  reason: string;
}

export interface SearchResponse {
  summary: string;
  matches: SearchMatch[];
  source: "ai" | "keyword";
}

const REFINEMENT_HINTS: Record<string, string> = {
  cheaper: "price",
  "in store today": "store",
  "in stock": "store",
  "more formal": "formal",
  "better reviews": "reviews",
};

/**
 * Deterministic keyword matcher. Doubles as the graceful fallback when the
 * Claude API is unavailable — the demo must never surface an error.
 */
export function keywordSearch(
  query: string,
  refinements: string[] = [],
): SearchResponse {
  const q = query.toLowerCase().trim();
  const terms = q.split(/\s+/).filter((t) => t.length > 2);

  const scored = PRODUCTS.map((p) => {
    let score = 0;
    const haystack = [
      p.name,
      p.brand,
      p.category,
      p.description,
      ...p.tags,
    ]
      .join(" ")
      .toLowerCase();

    for (const term of terms) {
      if (haystack.includes(term)) score += 2;
      if (p.tags.some((t) => t.includes(term))) score += 1;
    }
    if (p.name.toLowerCase().includes(q)) score += 4;

    return { product: p, score };
  });

  // Apply refinement modifiers.
  const refs = refinements.map((r) => r.toLowerCase());
  let results = scored.filter((s) => s.score > 0);
  if (results.length === 0) {
    // Nothing matched — fall back to a sensible default set so the grid
    // is never empty in a live demo.
    results = scored.map((s) => ({ ...s, score: s.product.rating }));
  }

  if (refs.some((r) => REFINEMENT_HINTS[r] === "store")) {
    results = results.filter((s) => s.product.storeStock.length > 0);
  }
  if (refs.some((r) => REFINEMENT_HINTS[r] === "formal")) {
    results = results.filter((s) => s.product.tags.includes("formal"));
  }

  results.sort((a, b) => {
    if (refs.some((r) => REFINEMENT_HINTS[r] === "price")) {
      return a.product.price - b.product.price;
    }
    if (refs.some((r) => REFINEMENT_HINTS[r] === "reviews")) {
      return b.product.rating - a.product.rating;
    }
    return b.score - a.score || b.product.rating - a.product.rating;
  });

  const top = results.slice(0, 8);
  const summary = buildSummary(query, refinements, top.length);

  return {
    summary,
    matches: top.map((s) => ({
      id: s.product.id,
      reason: buildReason(s.product),
    })),
    source: "keyword",
  };
}

function buildSummary(
  query: string,
  refinements: string[],
  count: number,
): string {
  const cleaned = query.trim() || "your request";
  const refPart =
    refinements.length > 0
      ? ` Refined by ${refinements.join(", ")}.`
      : "";
  return `I found ${count} match${count === 1 ? "" : "es"} for “${cleaned}”, ranked by fit and rating.${refPart}`;
}

function buildReason(p: Product): string {
  const highlights = p.tags.slice(0, 2).join(" · ");
  return `${p.rating.toFixed(1)}★ · ${highlights}`;
}
