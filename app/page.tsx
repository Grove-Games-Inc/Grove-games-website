import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { GamesShowcase } from "@/components/sections/GamesShowcase";
import { StudioSection } from "@/components/sections/StudioSection";
import { NewsPreview } from "@/components/sections/NewsPreview";
import { ScrollCompass } from "@/components/ui/ScrollCompass";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-[#061B22] text-[#F2ECE1]">
      <Header />
      <ScrollCompass />
      <main id="main-content">
        <Hero />
        <GamesShowcase />
        <StudioSection />
        <NewsPreview />
      </main>
      <Footer />
    </div>
  );
}
