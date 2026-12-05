import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OurWorldSection } from "@/components/sections/OurWorldSection";

export const metadata: Metadata = {
  title: "Our World",
  description:
    "A connected universe of playful worlds inspired by Indian streets, ghats, festivals, and playgrounds.",
};

export default function OurWorldPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061216] text-ivory-white">
      <Header />
      <main id="main-content" className="flex-1 pt-16 sm:pt-20">
        <OurWorldSection asPageHeading />
      </main>
      <Footer />
    </div>
  );
}
