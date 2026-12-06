"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ourWorldSceneLayers,
  worldDistricts,
  type WorldDistrict,
} from "@/data/worldDistricts";

interface WorldViewportProps {
  selectedDistrict: WorldDistrict | null;
  hoveredId: string | null;
  onSelectDistrict: (district: WorldDistrict) => void;
  onHoverDistrict: (id: string | null) => void;
}

/**
 * 2.5D Our World viewport:
 * Renders all 6 separated environmental layers with depth-based pointer
 * parallax when supplied, or falls back cleanly to the single clean master
 * diorama without duplicating images or adding fake stickers.
 */
export function WorldViewport({
  selectedDistrict,
  hoveredId,
  onSelectDistrict,
  onHoverDistrict,
}: WorldViewportProps) {
  const cameraRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const separatedLayers = ourWorldSceneLayers.layers.filter((l) =>
    Boolean(l.src),
  );
  const hasSeparatedLayers = separatedLayers.length > 0;

  const zoom = selectedDistrict ? selectedDistrict.cameraZoom : 1;
  const origin = selectedDistrict ? selectedDistrict.cameraOrigin : "50% 50%";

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

      if (hasSeparatedLayers) {
        separatedLayers.forEach((layer, idx) => {
          const el = layerRefs.current[idx];
          if (!el) return;
          const tx = curX * (layer.maxParallaxPx / 16);
          const ty = curY * (layer.maxParallaxPx / 16);
          el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
        });
      } else if (cameraRef.current) {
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
  }, [zoom, selectedDistrict, hasSeparatedLayers, separatedLayers]);

  return (
    <div className="relative mx-auto aspect-[16/10] w-full max-w-[1040px] max-h-[68vh] overflow-hidden [mask-image:radial-gradient(ellipse_68%_68%_at_50%_52%,black_38%,transparent_92%)]">
      <div
        ref={cameraRef}
        style={{
          transformOrigin: origin,
          transform: `scale(${zoom})`,
        }}
        className="relative h-full w-full transition-transform duration-700 ease-out will-change-transform"
      >
        {hasSeparatedLayers ? (
          separatedLayers.map((layer, idx) =>
            layer.src ? (
              <div
                key={layer.id}
                ref={(el) => {
                  layerRefs.current[idx] = el;
                }}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src={layer.src}
                  alt={layer.alt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1280px) 100vw, 1260px"
                  className="object-cover object-center select-none"
                  draggable={false}
                />
              </div>
            ) : null,
          )
        ) : (
          <Image
            src={ourWorldSceneLayers.masterFallback}
            alt="Miniature Indian banyan tree neighbourhood containing The Streets, River Ghats, The Courtyard, Festival Lane, The Playground, The Workshop, and The Sweet Shop"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1260px"
            className="object-cover object-center select-none"
            draggable={false}
          />
        )}

        {/* Architectural hit regions — labels appear on hover, focus, or selection */}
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
                className={`pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-opacity duration-200 ${
                  isSelected
                    ? "border-[#C8B287] bg-[#F4E5C6] text-[#122429] opacity-100"
                    : isHovered
                      ? "border-[#C8B287]/80 bg-[#F4E5C6]/95 text-[#122429] opacity-100"
                      : "border-[#C8B287] bg-[#F4E5C6] text-[#122429] opacity-0 group-focus-visible:opacity-100"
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
