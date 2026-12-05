"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { gamesCatalogue } from "@/data/games";
import type { WorldDistrict } from "@/data/worldDistricts";

interface DistrictInfoProps {
  district: WorldDistrict;
  onBack: () => void;
}

export function DistrictInfo({ district, onBack }: DistrictInfoProps) {
  const games = district.associatedGameSlugs
    .map((slug) => gamesCatalogue.find((g) => g.slug === slug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <aside
      aria-label={`${district.name} details`}
      className="rounded-lg border border-[#465A55]/85 bg-[#061B22]/95 p-4 shadow-xl shadow-black/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#FFB547]">
            District {district.number}
          </p>
          <h2 className="mt-0.5 font-display text-xl font-bold text-[#F5E6CF]">
            {district.name}
          </h2>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 rounded-md border border-[#465A55] px-2.5 py-1 text-[11px] font-medium text-[#C6CECA] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden="true" />
          <span>World</span>
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#C6CECA]">
        {district.description}
      </p>

      {/* Associated Grove Games */}
      <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
        {games.map((game) => (
          <Link
            key={game.slug}
            href={`/games/${game.slug}`}
            className="group flex items-center gap-3 rounded-md border border-[#465A55]/60 bg-[#0D282E]/70 p-2 transition-colors hover:border-[#FFB547]"
          >
            <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded">
              <Image
                src={game.coverImage}
                alt={game.coverAlt}
                fill
                style={{ objectPosition: game.coverPosition }}
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-xs font-bold text-[#F5E6CF] group-hover:text-[#FFB547]">
                {game.title}
              </p>
              <p className="truncate text-[11px] text-[#8C9D9B]">
                {game.tagline}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FFB547]">
              <span className="hidden sm:inline">Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
