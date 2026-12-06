"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { gamesCatalogue } from "@/data/games";
import { worldJourneyChapters, type JourneyChapter } from "@/data/worldJourney";

function interpolateCamera(progress: number) {
  const chapters = worldJourneyChapters;
  if (progress <= 0) return chapters[0].camera;
  if (progress >= 1) return chapters[chapters.length - 1].camera;

  for (let i = 0; i < chapters.length - 1; i++) {
    const a = chapters[i];
    const b = chapters[i + 1];
    if (progress >= a.progressAt && progress <= b.progressAt) {
      const span = b.progressAt - a.progressAt || 1;
      const t = (progress - a.progressAt) / span;
      // Smoothstep easing between chapter waypoints
      const ease = t * t * (3 - 2 * t);
      return {
        x: a.camera.x + (b.camera.x - a.camera.x) * ease,
        y: a.camera.y + (b.camera.y - a.camera.y) * ease,
        z: a.camera.z + (b.camera.z - a.camera.z) * ease,
      };
    }
  }
  return chapters[0].camera;
}

function getActiveChapter(progress: number): JourneyChapter {
  let closest = worldJourneyChapters[0];
  let minDiff = Infinity;
  for (const ch of worldJourneyChapters) {
    const diff = Math.abs(progress - ch.progressAt);
    if (diff < minDiff) {
      minDiff = diff;
      closest = ch;
    }
  }
  return closest;
}

