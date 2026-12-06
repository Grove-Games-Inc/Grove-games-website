"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gamesCatalogue } from "@/data/games";

/**
 * Interactive Flagship Slate Index inspired by top indie studio showcases
 * (Supergiant / Panic): numbered catalogue index on the left, live 16:10
 * artwork stage on the right with game-specific accent and direct actions.
 */
export function GamesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeGame = gamesCatalogue[activeIndex] ?? gamesCatalogue[0];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    const count = gamesCatalogue.length;
    let nextIdx: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIdx = (idx + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="games-showcase"
      aria-labelledby="worlds-heading"
      className="relative border-t border-white/10 bg-[#061B22] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow">Active Slate &middot; 09 Worlds</p>
            <h2
              id="worlds-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-4xl"
            >
              Original Games Inspired by Indian Life
            </h2>
          </div>

          <Link
            href="/games"
            className="group inline-flex items-center gap-2 rounded-md border border-[#465A55] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
          >
            <span>All {gamesCatalogue.length} Games</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Desktop Interactive Slate: Index (4 cols) + Stage (8 cols) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Numbered Interactive Index */}
          <div
            role="tablist"
            aria-label="Featured Grove Games slate"
            className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-5"
          >
            {gamesCatalogue.map((game, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={game.slug}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors duration-150 ${
                    isActive ? "bg-[#0D282E]" : "hover:bg-[#0D282E]/50"
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? "text-[#FFB547]" : "text-[#8C9D9B]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block truncate font-display text-base font-bold transition-colors ${
                          isActive
                            ? "text-[#F5E6CF]"
                            : "text-[#C6CECA] group-hover:text-[#F5E6CF]"
                        }`}
                      >
                        {game.title}
                      </span>
                      <span className="block truncate text-xs text-[#8C9D9B]">
                        {game.tagline}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {game.playUrl && (
                      <span className="rounded border border-[#FFB547]/60 bg-[#FFB547]/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase text-[#FFB547]">
                        Playable
                      </span>
                    )}
                    <span className="hidden text-[11px] text-[#8C9D9B] sm:inline">
                      {game.genres[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Flagship Artwork Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-[#465A55]/75 bg-[#041419]">
              <Link
                href={`/games/${activeGame.slug}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden"
              >
                <Image
                  src={activeGame.heroImage}
                  alt={activeGame.coverAlt}
                  fill
                  style={{ objectPosition: activeGame.heroPosition }}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041419] via-[#041419]/20 to-transparent"
                />
                <span className="absolute top-3 left-3 rounded bg-[#041419]/85 px-2.5 py-1 text-[11px] font-medium text-[#C6CECA]">
                  {activeGame.coverClassification}
                </span>
                <span className="absolute top-3 right-3 font-mono text-xs tabular-nums text-[#F5E6CF]/80">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(gamesCatalogue.length).padStart(2, "0")}
                </span>
              </Link>

              <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-end">
                <div className="max-w-lg">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      style={{ color: activeGame.theme.primary }}
                      className="font-semibold"
                    >
                      {activeGame.tagline}
                    </span>
                    <span className="text-[#465A55]" aria-hidden="true">
                      &bull;
                    </span>
                    <span className="text-[#8C9D9B]">
                      {activeGame.genres.join(" / ")}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5E6CF]">
                    {activeGame.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C6CECA]">
                    {activeGame.shortDescription}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  {activeGame.playUrl && (
                    <a
                      href={activeGame.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#FFB547] px-4 py-2 text-xs font-semibold text-[#061B22] transition-colors hover:bg-[#FFD486]"
                    >
                      <span>Play Prototype</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={`/games/${activeGame.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#465A55] bg-[#0D282E] px-4 py-2 text-xs font-semibold text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
