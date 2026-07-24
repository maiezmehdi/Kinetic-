"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Sparkles, Camera, ScanLine } from "lucide-react";

interface SearchBarProps {
  initialValue?: string;
  autoFocus?: boolean;
}

export function SearchBar({ initialValue = "", autoFocus }: SearchBarProps) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);
  const [focused, setFocused] = useState(false);

  const submit = (q: string) => {
    const query = q.trim();
    if (!query) return;
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit(value);
      }}
      className="relative"
    >
      <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full text-primary-container transition-transform ${
            focused ? "scale-110 ai-pulse" : "ai-pulse"
          }`}
        >
          <Sparkles size={20} fill="currentColor" />
        </span>
      </span>

      <input
        type="text"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Describe what you're looking for…"
        aria-label="Search products"
        className="w-full rounded-xl border-none bg-surface-container-low py-5 pl-14 pr-24 text-body-lg text-on-surface shadow-lg outline-none transition-all placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary-container"
      />

      <div className="absolute inset-y-0 right-4 flex items-center gap-4">
        <button
          type="button"
          aria-label="Search by photo"
          onClick={() => submit(value || "photo match")}
          className="text-on-surface-variant transition-colors hover:text-primary"
        >
          <Camera size={22} />
        </button>
        <button
          type="button"
          aria-label="Scan barcode"
          onClick={() => router.push("/in-store")}
          className="text-on-surface-variant transition-colors hover:text-primary"
        >
          <ScanLine size={22} />
        </button>
      </div>
    </form>
  );
}
