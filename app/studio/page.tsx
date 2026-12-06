import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StudioSection } from "@/components/sections/StudioSection";

export const metadata: Metadata = {
  title: "The Studio",
  description:
    "A small, passionate team of builders, artists and storytellers from India creating original games.",
};

export default function StudioPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main id="main-content" className="flex-1 pt-16 sm:pt-20">
        <StudioSection asPageHeading />
      </main>
      <Footer />
    </div>
  );
}
