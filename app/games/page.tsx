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
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main id="main-content" className="relative flex-1 overflow-hidden pt-28 pb-24 sm:pt-32">
        {/* Upper 35-40% environmental backdrop blending naturally into #061B22 */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[38vh] min-h-[320px] max-h-[440px]">
          <LayeredScene scene={sceneManifest.games} imageClassName="opacity-50" />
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
            <p className="text-eyebrow">Active Slate &middot; 09 Worlds</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl">
              Our{" "}
              <span className="font-serif-editorial font-normal italic text-[#FFB547]">
                Games
              </span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#C6CECA]">
              Original games inspired by Indian life, places and people.
            </p>
          </div>

          <div className="mt-6">
            <Suspense
              fallback={
                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="aspect-[16/10] rounded-lg border border-[#465A55]/40 bg-[#0D282E]/50" />
                  <div className="aspect-[16/10] rounded-lg border border-[#465A55]/40 bg-[#0D282E]/50" />
                  <div className="aspect-[16/10] rounded-lg border border-[#465A55]/40 bg-[#0D282E]/50" />
                  <div className="aspect-[16/10] rounded-lg border border-[#465A55]/40 bg-[#0D282E]/50" />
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
