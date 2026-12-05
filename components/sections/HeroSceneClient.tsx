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
  { top: "30%", left: "70%", delay: "1.9s", size: "h-1 w-1" },
  { top: "58%", left: "54%", delay: "0.7s", size: "h-1 w-1" },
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
      const x = (e.clientX / window.innerWidth - 0.5) * -12;
      const y = (e.clientY / window.innerHeight - 0.5) * -8;
      layerRef.current.style.transform = `scale(1.03) translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Parallax Landscape Layer */}
      <div
        ref={layerRef}
        className="absolute inset-0 scale-[1.02] transition-transform duration-300 ease-out will-change-transform"
      >
        <Image
          src="/images/hero-landscape.jpg"
          alt="Golden-hour Indian river ghats, stone railway viaduct, and a lantern-lit banyan treehouse studio"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[70%_center] saturate-[1.12] contrast-[1.04]"
        />
      </div>

      {/* Subtle warm lantern glow pulse near treehouse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] right-[12%] h-56 w-56 animate-pulse rounded-full bg-[#FFB547]/10 blur-3xl"
      />

      {/* Restrained atmospheric fireflies / dust motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
        {fireflyDots.map((dot, idx) => (
          <span
            key={idx}
            style={{
              top: dot.top,
              left: dot.left,
              animationDelay: dot.delay,
            }}
            className={`absolute ${dot.size} animate-pulse rounded-full bg-[#FFB547]/70 shadow-[0_0_8px_rgba(255,181,71,0.7)]`}
          />
        ))}
      </div>

      {/* Targeted left-side scrim only behind text so sunset & ghats stay vibrant */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#061B22]/92 via-[#061B22]/48 to-transparent lg:w-[68%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#061B22] via-transparent to-[#041419]/60"
      />
    </div>
  );
}
