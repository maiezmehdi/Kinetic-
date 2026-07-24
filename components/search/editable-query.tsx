"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";

export function EditableQuery({ initial }: { initial: string }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);
  const [editing, setEditing] = useState(false);

  const submit = () => {
    const q = value.trim();
    setEditing(false);
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => router.push("/")}
        aria-label="Back"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-surface active:opacity-70"
      >
        <ArrowLeft size={24} />
      </button>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="flex flex-1 items-center gap-3 rounded-full border border-primary-container/30 glass-card px-5 py-3"
      >
        <Sparkles size={20} className="shrink-0 text-primary-container" />
        {editing ? (
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={submit}
            className="w-full bg-transparent text-body-lg text-on-surface outline-none"
            aria-label="Edit search"
          />
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="w-full truncate text-left text-body-lg text-on-surface"
          >
            {value}
          </button>
        )}
      </form>
    </div>
  );
}
