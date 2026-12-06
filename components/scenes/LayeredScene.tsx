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
  enableScrollCamera?: boolean;
  className?: string;
  imageClassName?: string;
}

/**
 * Renders independent background, midground, foreground, and animated sprite
 * layers with smooth damped rAF pointer parallax, scroll-driven camera depth,
 * IntersectionObserver/visibility pausing, and crisp pixel-art rendering.
 */
export function LayeredScene({
  scene,
  priority = false,
  enableScrollCamera = false,
  className = "",
  imageClassName = "",
}: LayeredSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollProgress = 0;
    let currentScroll = 0;
    let rafId: number | null = null;
    let isVisible = true;
    let isTabActive = !document.hidden;

    const hasMultiLayer = Boolean(scene.midground?.src || scene.foreground?.src);
    // Subtle overscan (1.028) prevents edge gaps during damped parallax
    const baseScale = hasMultiLayer ? 1.03 : 1.025;

    const applyTransform = (
      el: HTMLDivElement | null,
      factor: number | undefined,
    ) => {
      if (!el) return;
      const effectiveFactor = factor && factor > 0 ? factor : 0.65;
      const tx = currentX * effectiveFactor;
      const ty = currentY * effectiveFactor;
      const scrollScale = enableScrollCamera ? currentScroll * 0.045 : 0;
      const scrollY = enableScrollCamera
        ? currentScroll * -18 * effectiveFactor
        : 0;
      el.style.transform = `scale(${(baseScale + scrollScale).toFixed(4)}) translate3d(${tx.toFixed(2)}px, ${(ty + scrollY).toFixed(2)}px, 0)`;
    };

    const tick = () => {
      if (!isVisible || !isTabActive) {
        rafId = null;
        return;
      }

      // Smooth damped interpolation (60fps rAF without React re-renders)
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      currentScroll += (scrollProgress - currentScroll) * 0.08;

      applyTransform(bgRef.current, scene.background.parallaxFactor || 0.65);
      applyTransform(midRef.current, scene.midground?.parallaxFactor);
      applyTransform(fgRef.current, scene.foreground?.parallaxFactor);

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null && isVisible && isTabActive) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarsePointer || e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * -14;
      targetY = ny * -9;
    };

    const onScroll = () => {
      if (!enableScrollCamera || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(1, rect.height)),
      );
      scrollProgress = progress;
    };

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.02 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    if (enableScrollCamera) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      if (enableScrollCamera) {
        window.removeEventListener("scroll", onScroll);
      }
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [
    enableScrollCamera,
    scene.background.parallaxFactor,
    scene.midground?.src,
    scene.midground?.parallaxFactor,
    scene.foreground?.src,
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
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {layers.map(({ key, layer, ref }) =>
        layer.src ? (
          <div
            key={key}
            ref={ref}
            className="absolute inset-0 will-change-transform"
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

      {/* Independent animated sprite layers (activated when separated sprite assets are supplied) */}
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
