"use client";

import { useState } from "react";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Deterministic seed for the fallback photo (defaults to alt). */
  seed?: string;
  priority?: boolean;
}

/**
 * A plain <img> with a guaranteed fallback. If the primary source fails,
 * it swaps to a deterministic real photo so the pitch never shows a gray
 * placeholder box.
 */
export function SmartImage({
  src,
  alt,
  className,
  seed,
  priority,
}: SmartImageProps) {
  const fallback = `https://picsum.photos/seed/${encodeURIComponent(
    seed ?? alt ?? "cybershop",
  )}/800/1000`;
  const [current, setCurrent] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={current}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={className}
      onError={() => {
        if (current !== fallback) setCurrent(fallback);
      }}
    />
  );
}
