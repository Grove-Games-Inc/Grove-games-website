"use client";

import { useEffect, useState } from "react";
import { GroveEmblem } from "@/components/ui/GroveLogo";

const STORAGE_KEY = "grove_splash_seen";

export function StudioSplash() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"seed" | "sprout" | "fade">("seed");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || sessionStorage.getItem(STORAGE_KEY) === "1") {
      return;
    }

    setVisible(true);
    sessionStorage.setItem(STORAGE_KEY, "1");

    const sproutTimer = window.setTimeout(() => setPhase("sprout"), 650);
    const fadeTimer = window.setTimeout(() => setPhase("fade"), 2000);
    const hideTimer = window.setTimeout(() => setVisible(false), 2450);

    return () => {
      window.clearTimeout(sproutTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Grove Games Studio Intro"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#061B22] transition-opacity duration-500 ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center">
        <div className="relative flex h-24 w-24 items-center justify-center transition-opacity duration-500">
          <div className="animate-fade-in-up">
            <GroveEmblem className="h-20 w-20" />
          </div>
        </div>

        {/* Stacked Wordmark matching the Grove tree crest */}
        <div
          className={`mt-3 flex flex-col items-center text-center transition-opacity duration-500 ${
            phase === "sprout" || phase === "fade"
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <span className="flex flex-col leading-[0.94] text-[#F2ECE1]">
            <span className="font-display text-2xl font-bold tracking-[0.12em]">
              GROVE
            </span>
            <span className="font-display text-[1.4rem] font-bold tracking-[0.11em]">
              GAMES
            </span>
          </span>
          <span className="mt-2.5 text-xs font-medium text-[#FFB547]">
            Everyday India, playable worlds
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        className="mt-10 rounded-md border border-white/15 px-4 py-1.5 text-xs font-medium text-[#C6D0CD] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
      >
        Skip
      </button>
    </div>
  );
}
