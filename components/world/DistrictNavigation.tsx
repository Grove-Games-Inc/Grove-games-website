"use client";

import {
  Flame,
  Hammer,
  Sparkles,
  Store,
  Trees,
  Utensils,
  Waves,
} from "lucide-react";
import { worldDistricts, type WorldDistrict } from "@/data/worldDistricts";
import { gamesCatalogue } from "@/data/games";

const districtIconMap: Record<string, typeof Store> = {
  streets: Store,
  ghats: Waves,
  courtyard: Sparkles,
  "festival-lane": Utensils,
  playground: Trees,
  workshop: Hammer,
  "sweet-shop": Flame,
};

interface DistrictNavigationProps {
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (district: WorldDistrict) => void;
  onHover: (id: string | null) => void;
  onReset: () => void;
}

export function DistrictNavigation({
  selectedId,
  hoveredId,
  onSelect,
  onHover,
  onReset,
}: DistrictNavigationProps) {
  return (
    <div className="flex flex-col">
      <p className="text-eyebrow">THE GROVE UNIVERSE</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl">
        Our World
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#C6CECA] sm:text-base">
        A growing universe of playful worlds, inspired by the people, places
        and everyday life around us.
      </p>
      <p className="mt-2 text-xs text-[#8C9D9B]">
        Explore the neighbourhood. Discover the stories and games within it.
      </p>

      {/* Accessible 7-District List */}
      <nav
        aria-label="Our World districts"
        className="mt-6 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1"
      >
        {worldDistricts.map((district) => {
          const Icon = districtIconMap[district.id] ?? Store;
          const isSelected = selectedId === district.id;
          const isHovered = hoveredId === district.id;
          const gameTitles = district.associatedGameSlugs
            .map((slug) => gamesCatalogue.find((g) => g.slug === slug)?.title)
            .filter(Boolean)
            .join(" • ");

          return (
            <button
              key={district.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(district)}
              onMouseEnter={() => onHover(district.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(district.id)}
              onBlur={() => onHover(null)}
              className={`group flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors duration-200 ${
                isSelected
                  ? "border-[#FFB547]/70 bg-[#FFB547]/10"
                  : isHovered
                    ? "border-[#465A55] bg-[#0D282E]/80"
                    : "border-transparent hover:border-[#465A55]/60 hover:bg-[#0D282E]/50"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors ${
                  isSelected
                    ? "text-[#FFB547]"
                    : "text-[#D99A39]/80 group-hover:text-[#FFB547]"
                }`}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-[#8C9D9B]">
                    {district.number}
                  </span>
                  <span
                    className={`truncate font-display text-sm font-semibold ${
                      isSelected ? "text-[#FFB547]" : "text-[#F5E6CF]"
                    }`}
                  >
                    {district.name}
                  </span>
                </div>
                <p className="truncate text-[11px] text-[#8C9D9B]">
                  {gameTitles}
                </p>
              </div>
            </button>
          );
        })}
      </nav>

      {selectedId && (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 w-fit rounded-md border border-[#465A55] px-3.5 py-1.5 text-xs font-medium text-[#C6CECA] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
        >
          Back to Full World
        </button>
      )}
    </div>
  );
}
