"use client";

import { DollarSign, Store, Shirt, Star, SlidersHorizontal } from "lucide-react";

export const REFINEMENTS = [
  { key: "cheaper", label: "Cheaper", icon: DollarSign },
  { key: "in store today", label: "In store today", icon: Store },
  { key: "more formal", label: "More formal", icon: Shirt },
  { key: "better reviews", label: "Better reviews", icon: Star },
];

interface RefineChipsProps {
  active: string[];
  onToggle: (key: string) => void;
}

export function RefineChips({ active, onToggle }: RefineChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {REFINEMENTS.map(({ key, label, icon: Icon }) => {
        const on = active.includes(key);
        return (
          <button
            key={key}
            onClick={() => onToggle(key)}
            aria-pressed={on}
            className={`flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-label-caps transition-colors ${
              on
                ? "border-primary-container bg-primary-container/10 text-primary-container"
                : "border-outline-variant text-on-surface hover:bg-surface-variant"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        );
      })}
      <button
        aria-label="More filters"
        className="flex min-h-[44px] items-center rounded-full border border-outline-variant px-4 py-2 text-on-surface hover:bg-surface-variant"
      >
        <SlidersHorizontal size={16} />
      </button>
    </div>
  );
}
