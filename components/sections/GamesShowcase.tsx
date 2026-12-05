import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gamesCatalogue } from "@/data/games";

export function GamesShowcase() {
  const spotlightGames = gamesCatalogue.slice(0, 6);

  return (
    <section
      aria-labelledby="worlds-heading"
      className="relative border-t border-white/10 bg-[#07161B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow">OUR GAMES</p>
            <h2
              id="worlds-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ivory-white sm:text-4xl"
            >
              Original Games Inspired by Indian Life
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-sage sm:text-base">
              From roadside chai stalls and brass tiffin routes to golden-hour
              ghats and festive courtyards.
            </p>
          </div>

          <Link
            href="/games"
            className="group inline-flex items-center gap-2 rounded-full border border-antique-gold/60 bg-antique-gold/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-antique-gold transition-all hover:bg-antique-gold hover:text-[#07161B]"
          >
            <span>Explore All {gamesCatalogue.length} Games</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spotlightGames.map((game) => (
            <Link
              key={game.slug}
              href={`/games/${game.slug}`}
              className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/12 bg-[#0B1E24] transition-all duration-300 hover:border-antique-gold/70 hover:shadow-xl hover:shadow-black/40"
            >
              <Image
                src={game.artwork}
                alt={game.artworkAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#051014] via-[#051014]/35 to-transparent"
              />
              {game.playUrl && (
                <span className="absolute top-3.5 right-3.5 rounded-full border border-antique-gold/70 bg-[#07161B]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-antique-gold backdrop-blur-sm">
                  Playable Prototype
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-xl font-bold tracking-tight text-ivory-white transition-colors group-hover:text-antique-gold">
                  {game.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-ivory-white/75">
                  {game.shortTag}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
