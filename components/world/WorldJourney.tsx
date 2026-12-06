"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { gamesCatalogue } from "@/data/games";
import { routeChapters, type RouteChapterStop } from "@/lib/world/worldRoute";

// Lazy-load Three.js spatial renderer ONLY on /our-world
const SpatialWorldCanvas = dynamic(
  () =>
    import("@/components/world/SpatialWorldCanvas").then(
      (mod) => mod.SpatialWorldCanvas,
    ),
  { ssr: false },
);

function getClosestChapter(progress: number): RouteChapterStop {
  let best = routeChapters[0];
  let bestDist = Infinity;
  for (const ch of routeChapters) {
    const d = Math.abs(progress - ch.t);
    if (d < bestDist) {
      bestDist = d;
      best = ch;
    }
  }
  return best;
}

export function WorldJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  const [activeChapterId, setActiveChapterId] = useState(routeChapters[0].id);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || webglFailed) return;

    let lastId = routeChapters[0].id;
    const onScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const t = Math.min(1, Math.max(0, -rect.top / scrollable));
      progressRef.current = t;

      const closest = getClosestChapter(t);
      if (closest.id !== lastId) {
        lastId = closest.id;
        setActiveChapterId(closest.id);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion, webglFailed]);

  const activeChapter = useMemo(
    () =>
      routeChapters.find((c) => c.id === activeChapterId) ?? routeChapters[0],
    [activeChapterId],
  );

  const chapterGames = useMemo(
    () =>
      activeChapter.associatedGameSlugs
        .map((slug) => gamesCatalogue.find((g) => g.slug === slug))
        .filter((g): g is NonNullable<typeof g> => Boolean(g)),
    [activeChapter],
  );

  const jumpToChapter = (chapter: RouteChapterStop) => {
    if (!trackRef.current) return;
    const trackTop =
      trackRef.current.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(
      1,
      trackRef.current.offsetHeight - window.innerHeight,
    );
    window.scrollTo({
      top: trackTop + scrollable * chapter.t,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  // Accessible fallback for reduced-motion or WebGL-unsupported devices
  if (reducedMotion || webglFailed) {
    return (
      <section
        aria-label="Our World chapters"
        className="bg-[#061B22] pt-28 pb-24"
      >
        <div className="mx-auto max-w-4xl space-y-16 px-5 sm:px-8">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-[#465A55]/70">
            <Image
              src="/images/scenes/home-master.webp"
              alt="Grove Games Indian valley"
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          {routeChapters.map((ch) => {
            const games = ch.associatedGameSlugs
              .map((s) => gamesCatalogue.find((g) => g.slug === s))
              .filter((g): g is NonNullable<typeof g> => Boolean(g));
            return (
              <article
                key={ch.id}
                className="space-y-3 border-t border-white/10 pt-8"
              >
                <p className="text-eyebrow">
                  {ch.number} &middot; {ch.eyebrow}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#F5E6CF] sm:text-3xl">
                  {ch.title}
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-[#C6CECA] sm:text-base">
                  {ch.description}
                </p>
                {games.length > 0 && (
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {games.map((g) => (
                      <Link
                        key={g.slug}
                        href={`/games/${g.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#FFB547]/60 bg-[#0D282E] px-3.5 py-1.5 text-xs font-semibold text-[#FFB547]"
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
    <div ref={trackRef} className="relative h-[640vh] bg-[#061B22]">
      {/* Pinned Full-Viewport Continuous Spatial World */}
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        <SpatialWorldCanvas
          progressRef={progressRef}
          onWebGLUnsupported={() => setWebglFailed(true)}
        />

        {/* Restrained Editorial Chapter HUD */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-5 pb-7 sm:px-8 md:flex-row md:items-end lg:px-12 xl:px-16">
          <div className="pointer-events-auto max-w-md rounded-lg border border-[#465A55]/60 bg-[#041419]/82 p-4">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FFB547]">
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
              <div className="mt-3 flex flex-wrap gap-2.5">
                <Link
                  href={activeChapter.ctaLink.href}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FFB547] px-4 py-2 text-xs font-semibold text-[#061B22] transition-colors hover:bg-[#FFD486]"
                >
                  <span>{activeChapter.ctaLink.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 rounded-md border border-[#465A55] px-4 py-2 text-xs font-medium text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                >
                  <span>Meet the Studio</span>
                </Link>
              </div>
            )}
          </div>

          {/* Chapter Markers + Skip Journey */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2 self-start md:self-end">
            <nav
              aria-label="Journey chapters"
              className="flex items-center gap-1 rounded-md border border-[#465A55]/60 bg-[#041419]/82 p-1.5"
            >
              {routeChapters.map((ch) => {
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
            <Link
              href="/games"
              className="rounded-md border border-[#465A55]/60 bg-[#041419]/82 px-3 py-2 text-[11px] font-medium text-[#C6CECA] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              Skip to Games
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
