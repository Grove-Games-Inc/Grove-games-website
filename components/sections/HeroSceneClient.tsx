"use client";

import { LayeredScene } from "@/components/scenes/LayeredScene";
import { sceneManifest } from "@/data/scenes";

export function HeroSceneClient() {
  return (
    <div className="relative aspect-video w-full overflow-hidden md:absolute md:inset-0 md:aspect-auto md:h-full">
      <LayeredScene scene={sceneManifest.home} priority enableScrollCamera />

      {/* Locally masked warm lantern glow — hanging branch lantern & cliff lantern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[26%] right-[24.5%] hidden h-20 w-20 animate-pulse rounded-full bg-[#FFB547]/16 blur-xl md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[12%] hidden h-24 w-24 animate-pulse rounded-full bg-[#FFB547]/14 blur-xl md:block"
      />

      {/* Locally masked river water shimmer (strictly over water surface, never over ghats/land) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[11%] left-[27%] hidden h-10 w-56 animate-water-shimmer rounded-full bg-[#FFB547]/12 blur-md mix-blend-screen md:block"
      />

      {/* Subtle atmospheric sky mist drift in upper-left sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12%] left-[14%] hidden h-20 w-72 animate-cloud-drift rounded-full bg-[#F5E6CF]/[0.04] blur-2xl md:block"
      />

      {/* Narrowly targeted local readability scrim behind left hero text & clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_38%_42%_at_21%_36%,rgba(4,20,25,0.62)_0%,rgba(4,20,25,0.28)_55%,transparent_80%)] md:block"
      />

      {/* Smooth bottom transition into Games section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#061B22] to-transparent"
      />
    </div>
  );
}
