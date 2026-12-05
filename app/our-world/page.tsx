import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GroveEmblem } from "@/components/ui/GroveLogo";
import { WorldExperience } from "@/components/world/WorldExperience";

export const metadata: Metadata = {
  title: "Our World",
  description:
    "Explore the connected miniature Indian neighbourhood of Grove Games — seven districts growing around the ancient banyan tree.",
};

function WorldLoadingFallback() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#061B22] px-5 pt-24 text-center">
      <GroveEmblem className="h-12 w-12 animate-pulse" />
      <p className="mt-4 font-display text-sm font-semibold tracking-[0.2em] uppercase text-[#F5E6CF]">
        Growing our world...
      </p>
    </div>
  );
}

export default function OurWorldPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<WorldLoadingFallback />}>
          <WorldExperience />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
