"use client";

import { Footprints } from "lucide-react";

/**
 * Simplified top-down store floorplan. Not real geometry — legible zones,
 * a pulsing user dot, and a dashed route to the target aisle.
 */
export function IndoorMap({ targetAisle = "Aisle 7" }: { targetAisle?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-surface-container-low">
      {/* Floor grid */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M40 0 L0 0 0 40"
              fill="none"
              stroke="#26262b"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="800" fill="url(#grid)" opacity="0.6" />

        {/* Zone blocks */}
        <g opacity="0.5">
          <rect x="40" y="90" width="130" height="150" rx="8" fill="#1b1b1d" stroke="#434656" />
          <rect x="230" y="90" width="130" height="150" rx="8" fill="#1b1b1d" stroke="#434656" />
          <rect x="40" y="290" width="130" height="150" rx="8" fill="#1b1b1d" stroke="#434656" />
          <rect x="230" y="290" width="130" height="150" rx="8" fill="#2d5bff" fillOpacity="0.12" stroke="#2d5bff" strokeOpacity="0.5" />
          <rect x="40" y="500" width="320" height="120" rx="8" fill="#1b1b1d" stroke="#434656" />
        </g>

        <g fill="#8e90a2" fontSize="11" fontFamily="monospace" letterSpacing="1">
          <text x="60" y="120">APPAREL</text>
          <text x="250" y="120">ELECTRONICS</text>
          <text x="60" y="320">HOME</text>
          <text x="250" y="320" fill="#b8c3ff">PERFORMANCE</text>
          <text x="60" y="530">CHECKOUT</text>
        </g>

        {/* Route path */}
        <path
          d="M200 700 L200 460 L295 460 L295 370"
          stroke="#2d5bff"
          strokeWidth="3"
          strokeDasharray="8 8"
          opacity="0.9"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="100"
            to="0"
            dur="5s"
            repeatCount="indefinite"
          />
        </path>
      </svg>

      {/* Destination marker */}
      <div className="absolute right-[18%] top-[42%] z-10 flex flex-col items-center">
        <div className="mb-2 rounded-xl bg-primary-container p-2 text-white shadow-lg">
          <Footprints size={20} />
        </div>
        <div className="rounded-full border border-white/10 glass-panel px-3 py-1">
          <span className="text-[10px] tracking-wide text-white">
            {targetAisle}: Performance
          </span>
        </div>
      </div>

      {/* User position */}
      <div className="absolute bottom-[16%] left-1/2 z-10 -translate-x-1/2">
        <div className="h-6 w-6 rounded-full border-4 border-white bg-primary-container map-dot-pulse" />
      </div>
    </div>
  );
}
