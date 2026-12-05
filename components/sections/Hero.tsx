import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Play } from "lucide-react";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-night-canopy pt-[5.75rem] pb-7 sm:pt-[6.25rem] sm:pb-8 lg:h-[100svh] lg:min-h-[720px] lg:max-h-[960px] lg:pt-[6.5rem] lg:pb-8"
    >
      {/* Subtle atmospheric canopy radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_42%_at_50%_18%,rgba(24,39,26,0.44),transparent_70%)]"
      />

      {/* Subtle dark earth bed at the bottom anchoring the roots, matching reference.jpg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-earth-soil via-forest-black/85 to-transparent"
      />

      {/* Centered display typography matching reference.jpg */}
      <div className="relative z-20 mx-auto max-w-4xl px-5 text-center sm:px-8 animate-fade-in-up">
        <h1
          id="hero-heading"
          className="font-display text-[2.125rem] font-bold leading-[1.06] tracking-display text-ivory-white sm:text-[3.125rem] md:text-[3.625rem] lg:text-[4rem] xl:text-[4.375rem]"
        >
          <span className="block">Worlds Growing</span>
          <span className="block">
            from the{" "}
            <span className="relative inline-block">
              Ground.
              {/* Organic tapered moss brushstroke matching reference.jpg */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full sm:-bottom-2 sm:h-3 lg:-bottom-2.5 lg:h-3.5"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 11.5C64 4.5 152 3 236 8.5"
                  stroke="#9CA674"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.92"
                />
              </svg>
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-[0.875rem] leading-[1.55] text-text-secondary/90 sm:mt-5 sm:max-w-xl sm:text-[0.95rem] lg:text-[1.025rem]">
          Inventive, playful and deeply human games
          <br className="hidden sm:inline" /> rooted in everyday life and
          boundless imagination.
        </p>
      </div>

      {/* Clean floating root-world artwork proportioned to fit above the fold at 1536x864 */}
      <div
        id="our-world"
        className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-1 items-center justify-center px-3 py-2 sm:px-6 lg:px-10"
      >
        {/* Warm golden root underglow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[20%] bottom-[6%] h-[32%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(228,190,112,0.22)_0%,rgba(201,138,58,0.08)_50%,transparent_75%)] blur-2xl animate-root-breathe"
        />

        <div className="relative aspect-video w-full max-h-[44svh] min-h-[200px] overflow-hidden sm:max-h-[47svh] lg:h-full lg:max-h-[450px]">
          <Image
            src="/images/hero-world.webp"
            alt="Floating miniature Indian world resting on ancient banyan roots with a windmill workshop, cricket pitch, courtyard house, chai stall, and kites"
            fill
            priority
            fetchPriority="high"
            quality={90}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1120px"
            className="object-contain object-center select-none"
          />

          {/* Seamless edge vignettes so artwork melts into the dark canopy and soil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-night-canopy via-night-canopy/45 to-transparent sm:h-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-earth-soil/95 via-night-canopy/55 to-transparent sm:h-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-night-canopy to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-night-canopy to-transparent sm:w-20"
          />
        </div>
      </div>

      {/* Bottom centered story action and downward scroll cue matching reference.jpg */}
      <div className="relative z-20 mx-auto flex flex-col items-center gap-2.5 px-5 sm:gap-3">
        <Link
          href="#studio"
          className="group inline-flex min-h-11 items-center gap-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-ivory-white/90 transition-colors duration-200 hover:text-antique-gold"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory-white/45 transition-colors duration-200 group-hover:border-antique-gold group-hover:bg-antique-gold/10">
            <Play
              className="ml-0.5 h-3.5 w-3.5 text-ivory-white transition-colors group-hover:text-antique-gold"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </span>
          <span>WATCH OUR STORY</span>
        </Link>

        <Link
          href="#studio"
          aria-label="Scroll to studio introduction"
          className="inline-flex h-8 w-8 items-center justify-center text-ivory-white/60 transition-colors hover:text-antique-gold animate-scroll-nudge"
        >
          <ChevronDown className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
