import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { HeroSceneClient } from "@/components/sections/HeroSceneClient";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#061B22] pt-24 pb-14 sm:pt-28 sm:pb-16 lg:min-h-[100svh]"
    >
      <HeroSceneClient />

      {/* Lower-left Hero Copy matching reference placement */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-10 sm:px-8 lg:px-12 lg:pt-14 xl:px-16">
        <div className="max-w-[580px] animate-fade-in-up">
          <div className="flex items-center gap-4">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#F5E6CF]/95 sm:text-xs">
              A GAME STUDIO FROM INDIA
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-24 bg-[#FFB547]/80 sm:block"
            />
          </div>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-[clamp(2.25rem,3.85vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.015em] uppercase text-[#F5E6CF]"
          >
            <span className="block sm:whitespace-nowrap">EVERYDAY INDIA.</span>
            <span className="mt-1 block text-[#FFB547] sm:whitespace-nowrap">
              PLAYABLE WORLDS.
            </span>
          </h1>

          <p className="mt-4 max-w-[460px] text-[0.95rem] leading-[1.6] text-[#F5E6CF]/90 sm:text-base">
            We turn familiar moments, places and ideas around us into original,
            deeply playable game experiences.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/games"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFB547] px-5 py-2.5 text-[13px] font-semibold text-[#061B22] transition-colors duration-200 hover:bg-[#FFD486]"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Explore Our Games</span>
            </Link>

            <Link
              href="/our-world"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5E6CF]/35 bg-[#061B22]/55 px-5 py-2.5 text-[13px] font-medium text-[#F5E6CF] transition-colors duration-200 hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              <span>Our World</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
