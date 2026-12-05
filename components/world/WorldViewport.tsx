"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RotateCcw, Volume2, VolumeX, ZoomIn, ZoomOut } from "lucide-react";
import { worldDistricts, type WorldDistrict } from "@/data/worldDistricts";

interface WorldViewportProps {
  selectedDistrict: WorldDistrict | null;
  hoveredId: string | null;
  onSelectDistrict: (district: WorldDistrict) => void;
  onHoverDistrict: (id: string | null) => void;
  onResetView: () => void;
}

export function WorldViewport({
  selectedDistrict,
  hoveredId,
  onSelectDistrict,
  onHoverDistrict,
  onResetView,
}: WorldViewportProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);

  const [manualZoom, setManualZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [audioEnabled, setAudioEnabled] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Compute active zoom & origin (district camera vs manual user zoom)
  const effectiveZoom = selectedDistrict
    ? Math.max(selectedDistrict.cameraZoom, manualZoom)
    : manualZoom;
  const effectiveOrigin = selectedDistrict
    ? selectedDistrict.cameraOrigin
    : "50% 50%";

  // Smooth pointer parallax on desktop when at full-world view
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
        cameraRef.current.style.transform = `translate3d(${(curX + panOffset.x).toFixed(2)}px, ${(curY + panOffset.y).toFixed(2)}px, 0) scale(${effectiveZoom.toFixed(3)})`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || selectedDistrict || dragStartRef.current) {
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
  }, [effectiveZoom, panOffset.x, panOffset.y, selectedDistrict]);

  // Optional muted-by-default synthesized ambient breeze (stops when muted or hidden)
  useEffect(() => {
    if (!audioEnabled) {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 110;
      filter.type = "lowpass";
      filter.frequency.value = 240;
      gain.gain.value = 0.015;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      const onVisibility = () => {
        if (document.hidden) {
          ctx.suspend().catch(() => {});
        } else {
          ctx.resume().catch(() => {});
        }
      };
      document.addEventListener("visibilitychange", onVisibility);

      return () => {
        document.removeEventListener("visibilitychange", onVisibility);
        ctx.close().catch(() => {});
      };
    } catch {
      setAudioEnabled(false);
    }
  }, [audioEnabled]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: panOffset.x,
      origY: panOffset.y,
    };
  };

  const handlePointerMoveDrag = (e: React.PointerEvent) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    // Clamp pan so the miniature tree never leaves the frame
    setPanOffset({
      x: Math.max(-90, Math.min(90, dragStartRef.current.origX + dx)),
      y: Math.max(-55, Math.min(55, dragStartRef.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  const handleReset = () => {
    setManualZoom(1);
    setPanOffset({ x: 0, y: 0 });
    onResetView();
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMoveDrag}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative aspect-[16/10] w-full cursor-grab overflow-hidden active:cursor-grabbing [mask-image:radial-gradient(ellipse_88%_86%_at_50%_50%,black_62%,transparent_100%)]"
    >
      {/* 2.5D Camera Layer */}
      <div
        ref={cameraRef}
        style={{
          transformOrigin: effectiveOrigin,
          transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0) scale(${effectiveZoom})`,
        }}
        className="relative h-full w-full transition-transform duration-700 ease-out will-change-transform"
      >
        <Image
          src="/images/world-diorama.jpg"
          alt="Miniature Indian banyan tree neighbourhood containing The Streets, River Ghats, The Courtyard, Festival Lane, The Playground, The Workshop, and The Sweet Shop"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 72vw"
          className="object-cover object-center select-none"
          draggable={false}
        />

        {/* Locally masked ambient details */}
        {/* Rising steam wisp above ChaiRush stall */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[43%] left-[77%] h-10 w-6 animate-pulse rounded-full bg-[#F5E6CF]/15 blur-md"
        />
        {/* Warm workshop lantern glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[39%] left-[21%] h-12 w-12 animate-pulse rounded-full bg-[#FFB547]/15 blur-lg"
        />

        {/* Coherent Symmetrical Rangoli Formation when Courtyard is selected */}
        {selectedDistrict?.id === "courtyard" && (
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="pointer-events-none absolute top-[34%] left-[44%] h-16 w-16 animate-fade-in-up opacity-85"
          >
            <circle cx="50" cy="50" r="38" stroke="#FFB547" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
            <polygon points="50,14 60,40 86,50 60,60 50,86 40,60 14,50 40,40" fill="none" stroke="#F5E6CF" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="8" fill="#FFB547" fillOpacity="0.65" />
          </svg>
        )}

        {/* Interactive District Hotspots (subtle dot; label reveals on hover/focus/select) */}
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
              className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-200 ${
                  isSelected
                    ? "scale-125 border-[#061B22] bg-[#FFB547] shadow-[0_0_10px_rgba(255,181,71,0.75)]"
                    : isHovered
                      ? "scale-110 border-[#FFB547] bg-[#FFB547]/85"
                      : "border-[#F5E6CF]/75 bg-[#061B22]/75 hover:border-[#FFB547]"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5E6CF]" />
              </span>

              {/* Location label shown cleanly on hover, focus, or selection */}
              <span
                className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-opacity duration-200 ${
                  isSelected
                    ? "border-[#FFB547] bg-[#061B22]/95 text-[#FFB547] opacity-100"
                    : isHovered
                      ? "border-[#465A55] bg-[#061B22]/90 text-[#F5E6CF] opacity-100"
                      : "border-transparent bg-[#061B22]/85 text-[#F5E6CF] opacity-0 group-focus-visible:opacity-100"
                }`}
              >
                {district.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Camera & Ambient Audio Controls */}
      <div className="absolute right-3 bottom-3 z-20 flex items-center gap-1.5">
        <button
          type="button"
          aria-label={audioEnabled ? "Mute ambient sound" : "Enable ambient sound"}
          aria-pressed={audioEnabled}
          onClick={() => setAudioEnabled((prev) => !prev)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#465A55] bg-[#061B22]/85 text-[#C6CECA] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
        >
          {audioEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-[#FFB547]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => setManualZoom((z) => Math.min(1.85, +(z + 0.2).toFixed(2)))}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#465A55] bg-[#061B22]/85 text-[#C6CECA] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
        >
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => setManualZoom((z) => Math.max(1, +(z - 0.2).toFixed(2)))}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#465A55] bg-[#061B22]/85 text-[#C6CECA] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
        >
          <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Reset camera view"
          onClick={handleReset}
          className="inline-flex h-8 items-center gap-1 rounded-md border border-[#465A55] bg-[#061B22]/85 px-2.5 text-[11px] font-medium text-[#C6CECA] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>
    </div>
  );
}
