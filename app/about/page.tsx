import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StudioSection } from "@/components/sections/StudioSection";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "About Grove Games — an independent Indian game studio creating original games inspired by Indian life.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#07161B] text-ivory-white">
      <Header />
      <main id="main-content" className="flex-1 pt-16 sm:pt-20">
        <StudioSection asPageHeading />
      </main>
      <Footer />
    </div>
  );
}
