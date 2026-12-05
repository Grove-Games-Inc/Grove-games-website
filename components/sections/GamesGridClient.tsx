"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  gameCategories,
  gamesCatalogue,
  type GameCategory,
  type GameEntry,
} from "@/data/games";

function GameCard({ game }: { game: GameEntry }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-[#0A1F26] shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:border-antique-gold/80 hover:shadow-xl hover:shadow-black/50"
    >
      <Image
        src={game.artwork}
        alt={game.artworkAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover object-center saturate-[1.1] transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#051217]/95 via-[#051217]/30 to-transparent"
      />
      {game.playUrl && (
        <span className="absolute top-3 right-3 rounded-full border border-antique-gold/75 bg-[#06181F]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] uppercase text-antique-gold">
          Playable
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 px-3.5 pb-3.5 pt-8 text-center">
        <h2 className="font-display text-base font-bold tracking-tight text-ivory-white transition-colors group-hover:text-antique-gold sm:text-lg">
          {game.title}
        </h2>
        <p className="mt-0.5 text-[11px] font-medium text-ivory-white/75">
          {game.shortTag}
        </p>
      </div>
    </Link>
  );
}

export function GamesGridClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GameCategory
  >("All");

  const filteredGames =
    selectedCategory === "All"
      ? gamesCatalogue
      : gamesCatalogue.filter((game) =>
          game.categories.includes(selectedCategory),
        );

  const showMockupTwoRowLayout =
    selectedCategory === "All" && filteredGames.length === 9;
  const topRow = showMockupTwoRowLayout ? filteredGames.slice(0, 4) : [];
  const bottomRow = showMockupTwoRowLayout ? filteredGames.slice(4, 9) : [];

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter games by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        {gameCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-antique-gold text-[#06181F] shadow-md shadow-black/25"
                  : "border border-white/25 bg-[#06181F]/65 text-ivory-white/85 backdrop-blur-sm hover:border-antique-gold/65 hover:text-ivory-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 4-col top row + 5-col bottom row matching Screen 2 of mockup */}
      {showMockupTwoRowLayout ? (
        <div className="mt-7 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topRow.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {bottomRow.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGames.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
