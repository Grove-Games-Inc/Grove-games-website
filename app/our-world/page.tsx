import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WorldJourney } from "@/components/world/WorldJourney";

export const metadata: Metadata = {
  title: "Our World",
  description:
    "A scroll-driven cinematic journey through the Indian streets, river ghats, workshops, and festivals that inspire Grove Games.",
};

export default function OurWorldPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main id="main-content" className="flex-1">
        <WorldJourney />
      </main>
      <Footer />
    </div>
  );
}
