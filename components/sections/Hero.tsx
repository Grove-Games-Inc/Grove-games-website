import Link from "next/link";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { HeroSceneClient } from "@/components/sections/HeroSceneClient";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex flex-col overflow-hidden bg-[#061B22] pt-[4.5rem] md:min-h-[100svh] md:justify-start md:pt-0"
    >
      {/* Master artwork: full 16:9 composition on mobile above copy; full-bleed widescreen on md+ */}
      <HeroSceneClient />

      {/* Hero Content — positioned in the open left-hand sky/ridge area on desktop */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-6 pb-12 sm:px-8 md:pt-[15vh] md:pb-16 lg:px-12 lg:pt-[16vh] xl:px-16">
        <div className="max-w-[540px] animate-fade-in-up">
          <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#F5E6CF] sm:text-xs [text-shadow:0_1px_8px_rgba(4,20,25,0.85)]">
            A GAME STUDIO FROM INDIA
          </p>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-[clamp(2.1rem,3.6vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.015em] uppercase text-[#F5E6CF] [text-shadow:0_2px_14px_rgba(4,20,25,0.8)]"
          >
            <span className="block sm:whitespace-nowrap">EVERYDAY INDIA.</span>
            <span className="mt-1 block text-[#FFB547] sm:whitespace-nowrap">
              PLAYABLE WORLDS.
            </span>
          </h1>

          <p className="mt-4 max-w-[440px] text-[0.95rem] leading-[1.6] text-[#F5E6CF] sm:text-base [text-shadow:0_1px_12px_rgba(4,20,25,0.95)]">
            We turn familiar moments, places and ideas around us into original,
            deeply playable game experiences.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/games"
              className="inline-flex items-center gap-2 rounded-md bg-[#FFB547] px-5 py-2.5 text-[13px] font-semibold text-[#061B22] transition-colors duration-200 hover:bg-[#FFD486]"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Explore Our Games</span>
            </Link>

            <Link
              href="/studio"
              className="inline-flex items-center gap-2 rounded-md border border-[#F5E6CF]/45 bg-[#061B22]/75 px-5 py-2.5 text-[13px] font-medium text-[#F5E6CF] transition-colors duration-200 hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              <span>The Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle bottom scroll cue */}
      <a
        href="#games-showcase"
        aria-label="Scroll to games slate"
        className="relative z-10 mx-auto mt-auto hidden items-center gap-2 pb-6 text-[11px] font-medium tracking-[0.18em] uppercase text-[#F5E6CF]/75 transition-colors hover:text-[#FFB547] md:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
