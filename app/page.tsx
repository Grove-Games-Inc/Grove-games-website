import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { GamesShowcase } from "@/components/sections/GamesShowcase";
import { StudioSection } from "@/components/sections/StudioSection";
import { NewsPreview } from "@/components/sections/NewsPreview";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-[#061B22] text-ivory-white">
      <Header />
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
