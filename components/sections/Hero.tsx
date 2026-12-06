import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { HeroSceneClient } from "@/components/sections/HeroSceneClient";
import { getGameBySlug } from "@/data/games";

export function Hero() {
  const flagshipGame = getGameBySlug("water-woman");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex flex-col overflow-hidden bg-[#061B22] pt-[4.5rem] md:min-h-[100svh] md:justify-end md:pt-0"
    >
      {/* Full-bleed 1080p looping world canvas */}
      <HeroSceneClient />

      {/* Cinema Lower-Third Anchor: leaves center valley, viaduct train & canopy completely open */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-6 pb-8 sm:px-8 md:pb-12 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          {/* Left Monumental Editorial Statement */}
          <div className="max-w-2xl animate-fade-in-up">
            <p className="font-mono-code text-[11px] font-medium tracking-[0.26em] uppercase text-[#FFB547] [text-shadow:0_1px_10px_rgba(4,20,25,0.9)]">
              Independent Game Studio &middot; India
            </p>

            <h1
              id="hero-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4.4vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.025em] text-[#F5E6CF] [text-shadow:0_2px_20px_rgba(4,20,25,0.9)]"
            >
              <span className="block uppercase">Everyday India.</span>
              <span className="font-serif-editorial mt-1 block font-normal italic tracking-[-0.01em] text-[#FFB547]">
                Playable Worlds.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#D8E2DE] sm:text-base [text-shadow:0_1px_12px_rgba(4,20,25,0.95)]">
              We turn familiar moments, places and ideas around us into original,
              deeply playable game experiences.
            </p>
          </div>

          {/* Right Action Cluster + Live Playable Spotlight */}
          <div className="flex flex-col items-start gap-4 md:items-end animate-fade-in-up">
            {flagshipGame && (
              <Link
                href={`/games/${flagshipGame.slug}`}
                className="group flex items-center gap-3.5 rounded-md border border-white/15 bg-[#041419]/85 p-2.5 pr-4 transition-colors duration-200 hover:border-[#FFB547]"
              >
                <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-sm border border-white/10">
                  <Image
                    src={flagshipGame.heroImage}
                    alt={flagshipGame.coverAlt}
                    fill
                    sizes="80px"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#FFB547]"
                    />
                    <span className="font-mono-code text-[10px] font-medium tracking-[0.16em] uppercase text-[#FFB547]">
                      Prototype Live
                    </span>
                  </div>
                  <p className="mt-0.5 font-display text-sm font-bold text-[#F5E6CF] transition-colors group-hover:text-[#FFB547]">
                    {flagshipGame.title}
                  </p>
                </div>
                <ArrowUpRight
                  className="ml-1 h-4 w-4 text-[#8C9D9B] transition-colors group-hover:text-[#FFB547]"
                  aria-hidden="true"
                />
              </Link>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/games"
                className="group inline-flex items-center gap-2 rounded-md bg-[#FFB547] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#061B22] transition-colors duration-200 hover:bg-[#FFD486]"
              >
                <span>Explore 09 Worlds</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/studio"
                className="inline-flex items-center gap-1.5 border-b border-white/30 pb-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5E6CF] transition-colors duration-200 hover:border-[#FFB547] hover:text-[#FFB547]"
              >
                <span>The Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Centered minimal scroll indicator inspired by Housemarque */}
        <div className="mt-6 hidden justify-center md:flex">
          <a
            href="#manifesto"
            aria-label="Scroll down to studio manifesto"
            className="inline-flex flex-col items-center gap-1 text-[10px] font-mono-code tracking-[0.24em] uppercase text-[#F5E6CF]/60 transition-colors hover:text-[#FFB547]"
          >
            <span>Scroll</span>
            <ChevronDown
              className="h-4 w-4 animate-scroll-nudge"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
