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

  // Sync URL ?district= changes (including browser back/forward)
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
      className="relative overflow-hidden bg-[#061B22] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left 25-30% (4 cols): Intro & Accessible 7-District Navigation */}
          <div className="lg:col-span-4 xl:col-span-3">
            <DistrictNavigation
              selectedId={selectedDistrict?.id ?? null}
              hoveredId={hoveredId}
              onSelect={handleSelectDistrict}
              onHover={setHoveredId}
              onReset={handleResetView}
            />
          </div>

          {/* Right 70-75% (8-9 cols): Dominant Interactive 2.5D Environment */}
          <div className="relative lg:col-span-8 xl:col-span-9">
            <WorldViewport
              selectedDistrict={selectedDistrict}
              hoveredId={hoveredId}
              onSelectDistrict={handleSelectDistrict}
              onHoverDistrict={setHoveredId}
              onResetView={handleResetView}
            />

            {/* Docked District Info Panel (does not cover the world) */}
            {selectedDistrict && (
              <div className="mt-4 lg:absolute lg:bottom-4 lg:left-4 lg:z-20 lg:mt-0 lg:w-80">
                <DistrictInfo
                  district={selectedDistrict}
                  onBack={handleResetView}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
