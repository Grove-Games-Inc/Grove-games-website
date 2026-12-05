import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { StudioIntro } from "@/components/sections/StudioIntro";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-forest-black text-ivory-white">
      <Header />
      <main id="main-content">
        <Hero />
        <StudioIntro />
      </main>
      <Footer />
    </div>
  );
}
