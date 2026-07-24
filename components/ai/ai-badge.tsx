import { Sparkles } from "lucide-react";

export function AiBadge({ label = "AI" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-primary-container/30 bg-primary-container/10 px-2 py-0.5 text-[10px] font-medium tracking-widest text-primary">
      <Sparkles size={11} />
      {label}
    </span>
  );
}
