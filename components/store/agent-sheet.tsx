"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { X, Send, Sparkles } from "lucide-react";
import { AiBadge } from "@/components/ai/ai-badge";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What's good for wet-weather running?",
  "Where are the trackers?",
  "Cheapest waterproof shoe here?",
];

export function AgentSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi — I'm your in-store agent. Ask me what's in stock or how to find an aisle.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, busy]);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...messages, { role: "user" as const, content: q }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const json = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: json.reply ?? "…" },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "I'm offline right now, but I can still point you to running gear, jackets, and trackers in this store.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="fixed inset-x-0 bottom-0 z-[61] flex h-[80vh] flex-col rounded-t-[32px] border-t border-white/10 bg-surface-container-low"
          >
            {/* Handle + header */}
            <div className="flex items-center justify-between px-container-padding pt-4">
              <span className="mx-auto absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-outline" />
              <div className="mt-2 flex items-center gap-2">
                <Sparkles size={18} className="text-primary-container" />
                <span className="text-title-md">Shopping Agent</span>
                <AiBadge />
              </div>
              <button
                onClick={onClose}
                aria-label="Close agent"
                className="mt-2 flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant active:scale-95"
              >
                <X size={22} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-container-padding py-4"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-body-lg ${
                      m.role === "user"
                        ? "bg-primary-container text-on-primary-container"
                        : "glass-card text-on-surface"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {busy && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl glass-card px-4 py-4">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="h-2 w-2 animate-bounce rounded-full bg-on-surface-variant"
                        style={{ animationDelay: `${d * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-outline-variant px-3 py-2 text-body-sm text-on-surface-variant hover:bg-surface-variant"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-outline-variant/40 px-container-padding pb-10 pt-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about products or aisles…"
                aria-label="Message the shopping agent"
                className="flex-1 rounded-full bg-surface-container px-5 py-3 text-body-lg text-on-surface outline-none placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary-container"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label="Send"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container disabled:opacity-40"
              >
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
