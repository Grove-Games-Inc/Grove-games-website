import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { HeroSceneClient } from "@/components/sections/HeroSceneClient";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#061B22] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[100svh]"
    >
      <HeroSceneClient />

      {/* Left-aligned Hero Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-[600px] animate-fade-in-up">
          <div className="flex items-center gap-4">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#F5E6CF]/90 sm:text-xs">
              A GAME STUDIO FROM INDIA
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-24 bg-[#FFB547]/75 sm:block"
            />
          </div>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(2.35rem,4vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.015em] uppercase text-[#F5E6CF]"
          >
            <span className="block sm:whitespace-nowrap">EVERYDAY INDIA.</span>
            <span className="mt-1 block text-[#FFB547] sm:whitespace-nowrap">
              PLAYABLE WORLDS.
            </span>
          </h1>

          <p className="mt-5 max-w-[470px] text-[0.98rem] leading-[1.65] text-[#C6CECA] sm:text-[1.0625rem]">
            We turn familiar moments, places and ideas around us into original,
            deeply playable game experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/games"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#FFB547] px-6 py-3 text-sm font-semibold text-[#061B22] shadow-lg shadow-black/30 transition-all duration-200 hover:bg-[#FFD486]"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Explore Our Games</span>
            </Link>

            <Link
              href="/our-world"
              className="inline-flex items-center gap-2 rounded-full border border-[#465A55] bg-[#061B22]/60 px-6 py-3 text-sm font-medium text-[#F5E6CF] backdrop-blur-sm transition-all duration-200 hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              <span>Our World</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
