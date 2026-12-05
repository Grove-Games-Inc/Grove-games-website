"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getDistrictById, type WorldDistrict } from "@/data/worldDistricts";
import { DistrictNavigation } from "@/components/world/DistrictNavigation";
import { DistrictInfo } from "@/components/world/DistrictInfo";
import { WorldViewport } from "@/components/world/WorldViewport";

export function WorldExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const districtParam = searchParams.get("district");

  const [selectedDistrict, setSelectedDistrict] =
    useState<WorldDistrict | null>(() => getDistrictById(districtParam));
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedDistrict(getDistrictById(districtParam));
  }, [districtParam]);

  const handleSelectDistrict = (district: WorldDistrict) => {
    setSelectedDistrict(district);
    router.replace(`/our-world?district=${encodeURIComponent(district.id)}`, {
      scroll: false,
    });
  };

  const handleResetView = () => {
    setSelectedDistrict(null);
    router.replace("/our-world", { scroll: false });
  };

  return (
    <section
      aria-label="Our World interactive Grove universe"
      className="relative flex min-h-[calc(100dvh-5rem)] flex-col justify-between overflow-hidden bg-[#061B22] pt-20 pb-8 sm:pt-24"
    >
      <div className="relative mx-auto w-full max-w-[1440px] flex-1 px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Unobtrusive upper-left title block */}
        <div className="relative z-10 max-w-xs lg:absolute lg:top-4 lg:left-12 xl:left-16">
          <p className="text-eyebrow">THE GROVE UNIVERSE</p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-4xl">
            Our World
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#C6CECA] sm:text-sm">
            A growing universe of playful worlds, inspired by the people,
            places and everyday life around us.
          </p>
        </div>

        {/* Dominant 75-85% miniature world stage */}
        <div className="mt-4 lg:mt-0 lg:pl-24">
          <WorldViewport
            selectedDistrict={selectedDistrict}
            hoveredId={hoveredId}
            onSelectDistrict={handleSelectDistrict}
            onHoverDistrict={setHoveredId}
          />
        </div>

        {/* Restrained contextual info panel when a district is selected */}
        {selectedDistrict && (
          <div className="relative z-20 mt-4 lg:absolute lg:bottom-4 lg:left-12 lg:mt-0 xl:left-16">
            <DistrictInfo
              district={selectedDistrict}
              onBack={handleResetView}
            />
          </div>
        )}
      </div>

      {/* Compact bottom district bar */}
      <div className="relative z-10 mx-auto mt-4 w-full max-w-[1440px] border-t border-white/10 px-5 pt-4 sm:px-8 lg:px-12 xl:px-16">
        <DistrictNavigation
          selectedId={selectedDistrict?.id ?? null}
          hoveredId={hoveredId}
          onSelect={handleSelectDistrict}
          onHover={setHoveredId}
        />
      </div>
    </section>
  );
}
