import Link from "next/link";
import { ArrowRight, Compass, Sprout, TreePine } from "lucide-react";

const studioPillars = [
  {
    title: "ORIGINAL IP",
    description:
      "Unmistakable worlds conceived from first principles, rooted in authentic Indian storytelling and timeless play.",
    Icon: Sprout,
  },
  {
    title: "RICH WORLDS",
    description:
      "Tactile, lived-in environments shaped by architecture, folklore, craft, and the quiet wonder of everyday life.",
    Icon: Compass,
  },
  {
    title: "LASTING EXPERIENCES",
    description:
      "Thoughtfully crafted games built with patience and depth — made to stay with players long after the credits roll.",
    Icon: TreePine,
  },
] as const;

export function StudioIntro() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="relative bg-forest-black py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle atmospheric top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-antique-gold/25 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-eyebrow">THE STUDIO</p>
            <h2
              id="studio-heading"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-ivory-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            >
              A CREATIVE GROVE FOR NEW WORLDS
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-text-secondary sm:text-[1.0625rem]">
              Grove Games is an independent game studio crafting original game
              worlds — immersive, playful, and built to last.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link
                href="/games"
                className="inline-flex items-center justify-center rounded-full border border-antique-gold/65 px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white transition-colors duration-200 hover:border-antique-gold hover:bg-antique-gold hover:text-forest-black"
              >
                OUR GAMES
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white/80 transition-colors hover:text-antique-gold"
              >
                ABOUT US
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Editorial horizontal studio pillars */}
        <div className="mt-14 grid grid-cols-1 gap-9 border-t border-white/10 pt-12 md:grid-cols-3 md:gap-8 lg:mt-16 lg:gap-14 lg:pt-14">
          {studioPillars.map(({ title, description, Icon }) => (
            <article key={title} className="studio-pillar flex flex-col">
              <div className="studio-pillar__icon mb-5 inline-flex h-10 w-10 items-center justify-center border border-antique-gold/30 text-antique-gold">
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="font-display text-sm font-semibold tracking-[0.2em] uppercase text-ivory-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-sage sm:text-[0.9375rem]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
