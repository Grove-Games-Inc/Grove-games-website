"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  gamesCatalogue,
  getAvailableGenres,
  type GameEntry,
  type GameGenre,
} from "@/data/games";

const SCROLL_STORAGE_KEY = "grove_games_scroll_y";

function GameCard({
  game,
  prominent = false,
  onNavigate,
}: {
  game: GameEntry;
  prominent?: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={`/games/${game.slug}`}
      onClick={onNavigate}
      className="group relative block aspect-[16/10] overflow-hidden rounded-lg border border-[#465A55]/75 bg-[#0D282E] transition-colors duration-200 focus-visible:border-[#FFB547] hover:border-[#FFB547]"
    >
      <Image
        src={game.coverImage}
        alt={game.coverAlt}
        fill
        loading="eager"
        style={{ objectPosition: game.coverPosition }}
        sizes={
          prominent
            ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
        }
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#041419]/95 via-[#041419]/35 to-transparent"
      />

      {game.playUrl && (
        <span className="font-mono-code absolute top-2.5 right-2.5 rounded-sm border border-[#FFB547]/65 bg-[#041419]/90 px-2 py-0.5 text-[10px] font-medium tracking-[0.12em] uppercase text-[#FFB547]">
          Live
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 px-3.5 pt-8 pb-3.5 text-center">
        <h2
          className={`font-display font-bold tracking-tight text-[#F5E6CF] transition-colors group-hover:text-[#FFB547] ${
            prominent ? "text-base sm:text-lg" : "text-sm sm:text-base"
          }`}
        >
          {game.title}
        </h2>
        <p className="font-serif-editorial mt-0.5 text-xs italic text-[#C6CECA]">
          {game.shortTag}
        </p>
      </div>
    </Link>
  );
}

export function GamesGridClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const availableGenres = getAvailableGenres();

  const genreParam = searchParams.get("genre");
  const initialGenre: "All" | GameGenre =
    genreParam && availableGenres.includes(genreParam as GameGenre)
      ? (genreParam as GameGenre)
      : "All";

  const [selectedGenre, setSelectedGenre] = useState<"All" | GameGenre>(
    initialGenre,
  );

  // Restore scroll position when returning from a game detail page
  useEffect(() => {
    const savedY = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    if (savedY) {
      const y = Number.parseInt(savedY, 10);
      if (!Number.isNaN(y) && y > 0) {
        window.requestAnimationFrame(() => window.scrollTo(0, y));
      }
      sessionStorage.removeItem(SCROLL_STORAGE_KEY);
    }
  }, []);

  const handleSelectGenre = (genre: "All" | GameGenre) => {
    setSelectedGenre(genre);
    const nextUrl =
      genre === "All" ? "/games" : `/games?genre=${encodeURIComponent(genre)}`;
    router.replace(nextUrl, { scroll: false });
  };

  const handleSaveScroll = () => {
    sessionStorage.setItem(SCROLL_STORAGE_KEY, String(window.scrollY));
  };

  const filteredGames =
    selectedGenre === "All"
      ? gamesCatalogue
      : gamesCatalogue.filter((game) => game.genres.includes(selectedGenre));

  const useEditorialRows =
    selectedGenre === "All" && filteredGames.length >= 5;
  const firstRow = useEditorialRows ? filteredGames.slice(0, 4) : [];
  const remainingRows = useEditorialRows ? filteredGames.slice(4) : [];

  return (
    <div>
      {/* Metadata-driven Genre Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter games by genre"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedGenre === "All"}
          onClick={() => handleSelectGenre("All")}
          className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
            selectedGenre === "All"
              ? "bg-[#FFB547] text-[#061B22]"
              : "border border-[#465A55] bg-[#061B22]/75 text-[#C6CECA] hover:border-[#FFB547]/70 hover:text-[#F5E6CF]"
          }`}
        >
          All
        </button>

        {availableGenres.map((genre) => {
          const isActive = selectedGenre === genre;
          return (
            <button
              key={genre}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectGenre(genre)}
              className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                isActive
                  ? "bg-[#FFB547] text-[#061B22]"
                  : "border border-[#465A55] bg-[#061B22]/75 text-[#C6CECA] hover:border-[#FFB547]/70 hover:text-[#F5E6CF]"
              }`}
            >
              {genre}
            </button>
          );
        })}
      </div>

      {/* Scalable 4-card lead row + 5-column rows (matches reference & scales to N games) */}
      {useEditorialRows ? (
        <div className="mt-7 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {firstRow.map((game) => (
              <GameCard
                key={game.slug}
                game={game}
                prominent
                onNavigate={handleSaveScroll}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {remainingRows.map((game) => (
              <GameCard
                key={game.slug}
                game={game}
                onNavigate={handleSaveScroll}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredGames.map((game) => (
            <GameCard
              key={game.slug}
              game={game}
              prominent
              onNavigate={handleSaveScroll}
            />
          ))}
        </div>
      )}
    </div>
  );
}
