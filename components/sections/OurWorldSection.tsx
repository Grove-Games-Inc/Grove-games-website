"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Flame,
  Sparkles,
  Store,
  Trees,
  Waves,
  Wrench,
} from "lucide-react";
import { gamesCatalogue, worldRegions, type WorldRegion } from "@/data/games";

const regionIcons: Record<WorldRegion, typeof Store> = {
  Streets: Store,
  Ghats: Waves,
  Festivals: Sparkles,
  Playgrounds: Trees,
  Workshop: Wrench,
  Kitchen: Flame,
};

export function OurWorldSection({ asPageHeading = false }: { asPageHeading?: boolean }) {
  const [activeRegionId, setActiveRegionId] = useState<WorldRegion>("Streets");
  const [zoomed, setZoomed] = useState(false);

  const activeRegion =
    worldRegions.find((r) => r.id === activeRegionId) ?? worldRegions[0];
  const regionGames = gamesCatalogue.filter((g) =>
    activeRegion.gameSlugs.includes(g.slug),
  );

  const HeadingTag = asPageHeading ? "h1" : "h2";

  const handleSelectRegion = (id: WorldRegion) => {
    setActiveRegionId(id);
    setZoomed(true);
  };

  return (
    <section
      id="our-world"
      aria-labelledby="our-world-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#061B22] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column — Accessible 6-Location List */}
          <div className="relative z-10 lg:col-span-5">
            <HeadingTag
              id="our-world-heading"
              className="font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl"
            >
              Our World
            </HeadingTag>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#C6CECA]">
              A connected universe of playful worlds, inspired by the people,
              places and everyday life around us.
            </p>

            {/* 6-Location Accessible Tab List */}
            <div
              className="mt-7 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1"
              role="tablist"
              aria-label="Our World locations"
            >
              {worldRegions.map((region) => {
                const Icon = regionIcons[region.id];
                const isSelected = region.id === activeRegionId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectRegion(region.id)}
                    className={`group flex w-full items-center gap-3.5 rounded-xl px-3 py-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? "bg-[#FFB547]/10"
                        : "hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isSelected
                          ? "text-[#FFB547]"
                          : "text-[#D99A39]/80 group-hover:text-[#FFB547]"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div>
                      <p
                        className={`font-display text-base font-semibold transition-colors ${
                          isSelected ? "text-[#FFB547]" : "text-[#F5E6CF]"
                        }`}
                      >
                        {region.name}
                      </p>
                      <p className="text-xs text-[#8C9D9B]">
                        ({region.gamesLabel})
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Region Summary & Direct Game Links */}
            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs leading-relaxed text-[#C6CECA]">
                  {activeRegion.description}
                </p>
                {zoomed && (
                  <button
                    type="button"
                    onClick={() => setZoomed(false)}
                    className="shrink-0 text-[11px] font-medium text-[#8C9D9B] underline hover:text-[#FFB547]"
                  >
                    Reset view
                  </button>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {regionGames.map((game) => (
                  <Link
                    key={game.slug}
                    href={`/games/${game.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB547]/45 bg-[#FFB547]/10 px-3.5 py-1 text-xs font-medium text-[#FFB547] transition-colors hover:bg-[#FFB547] hover:text-[#061B22]"
                  >
                    <span>{game.title}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Seamless Miniature Banyan Tree Neighbourhood with Depth Camera */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden [mask-image:radial-gradient(ellipse_82%_80%_at_50%_50%,black_55%,transparent_100%)]">
              <div
                style={{
                  transformOrigin: activeRegion.cameraFocus,
                  transform: zoomed ? "scale(1.16)" : "scale(1)",
                }}
                className="relative h-full w-full transition-transform duration-700 ease-out"
              >
                <Image
                  src="/images/world-diorama.jpg"
                  alt="Miniature Indian banyan tree neighbourhood containing workshop, courtyard, rangoli, chai stall, rope bridge, swing, and festive stage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center saturate-[1.08]"
                />
              </div>
            </div>

            {/* Interactive Location Hotspots */}
            {worldRegions.map((region) => {
              const isSelected = region.id === activeRegionId;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => handleSelectRegion(region.id)}
                  style={{
                    top: region.pinPosition.top,
                    left: region.pinPosition.left,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md transition-all duration-200 ${
                    isSelected
                      ? "scale-110 border-[#FFB547] bg-[#FFB547] text-[#061B22] shadow-lg shadow-[#FFB547]/30"
                      : "border-white/30 bg-[#061B22]/80 text-[#F5E6CF] hover:border-[#FFB547] hover:text-[#FFB547]"
                  }`}
                >
                  {region.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