export function WorldJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const worldStageRef = useRef<HTMLDivElement>(null);

  const [activeChapterId, setActiveChapterId] = useState(
    worldJourneyChapters[0].id,
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Scroll-scrubbed damped 3D camera traversal (no React re-renders per frame)
  useEffect(() => {
    if (reducedMotion) return;

    let targetProgress = 0;
    let currentProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let rafId: number | null = null;
    let lastChapterId = worldJourneyChapters[0].id;

    const updateTargetFromScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetProgress = raw;
    };

    const tick = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      currentProgress += (targetProgress - currentProgress) * 0.1;
      const cam = interpolateCamera(currentProgress);

      if (worldStageRef.current) {
        worldStageRef.current.style.transform = `translate3d(${(cam.x + pointerX).toFixed(2)}px, ${(cam.y + pointerY).toFixed(2)}px, ${cam.z.toFixed(1)}px)`;
      }

      const active = getActiveChapter(currentProgress);
      if (active.id !== lastChapterId) {
        lastChapterId = active.id;
        setActiveChapterId(active.id);
      }

      // Sync progress indicator only when meaningfully changed
      setScrollProgress((prev) =>
        Math.abs(prev - currentProgress) > 0.01 ? currentProgress : prev,
      );

      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * -18;
      pointerY = (e.clientY / window.innerHeight - 0.5) * -10;
    };

    const onVis = () => {
      if (!document.hidden && rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", updateTargetFromScroll, {
      passive: true,
    });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    updateTargetFromScroll();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reducedMotion]);

  const activeChapter = useMemo(
    () =>
      worldJourneyChapters.find((c) => c.id === activeChapterId) ??
      worldJourneyChapters[0],
    [activeChapterId],
  );

  const chapterGames = useMemo(
    () =>
      activeChapter.associatedGameSlugs
        .map((slug) => gamesCatalogue.find((g) => g.slug === slug))
        .filter((g): g is NonNullable<typeof g> => Boolean(g)),
    [activeChapter],
  );

  const jumpToChapter = (chapter: JourneyChapter) => {
    if (!trackRef.current) return;
    const trackTop =
      trackRef.current.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(
      1,
      trackRef.current.offsetHeight - window.innerHeight,
    );
    window.scrollTo({
      top: trackTop + scrollable * chapter.progressAt,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  // Reduced-motion accessible vertical chapter fallback
  if (reducedMotion) {
    return (
      <section
        aria-label="Our World chapters"
        className="bg-[#061B22] pt-28 pb-24"
      >
        <div className="mx-auto max-w-5xl space-y-20 px-5 sm:px-8">
          {worldJourneyChapters.map((ch) => {
            const games = ch.associatedGameSlugs
              .map((s) => gamesCatalogue.find((g) => g.slug === s))
              .filter((g): g is NonNullable<typeof g> => Boolean(g));
            return (
              <article key={ch.id} className="space-y-5 border-t border-white/10 pt-10 first:border-t-0 first:pt-0">
                <p className="text-eyebrow">
                  {ch.number} &middot; {ch.eyebrow}
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F5E6CF]">
                  {ch.title}
                </h2>
                <p className="max-w-xl text-base text-[#C6CECA]">
                  {ch.description}
                </p>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-[#465A55]/70">
                  <Image
                    src={ch.layers[0].src}
                    alt={ch.layers[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="object-cover"
                  />
                </div>
                {games.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {games.map((g) => (
                      <Link
                        key={g.slug}
                        href={`/games/${g.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#FFB547]/60 bg-[#0D282E] px-4 py-2 text-xs font-semibold text-[#FFB547]"
                      >
                        <span>{g.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <div ref={trackRef} className="relative h-[560vh] bg-[#061B22]">
      {/* Pinned 3D Perspective Viewport */}
      <div className="sticky top-0 h-dvh w-full overflow-hidden [perspective:1100px]">
        {/* Subtle atmospheric road/path depth vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_85%_85%_at_50%_50%,transparent_48%,#041419_100%)]"
        />

        {/* 3D World Space Container */}
        <div
          ref={worldStageRef}
          style={{ transformStyle: "preserve-3d" }}
          className="pointer-events-none relative h-full w-full will-change-transform"
        >
          {worldJourneyChapters.map((chapter) => {
            const camZ = scrollProgress * 6000;
            const distFromCam = camZ + chapter.worldZ; // 0 when camera is at chapter
            const opacity =
              distFromCam > 450
                ? Math.max(0, 1 - (distFromCam - 450) / 450)
                : distFromCam < -1800
                  ? Math.max(0, 1 - (-1800 - distFromCam) / 900)
                  : 1;

            return (
              <div
                key={chapter.id}
                style={{
                  transform: `translate3d(${-chapter.camera.x}px, ${-chapter.camera.y}px, ${chapter.worldZ}px)`,
                  transformStyle: "preserve-3d",
                  opacity,
                }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {chapter.layers.map((layer, idx) => (
                  <div
                    key={`${chapter.id}-${idx}`}
                    style={{
                      transform: `translate3d(${layer.offsetX}px, ${layer.offsetY}px, ${layer.offsetZ}px)`,
                    }}
                    className={`absolute overflow-hidden rounded-lg border border-white/10 shadow-2xl shadow-black/50 ${layer.widthClass} ${layer.aspectClass}`}
                  >
                    <Image
                      src={layer.src}
                      alt={layer.alt}
                      fill
                      priority={chapter.number === "01"}
                      sizes="(max-width: 768px) 92vw, 75vw"
                      className="object-cover object-center"
                    />
                    {layer.isConceptArt && (
                      <span className="absolute top-2.5 left-2.5 rounded bg-[#041419]/80 px-2 py-0.5 text-[10px] font-medium text-[#C6CECA]">
                        Concept Artwork
                      </span>
                    )}
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Restrained Chapter HUD */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-5 pb-7 sm:px-8 md:flex-row md:items-end lg:px-12 xl:px-16">
          {/* Active Chapter Copy & Game Links */}
          <div className="pointer-events-auto max-w-md rounded-lg bg-[#041419]/75 p-4 backdrop-blur-sm">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FFB547]">
              {activeChapter.number} / 06 &middot; {activeChapter.eyebrow}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F5E6CF] sm:text-3xl">
              {activeChapter.title}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#C6CECA] sm:text-sm">
              {activeChapter.description}
            </p>

            {activeChapter.number === "01" && (
              <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FFB547]">
                <span>Scroll to begin the journey</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </p>
            )}

            {chapterGames.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {chapterGames.map((game) => (
                  <Link
                    key={game.slug}
                    href={`/games/${game.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#FFB547]/65 bg-[#0D282E] px-3 py-1.5 text-xs font-semibold text-[#FFB547] transition-colors hover:bg-[#FFB547] hover:text-[#061B22]"
                  >
                    <span>{game.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}

            {activeChapter.ctaLink && (
              <div className="mt-3">
                <Link
                  href={activeChapter.ctaLink.href}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FFB547] px-4 py-2 text-xs font-semibold text-[#061B22] transition-colors hover:bg-[#FFD486]"
                >
                  <span>{activeChapter.ctaLink.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Minimal Chapter Marker Rail */}
          <nav
            aria-label="Journey chapters"
            className="pointer-events-auto flex items-center gap-1.5 self-start rounded-md bg-[#041419]/75 p-1.5 backdrop-blur-sm md:self-end"
          >
            {worldJourneyChapters.map((ch) => {
              const isActive = ch.id === activeChapter.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(ch)}
                  aria-label={`Jump to ${ch.number} ${ch.title}`}
                  aria-current={isActive ? "step" : undefined}
                  className={`rounded px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? "bg-[#FFB547] text-[#061B22]"
                      : "text-[#C6CECA] hover:bg-[#0D282E] hover:text-[#F5E6CF]"
                  }`}
                >
                  {ch.number}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
