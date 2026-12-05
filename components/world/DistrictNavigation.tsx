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
import { gamesCatalogue } from "@/data/games";
import { worldDistricts, type WorldDistrict } from "@/data/worldDistricts";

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
}

/**
 * Compact 7-district bottom bar matching the approved reference composition:
 * dark teal pills, thin borders, custom icon, district title, and game names.
 */
export function DistrictNavigation({
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: DistrictNavigationProps) {
  return (
    <nav
      aria-label="Our World districts"
      className="flex gap-2.5 overflow-x-auto pb-1 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0"
    >
      {worldDistricts.map((district) => {
        const Icon = districtIconMap[district.id] ?? Store;
        const isSelected = selectedId === district.id;
        const isHovered = hoveredId === district.id;
        const gameNames = district.associatedGameSlugs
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
            className={`group flex min-w-[168px] shrink-0 items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors duration-200 lg:min-w-0 ${
              isSelected
                ? "border-[#FFB547] bg-[#0D282E]"
                : isHovered
                  ? "border-[#465A55] bg-[#0D282E]/90"
                  : "border-[#465A55]/70 bg-[#061B22]/90 hover:border-[#FFB547]/65"
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors ${
                isSelected
                  ? "border-[#FFB547]/50 bg-[#FFB547]/15 text-[#FFB547]"
                  : "border-[#465A55]/60 bg-[#0D282E] text-[#D99A39] group-hover:text-[#FFB547]"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span
                className={`block truncate font-display text-xs font-semibold ${
                  isSelected ? "text-[#FFB547]" : "text-[#F5E6CF]"
                }`}
              >
                {district.name}
              </span>
              <span className="block truncate text-[10px] text-[#8C9D9B]">
                {gameNames}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
