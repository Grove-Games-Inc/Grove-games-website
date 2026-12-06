"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import type { GameEntry } from "@/data/games";

interface GameDetailClientProps {
  game: GameEntry;
  relatedGames: readonly GameEntry[];
}

export function GameDetailClient({
  game,
  relatedGames,
}: GameDetailClientProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const shots =
    game.screenshots.length > 0
      ? game.screenshots
      : [
          {
            src: game.heroImage,
            alt: game.coverAlt,
            classification: game.coverClassification,
          },
        ];

  const activeShot = shots[activeIndex] ?? shots[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + shots.length) % shots.length);
  }, [shots.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % shots.length);
  }, [shots.length]);

  // Keyboard navigation for fullscreen media viewer & trailer modal
  useEffect(() => {
    if (!lightboxOpen && !trailerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setTrailerOpen(false);
      } else if (lightboxOpen && e.key === "ArrowLeft") {
        handlePrev();
      } else if (lightboxOpen && e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, trailerOpen, handlePrev, handleNext]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (delta > 45) handlePrev();
    if (delta < -45) handleNext();
    touchStartX.current = null;
  };

  return (
    <>
      <Link
        href="/games"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#C6CECA] transition-colors hover:text-[#FFB547]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All Games</span>
      </Link>

      {/* Above-the-fold 35:65 composition (4 cols text : 8 cols artwork) */}
      <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Section (~35%) */}
        <div className="flex flex-col lg:col-span-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              style={{
                borderColor: `${game.theme.primary}88`,
                backgroundColor: game.theme.surface,
              }}
              className="inline-flex items-center rounded-md border px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F5E6CF]"
            >
              {game.status}
            </span>
            <span className="text-xs font-medium text-[#8C9D9B]">
              {game.region}
            </span>
          </div>

          {game.logo ? (
            <div className="mt-4">
              <Image
                src={game.logo}
                alt={game.title}
                width={260}
                height={90}
                className="h-auto max-h-20 w-auto object-contain"
              />
              <h1 className="sr-only">{game.title}</h1>
            </div>
          ) : (
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl lg:leading-[1.05]">
              {game.title}
            </h1>
          )}

          <p
            style={{ color: game.theme.primary }}
            className="mt-2 font-display text-base font-semibold"
          >
            {game.tagline}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-[#C6CECA] sm:text-base">
            {game.shortDescription}
          </p>

          {/* Verified Primary Actions (no fake trailers/downloads) */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {game.playUrl && (
              <a
                href={game.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#FFB547] px-5 py-2.5 text-sm font-semibold text-[#061B22] transition-colors hover:bg-[#FFD486]"
              >
                <span>Play Prototype</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {game.trailer && (
              <button
                type="button"
                onClick={() => {
                  setVideoReady(false);
                  setTrailerOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-[#FFB547]/65 bg-[#FFB547]/10 px-5 py-2.5 text-sm font-semibold text-[#FFB547] transition-colors hover:bg-[#FFB547] hover:text-[#061B22]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Watch Trailer</span>
              </button>
            )}

            {game.downloadUrl && (
              <a
                href={game.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#465A55] bg-[#0D282E] px-5 py-2.5 text-sm font-medium text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download</span>
              </a>
            )}

            {!game.playUrl && !game.trailer && !game.downloadUrl && (
              <span className="inline-flex items-center rounded-md border border-[#465A55] bg-[#0D282E]/80 px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase text-[#C6CECA]">
                {game.status} &mdash; Coming Soon
              </span>
            )}
          </div>

          {/* Platform & Genre Metadata */}
          <div className="mt-8 border-t border-white/10 pt-5 text-xs text-[#8C9D9B]">
            <p className="font-medium text-[#C6CECA]">
              {game.platforms.join(" · ")}
            </p>
            <p className="mt-1.5">{game.genres.join(" • ")}</p>
          </div>
        </div>

        {/* Right Section (~65%) — Media Gallery & Expandable Viewer */}
        <div className="lg:col-span-8">
          <div
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="group relative aspect-video w-full overflow-hidden rounded-lg border border-[#465A55]/75 bg-[#041419]"
          >
            <Image
              src={activeShot.src}
              alt={activeShot.alt}
              fill
              priority
              style={{ objectPosition: game.heroPosition }}
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />

            {/* Explicit Media Authenticity Classification */}
            <span className="absolute top-3 left-3 rounded-md border border-white/20 bg-[#041419]/85 px-2.5 py-1 text-[11px] font-medium text-[#C6CECA]">
              {activeShot.classification}
            </span>

            {/* Fullscreen Expand Button */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open fullscreen gallery for ${game.title}`}
              className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-[#041419]/80 px-3 py-1.5 text-xs font-medium text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Expand</span>
            </button>

            {/* Previous / Next Gallery Controls when multiple shots exist */}
            {shots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-white/20 bg-[#041419]/75 text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-white/20 bg-[#041419]/75 text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {shots.length > 1 && (
            <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {shots.map((shot, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={`${shot.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View media ${idx + 1} of ${game.title}`}
                    className={`relative aspect-video overflow-hidden rounded-md border transition-colors ${
                      selected
                        ? "border-[#FFB547] ring-1 ring-[#FFB547]/50"
                        : "border-[#465A55]/60 opacity-75 hover:border-white/40 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="20vw"
                      className="object-cover object-center"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Extended Content Below the Fold */}
      <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section aria-labelledby="about-game-heading">
            <h2
              id="about-game-heading"
              className="font-display text-2xl font-bold text-[#F5E6CF]"
            >
              About {game.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#C6CECA]">
              {game.fullDescription}
            </p>
          </section>

          {game.mechanics.length > 0 && (
            <section aria-labelledby="mechanics-heading">
              <h2
                id="mechanics-heading"
                className="font-display text-xl font-bold text-[#F5E6CF]"
              >
                Core Gameplay Mechanics
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#C6CECA] sm:text-base">
                {game.mechanics.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      style={{ backgroundColor: game.theme.primary }}
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="space-y-6 lg:col-span-5">
          {game.features.length > 0 && (
            <section
              aria-labelledby="features-heading"
              className="rounded-lg border border-[#465A55]/65 bg-[#0D282E]/60 p-6"
            >
              <h2
                id="features-heading"
                className="font-display text-lg font-bold text-[#F5E6CF]"
              >
                Highlights
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#C6CECA]">
                {game.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="text-[#FFB547]" aria-hidden="true">
                      &bull;
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="rounded-lg border border-[#465A55]/65 bg-[#0D282E]/40 p-6 text-sm text-[#C6CECA]">
            <h2 className="font-display text-base font-bold text-[#F5E6CF]">
              Support &amp; Information
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#8C9D9B]">
              Have feedback on a playable prototype or need support?
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium">
              <Link href="/contact" className="text-[#FFB547] hover:underline">
                Game Support &rarr;
              </Link>
              <Link href="/privacy" className="text-[#C6CECA] hover:text-[#FFB547]">
                Privacy Policy
              </Link>
            </div>
          </section>
        </div>
      </div>

      {/* Related Grove Games */}
      {relatedGames.length > 0 && (
        <section
          aria-labelledby="related-games-heading"
          className="mt-16 border-t border-white/10 pt-12"
        >
          <h2
            id="related-games-heading"
            className="font-display text-2xl font-bold text-[#F5E6CF]"
          >
            More from Grove Games
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {relatedGames.map((rel) => (
              <Link
                key={rel.slug}
                href={`/games/${rel.slug}`}
                className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-[#465A55]/70 bg-[#0D282E] transition-colors hover:border-[#FFB547]"
              >
                <Image
                  src={rel.coverImage}
                  alt={rel.coverAlt}
                  fill
                  style={{ objectPosition: rel.coverPosition }}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041419]/95 via-[#041419]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-base font-bold text-[#F5E6CF] group-hover:text-[#FFB547]">
                    {rel.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#C6CECA]">{rel.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Media Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${game.title} fullscreen media viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041419]/95 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="mb-3 flex items-center justify-between text-xs text-[#C6CECA]">
              <span>
                {game.title} &mdash; {activeIndex + 1} / {shots.length} (
                {activeShot.classification})
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#465A55] text-[#F5E6CF] hover:border-[#FFB547] hover:text-[#FFB547]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-[#465A55] bg-black">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
              {shots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-white/25 bg-[#041419]/80 text-[#F5E6CF] hover:border-[#FFB547] hover:text-[#FFB547]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-white/25 bg-[#041419]/80 text-[#F5E6CF] hover:border-[#FFB547] hover:text-[#FFB547]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Trailer Playback Modal (only rendered if game.trailer exists) */}
      {trailerOpen && game.trailer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${game.title} trailer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041419]/95 p-4"
          onClick={() => setTrailerOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between text-xs text-[#C6CECA]">
              <span>{game.title} — Trailer</span>
              <button
                type="button"
                onClick={() => setTrailerOpen(false)}
                aria-label="Close trailer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#465A55] text-[#F5E6CF] hover:border-[#FFB547] hover:text-[#FFB547]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-[#465A55] bg-black">
              {!videoReady && (
                <div className="absolute inset-0 flex items-center justify-center text-xs text-[#8C9D9B]">
                  Loading trailer...
                </div>
              )}
              <video
                src={game.trailer}
                controls
                autoPlay
                playsInline
                onCanPlay={() => setVideoReady(true)}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
