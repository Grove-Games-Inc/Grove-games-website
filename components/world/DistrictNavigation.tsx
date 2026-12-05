"use client";

import { worldDistricts, type WorldDistrict } from "@/data/worldDistricts";

interface DistrictNavigationProps {
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (district: WorldDistrict) => void;
  onHover: (id: string | null) => void;
}

/**
 * Compact, unobtrusive horizontal district bar anchored along the bottom of
 * the Our World viewport — no heavy cards, borders, or dashboard chrome.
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
      className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5"
    >
      {worldDistricts.map((district) => {
        const isSelected = selectedId === district.id;
        const isHovered = hoveredId === district.id;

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
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
              isSelected
                ? "bg-[#FFB547] font-semibold text-[#061B22]"
                : isHovered
                  ? "bg-[#0D282E] text-[#F5E6CF]"
                  : "text-[#C6CECA] hover:bg-[#0D282E]/70 hover:text-[#F5E6CF]"
            }`}
          >
            <span className="mr-1.5 text-[10px] opacity-65">
              {district.number}
            </span>
            <span>{district.name}</span>
          </button>
        );
      })}
    </nav>
  );
}
