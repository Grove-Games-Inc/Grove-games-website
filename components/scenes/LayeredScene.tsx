"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { SceneConfig, SpriteAnimationType } from "@/data/scenes";

const spriteAnimationClass: Record<SpriteAnimationType, string> = {
  drift: "animate-cloud-drift",
  sway: "animate-flag-sway",
  flicker: "animate-pulse",
  train: "animate-train-pass",
  shimmer: "animate-water-shimmer",
};

interface LayeredSceneProps {
  scene: SceneConfig;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

/**
 * Renders independent background, midground, foreground, and animated sprite
 * layers with depth-based pointer parallax and crisp pixel-art edge support.
 * No CSS colour filters or UI overlays are baked into the artwork itself.
 */
export function LayeredScene({
  scene,
  priority = false,
  className = "",
  imageClassName = "",
}: LayeredSceneProps) {
  const bgRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      const applyLayer = (
        el: HTMLDivElement | null,
        factor: number | undefined,
      ) => {
        if (!el || !factor) return;
        const tx = nx * -10 * factor;
        const ty = ny * -6 * factor;
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      };

      applyLayer(bgRef.current, scene.background.parallaxFactor);
      applyLayer(midRef.current, scene.midground?.parallaxFactor);
      applyLayer(fgRef.current, scene.foreground?.parallaxFactor);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [
    scene.background.parallaxFactor,
    scene.midground?.parallaxFactor,
    scene.foreground?.parallaxFactor,
  ]);

  const layers = [
    { key: "background", layer: scene.background, ref: bgRef },
    ...(scene.midground?.src
      ? [{ key: "midground", layer: scene.midground, ref: midRef }]
      : []),
    ...(scene.foreground?.src
      ? [{ key: "foreground", layer: scene.foreground, ref: fgRef }]
      : []),
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {layers.map(({ key, layer, ref }) =>
        layer.src ? (
          <div
            key={key}
            ref={ref}
            className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
          >
            <Image
              src={layer.src}
              alt={layer.alt}
              fill
              priority={priority && key === "background"}
              fetchPriority={priority && key === "background" ? "high" : undefined}
              sizes="100vw"
              style={{ objectPosition: layer.objectPosition ?? "center" }}
              className={`object-cover ${layer.pixelArt ? "pixelated" : ""} ${imageClassName}`}
            />
          </div>
        ) : null,
      )}

      {/* Independent animated sprite layers (activated as soon as sprite assets are supplied) */}
      {scene.sprites.map((sprite) =>
        sprite.src ? (
          <div
            key={sprite.id}
            className={`absolute ${sprite.positionClass} ${spriteAnimationClass[sprite.animation]}`}
          >
            <Image
              src={sprite.src}
              alt={sprite.alt}
              fill
              sizes="25vw"
              className={`object-contain ${sprite.pixelArt ? "pixelated" : ""}`}
            />
          </div>
        ) : null,
      )}
    </div>
  );
}
