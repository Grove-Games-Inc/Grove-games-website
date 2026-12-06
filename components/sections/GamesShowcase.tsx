import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gamesCatalogue } from "@/data/games";

export function GamesShowcase() {
  const spotlightGames = gamesCatalogue.slice(0, 6);

  return (
    <section
      aria-labelledby="worlds-heading"
      className="relative border-t border-white/10 bg-[#061B22] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-eyebrow">OUR GAMES</p>
            <h2
              id="worlds-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-4xl"
            >
              Original Games Inspired by Indian Life
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#8C9D9B] sm:text-base">
              From roadside chai stalls and tiffin routes to golden-hour ghats
              and festive courtyards.
            </p>
          </div>

          <Link
            href="/games"
            className="group inline-flex items-center gap-2 rounded-md border border-[#FFB547]/60 bg-[#FFB547]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFB547] transition-colors hover:bg-[#FFB547] hover:text-[#061B22]"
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
              className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-[#465A55]/70 bg-[#0D282E] transition-colors duration-200 hover:border-[#FFB547]"
            >
              <Image
                src={game.coverImage}
                alt={game.coverAlt}
                fill
                style={{ objectPosition: game.coverPosition }}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#041419]/95 via-[#041419]/35 to-transparent"
              />
              {game.playUrl && (
                <span className="absolute top-3 right-3 rounded-md border border-[#FFB547]/70 bg-[#061B22]/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#FFB547]">
                  Playable Prototype
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-xl font-bold tracking-tight text-[#F5E6CF] transition-colors group-hover:text-[#FFB547]">
                  {game.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#C6CECA]">
                  {game.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
