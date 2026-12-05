"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { worldDistricts, type WorldDistrict } from "@/data/worldDistricts";

interface WorldViewportProps {
  selectedDistrict: WorldDistrict | null;
  hoveredId: string | null;
  onSelectDistrict: (district: WorldDistrict) => void;
  onHoverDistrict: (id: string | null) => void;
}

/**
 * Full-viewport miniature neighbourhood stage.
 * Uses clean architectural hit-regions (no permanent floating circular dots or
 * visible technical controls) and subtle damped camera framing.
 */
export function WorldViewport({
  selectedDistrict,
  hoveredId,
  onSelectDistrict,
  onHoverDistrict,
}: WorldViewportProps) {
  const cameraRef = useRef<HTMLDivElement>(null);

  const zoom = selectedDistrict ? selectedDistrict.cameraZoom : 1;
  const origin = selectedDistrict ? selectedDistrict.cameraOrigin : "50% 50%";

  // Subtle damped pointer parallax on desktop when viewing the full world
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarse) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId: number | null = null;
    let active = true;

    const tick = () => {
      if (!active || document.hidden) {
        rafId = null;
        return;
      }
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      if (cameraRef.current) {
        cameraRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${zoom.toFixed(3)})`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || selectedDistrict) {
        targetX = 0;
        targetY = 0;
        return;
      }
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * -10;
      targetY = ny * -6;
    };

    const onVis = () => {
      if (!document.hidden && rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [zoom, selectedDistrict]);

  return (
    <div className="relative mx-auto aspect-[16/10] w-full max-w-[1220px] overflow-hidden [mask-image:radial-gradient(ellipse_80%_78%_at_50%_50%,black_56%,transparent_98%)]">
      <div
        ref={cameraRef}
        style={{
          transformOrigin: origin,
          transform: `scale(${zoom})`,
        }}
        className="relative h-full w-full transition-transform duration-700 ease-out will-change-transform"
      >
        <Image
          src="/images/world-diorama.jpg"
          alt="Miniature Indian banyan tree neighbourhood containing The Streets, River Ghats, The Courtyard, Festival Lane, The Playground, The Workshop, and The Sweet Shop"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1220px"
          className="object-cover object-center select-none"
          draggable={false}
        />

        {/* Invisible architectural hit regions — labels appear ONLY on hover/focus/select */}
        {worldDistricts.map((district) => {
          const isSelected = selectedDistrict?.id === district.id;
          const isHovered = hoveredId === district.id;
          return (
            <button
              key={district.id}
              type="button"
              aria-label={`Explore ${district.name}`}
              onClick={() => onSelectDistrict(district)}
              onMouseEnter={() => onHoverDistrict(district.id)}
              onMouseLeave={() => onHoverDistrict(null)}
              style={{
                top: district.worldPosition.top,
                left: district.worldPosition.left,
              }}
              className="group absolute h-14 w-16 -translate-x-1/2 -translate-y-1/2 rounded-lg focus:outline-none sm:h-16 sm:w-20"
            >
              <span
                className={`pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#061B22]/92 px-2.5 py-1 text-[11px] font-semibold transition-opacity duration-200 ${
                  isSelected
                    ? "text-[#FFB547] opacity-100"
                    : isHovered
                      ? "text-[#F5E6CF] opacity-100"
                      : "text-[#F5E6CF] opacity-0 group-focus-visible:opacity-100"
                }`}
              >
                {district.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
