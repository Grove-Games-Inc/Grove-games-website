"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const fireflyDots = [
  { top: "36%", left: "78%", delay: "0s", size: "h-1.5 w-1.5" },
  { top: "48%", left: "84%", delay: "0.9s", size: "h-1 w-1" },
  { top: "54%", left: "66%", delay: "1.6s", size: "h-1.5 w-1.5" },
  { top: "62%", left: "74%", delay: "0.4s", size: "h-1 w-1" },
  { top: "42%", left: "60%", delay: "2.1s", size: "h-1 w-1" },
  { top: "68%", left: "86%", delay: "1.2s", size: "h-1.5 w-1.5" },
] as const;

export function HeroSceneClient() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !layerRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * -8;
      const y = (e.clientY / window.innerHeight - 0.5) * -5;
      layerRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Full-composition Landscape Layer (no aggressive crop or zoom) */}
      <div
        ref={layerRef}
        className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
      >
        <Image
          src="/images/hero-landscape.jpg"
          alt="Golden-hour Indian river valley, stone railway viaduct, and lantern-lit banyan treehouse studio"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center saturate-[1.15] contrast-[1.04]"
        />
      </div>

      {/* Subtle drifting distant cloud wisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] left-[18%] h-24 w-72 animate-pulse rounded-full bg-[#F5E6CF]/[0.04] blur-2xl"
      />

      {/* Subtle river reflection shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[18%] left-[38%] h-10 w-52 animate-pulse rounded-full bg-[#FFB547]/[0.08] blur-xl"
      />

      {/* Warm lantern flicker near treehouse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] right-[12%] h-48 w-48 animate-pulse rounded-full bg-[#FFB547]/12 blur-3xl"
      />

      {/* Restrained atmospheric dust motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
        {fireflyDots.map((dot, idx) => (
          <span
            key={idx}
            style={{
              top: dot.top,
              left: dot.left,
              animationDelay: dot.delay,
            }}
            className={`absolute ${dot.size} animate-pulse rounded-full bg-[#FFB547]/75 shadow-[0_0_8px_rgba(255,181,71,0.75)]`}
          />
        ))}
      </div>

      {/* Narrowly targeted local scrim behind lower-left text ONLY — keeps valley & sunset bright */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_55%_at_22%_52%,rgba(6,27,34,0.68)_0%,rgba(6,27,34,0.22)_55%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061B22] to-transparent"
      />
    </div>
  );
}
