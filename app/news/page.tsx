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
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main id="main-content" className="relative flex-1 overflow-hidden pt-28 pb-24 sm:pt-32">
        {/* Layered environmental backdrop from scene manifest */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px]">
          <LayeredScene scene={sceneManifest.news} imageClassName="opacity-40" />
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
            <p className="text-eyebrow">Studio Journal</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl">
              News &amp;{" "}
              <span className="font-serif-editorial font-normal italic text-[#FFB547]">
                Dispatches
              </span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#C6CECA]">
              Development stories, game updates, and what&apos;s next at Grove
              Games.
            </p>
          </div>

          <div className="mt-6">
            <NewsGridClient />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
