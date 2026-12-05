"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Heart,
  Monitor,
  Play,
  Smartphone,
  X,
} from "lucide-react";
import type { GameEntry } from "@/data/games";

export function GameDetailClient({ game }: { game: GameEntry }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);

  const activeShot = game.screenshots[activeImageIndex] ?? {
    src: game.artwork,
    alt: game.artworkAlt,
  };

  return (
    <>
      <Link
        href="/games"
        className="inline-flex items-center gap-2 text-sm font-medium text-ivory-white/80 transition-colors hover:text-antique-gold"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All Games</span>
      </Link>

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Details Column */}
        <div className="flex flex-col lg:col-span-5">
          <p className="text-eyebrow">
            {game.region} &middot; {game.shortTag}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ivory-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            {game.title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ivory-white/85 sm:text-lg">
            {game.summary}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-sage">
            {game.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => setTrailerOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-full bg-antique-gold px-6 py-3 text-sm font-semibold text-[#07161B] transition-all hover:bg-root-glow"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Watch Trailer</span>
            </button>

            <button
              type="button"
              onClick={() => setWishlisted((prev) => !prev)}
              aria-pressed={wishlisted}
              className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-all ${
                wishlisted
                  ? "border-antique-gold bg-antique-gold/15 text-antique-gold"
                  : "border-white/25 bg-[#0B1E24]/70 text-ivory-white hover:border-antique-gold/70 hover:text-antique-gold"
              }`}
            >
              <span>{wishlisted ? "Wishlisted" : "Wishlist"}</span>
              <Heart
                className={`h-4 w-4 ${wishlisted ? "fill-antique-gold text-antique-gold" : ""}`}
                aria-hidden="true"
              />
            </button>

            {game.playUrl && (
              <a
                href={game.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-antique-gold/60 px-5 py-3 text-sm font-medium text-antique-gold transition-colors hover:bg-antique-gold hover:text-[#07161B]"
              >
                <span>Play Prototype</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Platform & Status Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-xs text-ivory-white/80">
            {game.platforms.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2">
                {idx === 0 && (
                  <Smartphone
                    className="h-3.5 w-3.5 text-antique-gold"
                    aria-hidden="true"
                  />
                )}
                {idx === 1 && (
                  <Monitor
                    className="h-3.5 w-3.5 text-antique-gold"
                    aria-hidden="true"
                  />
                )}
                <span>{item}</span>
                {idx < game.platforms.length - 1 && (
                  <span className="ml-3 text-white/25" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Right Media Preview & Thumbnails */}
        <div className="lg:col-span-7">
          <div className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-[#061216] shadow-2xl shadow-black/50">
            <Image
              src={activeShot.src}
              alt={activeShot.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
            />
            <button
              type="button"
              aria-label={`Play ${game.title} preview`}
              onClick={() => setTrailerOpen(true)}
              className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-antique-gold/80 bg-[#07161B]/80 text-antique-gold backdrop-blur-sm transition-transform duration-200 hover:scale-110 hover:bg-antique-gold hover:text-[#07161B]"
            >
              <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
            </button>
          </div>

          {/* 4 Thumbnail Strip */}
          <div className="mt-4 grid grid-cols-4 gap-3">
            {game.screenshots.map((shot, idx) => {
              const selected = idx === activeImageIndex;
              return (
                <button
                  key={`${shot.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View screenshot ${idx + 1} of ${game.title}`}
                  className={`relative aspect-video overflow-hidden rounded-lg border transition-all ${
                    selected
                      ? "border-antique-gold ring-2 ring-antique-gold/40"
                      : "border-white/15 opacity-75 hover:border-white/40 hover:opacity-100"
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
        </div>
      </div>

      {/* Trailer / Prototype Preview Modal */}
      {trailerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="trailer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setTrailerOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-antique-gold/40 bg-[#07161B] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-eyebrow">{game.status}</p>
                <h2
                  id="trailer-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-ivory-white"
                >
                  {game.title} — {game.subtitle}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setTrailerOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-ivory-white hover:border-antique-gold hover:text-antique-gold"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-5 aspect-video overflow-hidden rounded-xl border border-white/15">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#061216]/70 p-6 text-center">
                <p className="font-display text-lg font-semibold text-ivory-white">
                  Official Gameplay Reel Coming Soon
                </p>
                <p className="mt-2 max-w-md text-sm text-ivory-white/80">
                  {game.title} is currently {game.status.toLowerCase()} at Grove
                  Games.
                </p>
                {game.playUrl && (
                  <a
                    href={game.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-antique-gold px-6 py-2.5 text-sm font-semibold text-[#07161B] hover:bg-root-glow"
                  >
                    <span>Launch Web Prototype</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
