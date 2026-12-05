import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { gamesCatalogue, heritageAccentStyles } from "@/data/games";

export const metadata: Metadata = {
  title: "Games",
  description:
    "Explore early concept worlds and original IP in development at Grove Games.",
};

export default function GamesPage() {
  return (
    <PageShell
      eyebrow="OUR WORLDS"
      title="Worlds Taking Root"
      description="Grove Games is an emerging independent studio. Every project below is an early working concept under exploration — no titles have been publicly announced or released yet."
    >
      <div className="space-y-12">
        {gamesCatalogue.map((game, index) => {
          const accent = heritageAccentStyles[game.accent];
          return (
            <article
              key={game.slug}
              className={`border-t ${accent.border} pt-10 first:border-t-0 first:pt-0`}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-xs tracking-[0.2em] text-muted-sage">
                      0{index + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-2 border px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase ${accent.badge}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />
                      {game.status}
                    </span>
                    <span className="text-xs text-muted-sage">
                      {game.workingTitleNote}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ivory-white sm:text-3xl">
                    {game.title}
                  </h2>
                  <p className="mt-2 text-base font-medium text-antique-gold/90">
                    {game.tagline}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                    {game.summary}
                  </p>

                  <ul
                    aria-label="Concept themes"
                    className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.16em] uppercase text-muted-sage"
                  >
                    {game.themes.map((theme) => (
                      <li key={theme}>{theme}</li>
                    ))}
                  </ul>
                </div>

                {game.artwork && (
                  <div className="lg:col-span-5">
                    <div className="relative aspect-video w-full overflow-hidden border border-white/10 bg-night-canopy">
                      <Image
                        src={game.artwork}
                        alt={game.artworkAlt ?? game.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-20 border-t border-white/10 pt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <p className="max-w-xl text-sm leading-relaxed text-muted-sage">
          Interested in following our journey as these early worlds mature?
        </p>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-antique-gold transition-colors hover:text-ivory-white"
        >
          GET IN TOUCH
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </PageShell>
  );
}
