import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StudioIntro } from "@/components/sections/StudioIntro";
import { GamesShowcase } from "@/components/sections/GamesShowcase";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-forest-black text-ivory-white">
      <Header />
      <main id="main-content">
        <Hero />
        <StudioIntro />
        <GamesShowcase />
      </main>
      <Footer />
    </div>
  );
}
