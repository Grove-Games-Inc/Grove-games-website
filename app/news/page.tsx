import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NewsGridClient } from "@/components/sections/NewsGridClient";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Development stories, game updates, and what's next at Grove Games.",
};

export default function NewsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#06181F] text-ivory-white">
      <Header />
      <main id="main-content" className="relative flex-1 overflow-hidden pt-28 pb-24 sm:pt-32">
        {/* Atmospheric twilight landscape backdrop matching Screen 6 */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px]">
          <Image
            src="/images/games/dor.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[70%_35%] opacity-40 saturate-[1.08]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#06181F] via-[#06181F]/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#06181F] via-[#06181F]/45 to-[#051319]/75"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-ivory-white sm:text-5xl">
              News &amp; Updates
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ivory-white/85">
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
