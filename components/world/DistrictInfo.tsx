"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { gamesCatalogue } from "@/data/games";
import type { WorldDistrict } from "@/data/worldDistricts";

interface DistrictInfoProps {
  district: WorldDistrict;
  onBack: () => void;
}

/**
 * Warm parchment-toned contextual panel matching the approved Our World
 * reference — displayed only when a district is selected.
 */
export function DistrictInfo({ district, onBack }: DistrictInfoProps) {
  const games = district.associatedGameSlugs
    .map((slug) => gamesCatalogue.find((g) => g.slug === slug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const primaryGame = games[0];
  const previewSrc =
    district.closeupImage ?? primaryGame?.coverImage ?? "/images/world-diorama.jpg";
  const previewAlt =
    primaryGame?.coverAlt ?? `${district.name} in the Grove universe`;

  return (
    <aside
      aria-label={`${district.name} details`}
      className="w-full rounded-xl border border-[#C8B287] bg-[#F4E5C6] p-4 text-[#16272B] shadow-2xl shadow-black/45 sm:w-72"
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-display text-xl font-bold tracking-tight text-[#122429]">
          {district.name}
        </h2>
        <button
          type="button"
          onClick={onBack}
          aria-label="Close district panel and return to full world"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#3B4E52] transition-colors hover:bg-[#122429]/10 hover:text-[#122429]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* District Close-Up / Associated Artwork */}
      <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#C8B287]/80 bg-[#061B22]">
        <Image
          src={previewSrc}
          alt={previewAlt}
          fill
          style={{ objectPosition: primaryGame?.coverPosition ?? "center" }}
          sizes="288px"
          className="object-cover"
        />
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#2C3F44]">
        {district.description}
      </p>

      {/* Games Here */}
      <div className="mt-3.5 border-t border-[#16272B]/15 pt-3">
        <p className="text-[11px] font-semibold text-[#3B4E52]">Games here</p>
        <div className="mt-2 space-y-1.5">
          {games.map((game) => (
            <Link
              key={game.slug}
              href={`/games/${game.slug}`}
              className="group flex items-center gap-2.5 rounded-md bg-[#E8D5B0]/70 p-1.5 transition-colors hover:bg-[#DFC79A]"
            >
              <div className="relative h-8 w-12 shrink-0 overflow-hidden rounded">
                <Image
                  src={game.coverImage}
                  alt={game.coverAlt}
                  fill
                  style={{ objectPosition: game.coverPosition }}
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <span className="min-w-0 flex-1 truncate font-display text-xs font-bold text-[#122429]">
                {game.title}
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-[#122429]/70 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>

      {primaryGame && (
        <Link
          href={`/games/${primaryGame.slug}`}
          className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-md bg-[#12363C] px-4 py-2 text-xs font-semibold text-[#F5E6CF] transition-colors hover:bg-[#0D282E]"
        >
          <span>Explore This District</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </aside>
  );
}
