import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LayeredScene } from "@/components/scenes/LayeredScene";
import { GamesGridClient } from "@/components/sections/GamesGridClient";
import { sceneManifest } from "@/data/scenes";

export const metadata: Metadata = {
  title: "Our Games",
  description:
    "Original games inspired by Indian life, places and people — Water Woman, ChaiRush, Dabba, Rangoli Rush, Dor, Baraat, Jhula, Jugaad, and Jalebi Wala.",
};

export default function GamesPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F2ECE1]">
      <Header />
      <main id="main-content" className="relative flex-1 overflow-hidden pt-28 pb-24 sm:pt-32">
        {/* Upper atmospheric artwork blending into ground */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[36vh] min-h-[300px] max-h-[420px]">
          <LayeredScene scene={sceneManifest.games} imageClassName="opacity-45" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061B22]/90 via-[#061B22]/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061B22] via-[#061B22]/35 to-[#041419]/65"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F2ECE1] sm:text-5xl">
              Our games
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#C6D0CD] sm:text-base">
              Original games inspired by Indian life, places, and people.
            </p>
          </div>

          <div className="mt-8">
            <Suspense
              fallback={
                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="aspect-[16/10] rounded-lg border border-white/10 bg-[#0A2229]" />
                  <div className="aspect-[16/10] rounded-lg border border-white/10 bg-[#0A2229]" />
                  <div className="aspect-[16/10] rounded-lg border border-white/10 bg-[#0A2229]" />
                  <div className="aspect-[16/10] rounded-lg border border-white/10 bg-[#0A2229]" />
                </div>
              }
            >
              <GamesGridClient />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
