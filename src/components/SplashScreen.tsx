"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Start fade-out after 1.8 seconds
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 1800);

    // Remove from DOM after fade completes (500ms transition)
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2300);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center bg-bg-primary transition-opacity duration-500",
        isFadingOut ? "opacity-0" : "opacity-100"
      )}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Animated name reveal */}
        <h1 className="splash-name font-display text-[56px] text-accent sm:text-[72px] lg:text-[96px]">
          Luis Penabella
        </h1>

        {/* Subtle line animation */}
        <div className="splash-line h-[2px] w-0 bg-accent" />
      </div>
    </div>
  );
}
