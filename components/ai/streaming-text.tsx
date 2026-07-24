"use client";

import { useEffect, useState } from "react";

interface StreamingTextProps {
  text: string;
  /** ms between words */
  speed?: number;
  className?: string;
  onDone?: () => void;
}

/**
 * Staggers words in rather than popping the whole string in at once — this is
 * the "feels alive" AI moment. Respects prefers-reduced-motion by rendering
 * the full text immediately.
 */
export function StreamingText({
  text,
  speed = 32,
  className,
  onDone,
}: StreamingTextProps) {
  const [count, setCount] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setCount(words.length);
      onDone?.();
      return;
    }

    setCount(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= words.length) {
        clearInterval(id);
        onDone?.();
      }
    }, speed);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed]);

  return (
    <span className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="transition-opacity duration-300"
          style={{ opacity: i < count ? 1 : 0 }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
