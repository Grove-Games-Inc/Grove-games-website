"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { gamesCatalogue } from "@/data/games";

/**
 * Full-bleed Ambient Interactive World Switcher combining Supergiant's
 * per-game mood transitions, Housemarque's crisp cinema framing, and
 * Embark's numbered editorial rail.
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
      className="relative overflow-hidden border-t border-white/10 bg-[#041419] py-20 sm:py-28"
    >
      {/* Dynamic Per-Game Full-Bleed Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          key={activeGame.slug}
          src={activeGame.heroImage}
          alt=""
          fill
          sizes="100vw"
          style={{ objectPosition: activeGame.heroPosition }}
          className="object-cover opacity-[0.16] blur-2xl scale-105 transition-opacity duration-700"
        />
        <div
          style={{
            background: `radial-gradient(ellipse 65% 55% at 72% 45%, ${activeGame.theme.primary}22 0%, transparent 72%)`,
          }}
          className="absolute inset-0 transition-colors duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041419] via-[#041419]/65 to-[#041419]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-eyebrow">
                02 &middot; Active Slate &middot;{" "}
                {String(gamesCatalogue.length).padStart(2, "0")} Worlds
              </p>
              <h2
                id="worlds-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl"
              >
                Original Games Inspired by{" "}
                <span className="font-serif-editorial font-normal italic text-[#FFB547]">
                  Indian Life
                </span>
              </h2>
            </div>

            <Link
              href="/games"
              className="group inline-flex items-center gap-2 border-b border-[#465A55] pb-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              <span>Browse Full Slate ({gamesCatalogue.length})</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Interactive Index Rail (4 cols) + Cinema Artwork Stage (8 cols) */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Rail: Numbered Architectural World Switcher */}
          <div
            role="tablist"
            aria-label="Featured Grove Games slate"
            className="divide-y divide-white/10 border-b border-white/10 lg:col-span-4"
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
                  className={`group relative flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors duration-200 ${
                    isActive
                      ? "bg-[#0D282E]/80"
                      : "hover:bg-[#0D282E]/40"
                  }`}
                >
                  {/* Active left accent bar keyed to the game */}
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: isActive
                        ? game.theme.primary
                        : "transparent",
                    }}
                    className="absolute inset-y-1.5 left-0 w-[2px] transition-colors duration-200"
                  />

                  <div className="flex min-w-0 items-baseline gap-3.5 pl-1">
                    <span
                      style={
                        isActive ? { color: game.theme.primary } : undefined
                      }
                      className={`font-mono-code text-xs tabular-nums transition-colors ${
                        isActive ? "" : "text-[#8C9D9B]"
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
                      <span className="font-serif-editorial block truncate text-xs italic text-[#8C9D9B]">
                        {game.tagline}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {game.playUrl && (
                      <span className="rounded-sm border border-[#FFB547]/55 bg-[#FFB547]/10 px-1.5 py-0.5 font-mono-code text-[10px] font-medium tracking-[0.1em] uppercase text-[#FFB547]">
                        Live
                      </span>
                    )}
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-[opacity,transform] duration-200 ${
                        isActive
                          ? "translate-x-0 text-[#FFB547] opacity-100"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Cinema 16:9 Key-Art Showcase + Floating Editorial Metadata */}
          <div className="lg:sticky lg:top-24 lg:col-span-8">
            <div className="relative">
              {/* Architectural corner reticles */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -left-1.5 z-10 h-3 w-3 border-t border-l border-[#F5E6CF]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -right-1.5 z-10 h-3 w-3 border-t border-r border-[#F5E6CF]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-10 h-3 w-3 border-b border-l border-[#F5E6CF]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 z-10 h-3 w-3 border-r border-b border-[#F5E6CF]/45"
              />

              <Link
                href={`/games/${activeGame.slug}`}
                className="group relative block aspect-[16/9] w-full overflow-hidden border border-white/15 bg-[#061B22]"
              >
                <Image
                  src={activeGame.heroImage}
                  alt={activeGame.coverAlt}
                  fill
                  style={{ objectPosition: activeGame.heroPosition }}
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#041419]/85 via-transparent to-[#041419]/20"
                />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span className="rounded-sm bg-[#041419]/85 px-2.5 py-1 font-mono-code text-[10px] tracking-[0.14em] uppercase text-[#C6CECA]">
                    {activeGame.coverClassification}
                  </span>
                  <span className="font-mono-code text-xs tabular-nums text-[#F5E6CF]/85">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(gamesCatalogue.length).padStart(2, "0")}
                  </span>
                </div>
              </Link>
            </div>

            {/* Clean Typographic Readout Directly Under Cinema Canvas */}
            <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span
                    style={{ color: activeGame.theme.primary }}
                    className="font-serif-editorial text-sm italic font-medium"
                  >
                    {activeGame.tagline}
                  </span>
                  <span className="text-white/25" aria-hidden="true">
                    /
                  </span>
                  <span className="font-mono-code text-[11px] tracking-[0.12em] uppercase text-[#8C9D9B]">
                    {activeGame.genres.join(" · ")}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-4xl">
                  {activeGame.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#C6CECA] sm:text-base">
                  {activeGame.shortDescription}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                {activeGame.playUrl && (
                  <a
                    href={activeGame.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#FFB547] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#061B22] transition-colors hover:bg-[#FFD486]"
                  >
                    <span>Play Prototype</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <Link
                  href={`/games/${activeGame.slug}`}
                  className="group inline-flex items-center gap-1.5 rounded-md border border-[#465A55] bg-[#0D282E]/90 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                >
                  <span>Enter World</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
