import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GamesGridClient } from "@/components/sections/GamesGridClient";

export const metadata: Metadata = {
  title: "Our Games",
  description:
    "Original games inspired by Indian life, places and people — Water Woman, ChaiRush, Dabba, Rangoli Rush, Dor, Baraat, Jhula, Jugaad, and Jalebi Wala.",
};

export default function GamesPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#06181F] text-ivory-white">
      <Header />
      <main id="main-content" className="relative flex-1 overflow-hidden pt-28 pb-24 sm:pt-32">
        {/* Atmospheric scenic top-right backdrop matching Screen 2 */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px]">
          <Image
            src="/images/hero-landscape.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[75%_30%] opacity-45 saturate-[1.1]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#06181F] via-[#06181F]/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#06181F] via-[#06181F]/40 to-[#051319]/75"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-ivory-white sm:text-5xl">
              Our Games
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ivory-white/85">
              Original games inspired by Indian life, places and people.
            </p>
          </div>

          <div className="mt-6">
            <GamesGridClient />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
