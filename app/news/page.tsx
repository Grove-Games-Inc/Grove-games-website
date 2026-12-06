import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LayeredScene } from "@/components/scenes/LayeredScene";
import { NewsGridClient } from "@/components/sections/NewsGridClient";
import { sceneManifest } from "@/data/scenes";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Development stories, game updates, and what's next at Grove Games.",
};

export default function NewsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F2ECE1]">
      <Header />
      <main id="main-content" className="relative flex-1 overflow-hidden pt-28 pb-24 sm:pt-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[400px]">
          <LayeredScene scene={sceneManifest.news} imageClassName="opacity-35" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061B22] via-[#061B22]/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061B22] via-[#061B22]/45 to-[#041419]/75"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F2ECE1] sm:text-5xl">
              News and updates
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#C6D0CD] sm:text-base">
              Development stories, playtest results, and updates from the
              studio.
            </p>
          </div>

          <div className="mt-8">
            <NewsGridClient />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
