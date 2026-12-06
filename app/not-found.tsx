import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main
        id="main-content"
        className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center"
      >
        <p className="text-eyebrow">404 &middot; Path Not Found</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl">
          This trail leads beyond the grove.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C6CECA] sm:text-base">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#FFB547] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#061B22] transition-colors hover:bg-[#FFD486]"
          >
            Return Home
          </Link>
          <Link
            href="/games"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#465A55] bg-[#0D282E] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
          >
            Explore Games
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
