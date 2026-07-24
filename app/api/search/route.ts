import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { PRODUCTS } from "@/lib/products";
import { keywordSearch, type SearchResponse } from "@/lib/search";

export const runtime = "nodejs";

interface SearchBody {
  query?: string;
  refinements?: string[];
}

export async function POST(req: Request) {
  let body: SearchBody = {};
  try {
    body = await req.json();
  } catch {
    /* ignore malformed body */
  }

  const query = (body.query ?? "").toString();
  const refinements = Array.isArray(body.refinements) ? body.refinements : [];

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // No key → deterministic keyword matching. The demo must never error.
  if (!apiKey || !query.trim()) {
    return NextResponse.json(keywordSearch(query, refinements));
  }

  try {
    const ai = await claudeSearch(apiKey, query, refinements);
    return NextResponse.json(ai);
  } catch (err) {
    console.error("[api/search] Claude failed, falling back:", err);
    return NextResponse.json(keywordSearch(query, refinements));
  }
}

async function claudeSearch(
  apiKey: string,
  query: string,
  refinements: string[],
): Promise<SearchResponse> {
  const client = new Anthropic({ apiKey });

  const catalog = PRODUCTS.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    price: p.price,
    rating: p.rating,
    category: p.category,
    tags: p.tags,
    inStore: p.storeStock.length > 0,
  }));

  const system =
    "You are the search intelligence for CyberShop, a premium retail app. " +
    "Given a shopper's natural-language query, a set of refinements, and a product catalog, " +
    "return the best-matching products. Respond with ONLY raw JSON, no markdown fences, " +
    "matching this shape exactly: " +
    '{"summary": string, "matches": [{"id": string, "reason": string}]}. ' +
    "summary is one or two sentences describing how you interpreted the request. " +
    "reason is a short why-this-fits line (max ~8 words). " +
    "Return at most 8 matches, most relevant first. Use only ids present in the catalog.";

  const user =
    `Query: ${query}\n` +
    `Refinements: ${refinements.length ? refinements.join(", ") : "none"}\n` +
    `Catalog:\n${JSON.stringify(catalog)}`;

  const msg = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system,
    messages: [{ role: "user", content: user }],
  });

  const text = msg.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");

  const parsed = parseJsonLoose(text);
  const validIds = new Set(PRODUCTS.map((p) => p.id));

  const matches = Array.isArray(parsed?.matches)
    ? parsed.matches
        .filter((m: unknown): m is { id: string; reason?: string } => {
          return (
            !!m &&
            typeof (m as { id?: unknown }).id === "string" &&
            validIds.has((m as { id: string }).id)
          );
        })
        .slice(0, 8)
        .map((m: { id: string; reason?: string }) => ({
          id: m.id,
          reason: m.reason ?? "",
        }))
    : [];

  if (matches.length === 0) {
    return keywordSearch(query, refinements);
  }

  return {
    summary:
      typeof parsed?.summary === "string"
        ? parsed.summary
        : `Found ${matches.length} matches for “${query}”.`,
    matches,
    source: "ai",
  };
}

/** Strip markdown fences defensively, then parse. */
function parseJsonLoose(text: string): {
  summary?: unknown;
  matches?: unknown;
} | null {
  let t = text.trim();
  t = t.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  const start = t.indexOf("{");
  const end = t.lastIndexOf("}");
  if (start !== -1 && end !== -1) t = t.slice(start, end + 1);
  try {
    return JSON.parse(t);
  } catch {
    return null;
  }
}
