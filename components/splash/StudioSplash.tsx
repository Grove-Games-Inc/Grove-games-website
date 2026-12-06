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
        {/* Falling pixel seed + ripple */}
        <div
          className={`relative flex h-24 w-24 items-center justify-center transition-[transform,opacity] duration-500 ${
            phase === "seed" ? "scale-100" : "scale-105"
          }`}
        >
          {phase === "seed" ? (
            <div className="relative flex flex-col items-center">
              <span className="h-3 w-3 animate-bounce rounded-sm bg-[#FFB547] shadow-[0_0_16px_rgba(255,181,71,0.55)]" />
              <span className="mt-2 h-1 w-10 rounded-full bg-[#FFB547]/30" />
            </div>
          ) : (
            <div className="animate-fade-in-up">
              <GroveEmblem className="h-20 w-20" />
            </div>
          )}
        </div>

        {/* Stacked Wordmark matching the Grove tree crest */}
        <div
          className={`mt-3 flex flex-col items-center text-center transition-[transform,opacity] duration-500 ${
            phase === "sprout" || phase === "fade"
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          }`}
        >
          <span className="flex flex-col leading-[0.92] text-[#F5E6CF]">
            <span className="font-display text-2xl font-extrabold tracking-[0.14em]">
              GROVE
            </span>
            <span className="font-display text-[1.4rem] font-extrabold tracking-[0.13em]">
              GAMES
            </span>
          </span>
          <span className="mt-2.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#FFB547]/85">
            Everyday India &middot; Playable Worlds
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        className="mt-10 rounded-md border border-[#465A55] px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#C6CECA] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
      >
        Skip
      </button>
    </div>
  );
}
