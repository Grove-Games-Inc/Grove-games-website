"use client";

import { LayeredScene } from "@/components/scenes/LayeredScene";
import { sceneManifest } from "@/data/scenes";

export function HeroSceneClient() {
  return (
    <div className="relative aspect-video w-full overflow-hidden md:absolute md:inset-0 md:aspect-auto md:h-full">
      <LayeredScene scene={sceneManifest.home} priority />
      {/* Subtle bottom edge blend into page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061B22] to-transparent"
      />
    </div>
  );
}
