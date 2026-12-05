import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { gamesCatalogue, heritageAccentStyles } from "@/data/games";

export const metadata: Metadata = {
  title: "Games",
  description:
    "Explore all 9 original games in development at Grove Games — from JUGAAD and Jalebi Wala to DOR, RANG, Chai Rush Blitz, and Water Woman.",
};

export default function GamesPage() {
  return (
    <PageShell
      eyebrow="OUR GAMES"
      title="Nine Worlds Taking Root"
      description="Rooted in everyday Indian life, folklore, and craft — built across Godot 4, Rust/WebAssembly, and the web. Indian at heart. Universal in play."
    >
      <div className="space-y-12">
        {gamesCatalogue.map((game, index) => {
          const accent = heritageAccentStyles[game.accent];
          return (
            <article
              key={game.slug}
              id={game.slug}
              className={`border-t ${accent.border} pt-10 first:border-t-0 first:pt-0`}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className={game.artwork ? "lg:col-span-7" : "lg:col-span-12"}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-xs tracking-[0.2em] text-muted-sage">
                      {String(index + 1).padStart(2, "0")}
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
                    <span className="text-[11px] tracking-[0.14em] uppercase text-muted-sage">
                      {game.genre} &middot; {game.platform}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-ivory-white sm:text-3xl">
                      {game.title}
                    </h2>
                    <span className="text-sm font-medium tracking-[0.12em] uppercase text-antique-gold/90">
                      {game.subtitle}
                    </span>
                  </div>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                    {game.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <ul
                      aria-label="Game themes"
                      className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.16em] uppercase text-muted-sage"
                    >
                      {game.themes.map((theme) => (
                        <li key={theme}>{theme}</li>
                      ))}
                    </ul>

                    {game.playUrl && (
                      <a
                        href={game.playUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-antique-gold/75 px-5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white transition-colors hover:border-antique-gold hover:bg-antique-gold hover:text-forest-black"
                      >
                        PLAY PROTOTYPE
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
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

      <div className="mt-20 flex flex-col justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
        <p className="max-w-xl text-sm leading-relaxed text-muted-sage">
          Want to collaborate, playtest upcoming builds, or follow our studio?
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
