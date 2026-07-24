"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

type Theme = "light" | "dark";
const STORAGE_KEY = "cybershop:theme";

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* ignore */
  }
}

function useTheme(): [Theme | null, (t: Theme) => void] {
  const [theme, setTheme] = useState<Theme | null>(null);

  // Read whatever the no-flash script already set on <html>.
  useEffect(() => {
    const current =
      (document.documentElement.dataset.theme as Theme | undefined) ?? "dark";
    setTheme(current);
  }, []);

  const set = (t: Theme) => {
    apply(t);
    setTheme(t);
  };

  return [theme, set];
}

/** Compact sun/moon icon button — for app bars. */
export function ThemeToggle() {
  const [theme, set] = useTheme();
  const isDark = theme !== "light";

  return (
    <button
      onClick={() => set(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:text-primary active:opacity-70"
    >
      {/* Render nothing until mounted to avoid a hydration flash */}
      {theme === null ? (
        <span className="h-[22px] w-[22px]" />
      ) : isDark ? (
        <Sun size={22} />
      ) : (
        <Moon size={22} />
      )}
    </button>
  );
}

/** Light / Dark segmented control — for the profile screen. */
export function ThemeSegmented() {
  const [theme, set] = useTheme();

  return (
    <div className="flex items-center gap-1 rounded-full border border-outline-variant bg-surface-container-low p-1">
      {(["light", "dark"] as Theme[]).map((t) => {
        const active = theme === t;
        const Icon = t === "light" ? Sun : Moon;
        return (
          <button
            key={t}
            onClick={() => set(t)}
            aria-pressed={active}
            className={`flex min-h-[40px] items-center gap-2 rounded-full px-4 text-label-caps capitalize transition-colors ${
              active
                ? "bg-primary-container text-on-primary-container"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <Icon size={16} />
            {t}
          </button>
        );
      })}
    </div>
  );
}
