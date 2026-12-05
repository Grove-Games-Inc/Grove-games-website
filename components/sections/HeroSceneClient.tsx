"use client";

import { LayeredScene } from "@/components/scenes/LayeredScene";
import { sceneManifest } from "@/data/scenes";

export function HeroSceneClient() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <LayeredScene scene={sceneManifest.home} priority />

      {/* Targeted local contrast scrim behind lower-left text only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_55%_at_22%_52%,rgba(6,27,34,0.68)_0%,rgba(6,27,34,0.22)_55%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061B22] to-transparent"
      />
    </div>
  );
}
