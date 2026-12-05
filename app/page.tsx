import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { GamesShowcase } from "@/components/sections/GamesShowcase";
import { OurWorldSection } from "@/components/sections/OurWorldSection";
import { StudioSection } from "@/components/sections/StudioSection";
import { NewsPreview } from "@/components/sections/NewsPreview";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-[#07161B] text-ivory-white">
      <Header />
      <main id="main-content">
        <Hero />
        <GamesShowcase />
        <OurWorldSection />
        <StudioSection />
        <NewsPreview />
      </main>
      <Footer />
    </div>
  );
}
