"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Menu, Bell, X } from "lucide-react";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

interface TopAppBarProps {
  title?: string;
  /** left icon behaviour */
  left?: "menu" | "back" | "close" | "none";
  right?: ReactNode;
  subtitle?: string;
  transparent?: boolean;
}

export function TopAppBar({
  title = "CyberShop",
  left = "menu",
  right,
  subtitle,
  transparent = false,
}: TopAppBarProps) {
  const router = useRouter();

  const LeftIcon =
    left === "back" ? ArrowLeft : left === "close" ? X : Menu;

  const handleLeft = () => {
    if (left === "back" || left === "close") router.back();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-container-padding py-4 ${
        transparent
          ? "bg-transparent"
          : "bg-surface/80 backdrop-blur-md"
      }`}
    >
      <div className="flex items-center gap-3">
        {left !== "none" && (
          <button
            onClick={handleLeft}
            aria-label={left === "menu" ? "Menu" : "Back"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-primary transition-opacity active:opacity-70"
          >
            <LeftIcon size={24} />
          </button>
        )}
        {subtitle && (
          <div className="flex flex-col leading-tight">
            <span className="text-headline-lg-mobile font-black tracking-tighter text-on-surface">
              {title}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-primary-container">
              {subtitle}
            </span>
          </div>
        )}
      </div>

      {!subtitle && (
        <h1 className="text-headline-lg-mobile font-black tracking-tighter text-on-surface">
          {title}
        </h1>
      )}

      <div className="flex items-center justify-end gap-1">
        <ThemeToggle />
        {right ?? (
          <button
            aria-label="Notifications"
            className="flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant transition-opacity active:opacity-70"
          >
            <Bell size={22} />
          </button>
        )}
      </div>
    </header>
  );
}
