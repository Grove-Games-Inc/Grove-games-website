import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  featuredGames,
  gamesCatalogue,
  heritageAccentStyles,
} from "@/data/games";

export function GamesShowcase() {
  return (
    <section
      aria-labelledby="worlds-heading"
      className="relative border-t border-white/10 bg-[#09100B] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow">IN DEVELOPMENT</p>
            <h2
              id="worlds-heading"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-ivory-white sm:text-4xl"
            >
              WORLDS GROWING IN THE GROVE
            </h2>
          </div>

          <Link
            href="/games"
            className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-antique-gold transition-colors hover:text-ivory-white"
          >
            EXPLORE ALL {gamesCatalogue.length} GAMES
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 border-t border-white/10 pt-12 md:grid-cols-2 lg:grid-cols-3">
          {featuredGames.map((game) => {
            const accent = heritageAccentStyles[game.accent];
            return (
              <article
                key={game.slug}
                className={`flex flex-col border-t ${accent.border} pt-6`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.16em] uppercase ${accent.badge}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                    />
                    {game.status}
                  </span>
                  <span className="text-[11px] tracking-[0.12em] uppercase text-muted-sage">
                    {game.genre}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ivory-white">
                  {game.title}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.14em] uppercase text-antique-gold/90">
                  {game.subtitle}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-sage">
                  {game.summary}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] tracking-[0.14em] uppercase">
                  <span className="text-muted-sage/85">{game.platform}</span>
                  {game.playUrl ? (
                    <a
                      href={game.playUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-antique-gold transition-colors hover:text-ivory-white"
                    >
                      PLAY
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={`/games#${game.slug}`}
                      className="inline-flex items-center gap-1 text-ivory-white/75 transition-colors hover:text-antique-gold"
                    >
                      DETAILS
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
