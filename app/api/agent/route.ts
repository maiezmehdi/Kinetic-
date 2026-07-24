import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { PRODUCTS } from "@/lib/products";
import { STORES } from "@/lib/stores";
import { keywordSearch } from "@/lib/search";

export const runtime = "nodejs";

interface AgentMessage {
  role: "user" | "assistant";
  content: string;
}

interface AgentBody {
  messages?: AgentMessage[];
}

export async function POST(req: Request) {
  let body: AgentBody = {};
  try {
    body = await req.json();
  } catch {
    /* ignore */
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const last = [...messages].reverse().find((m) => m.role === "user");
  const question = last?.content ?? "";

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey || !question.trim()) {
    return NextResponse.json({ reply: groundedFallback(question) });
  }

  try {
    const client = new Anthropic({ apiKey });
    const catalog = PRODUCTS.map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      price: p.price,
      rating: p.rating,
      category: p.category,
      tags: p.tags,
      aisles: p.storeStock.map((s) => `${s.storeId}:${s.aisle}`),
    }));

    const system =
      "You are the CyberShop in-store shopping agent. Be concise, friendly, and " +
      "grounded: ONLY discuss products in the provided catalog and store navigation. " +
      "If asked about something not in the catalog, say you can only help with what's " +
      "in stock and suggest the closest match. Keep replies to 1-3 short sentences. " +
      `Stores: ${JSON.stringify(STORES.map((s) => ({ id: s.id, name: s.name })))}. ` +
      `Catalog: ${JSON.stringify(catalog)}`;

    const msg = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 400,
      system,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const reply = msg.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();

    return NextResponse.json({ reply: reply || groundedFallback(question) });
  } catch (err) {
    console.error("[api/agent] Claude failed, falling back:", err);
    return NextResponse.json({ reply: groundedFallback(question) });
  }
}

/** Keyword-grounded fallback so the agent still feels useful offline. */
function groundedFallback(question: string): string {
  if (!question.trim()) {
    return "Hey — I can help you find products in this store or navigate the aisles. What are you after?";
  }
  const { matches } = keywordSearch(question, []);
  if (matches.length === 0) {
    return "I can only help with what's in stock here. Try asking about running shoes, jackets, or trackers.";
  }
  const top = matches
    .slice(0, 2)
    .map((m) => PRODUCTS.find((p) => p.id === m.id))
    .filter(Boolean);
  const names = top.map((p) => p!.name).join(" and ");
  const first = top[0]!;
  const aisle = first.storeStock[0]?.aisle ?? "the performance aisle";
  return `Based on that, take a look at ${names}. You'll find the ${first.name} in ${aisle} — want me to route you there?`;
}
