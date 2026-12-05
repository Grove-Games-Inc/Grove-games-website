import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-forest-black text-ivory-white">
      <Header />
      <main
        id="main-content"
        className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center"
      >
        <p className="text-eyebrow">404 &middot; PATH NOT FOUND</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-display text-ivory-white sm:text-5xl">
          This trail leads beyond the grove.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary sm:text-base">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-antique-gold/70 px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white transition-colors hover:border-antique-gold hover:bg-antique-gold hover:text-forest-black"
        >
          RETURN HOME
        </Link>
      </main>
      <Footer />
    </div>
  );
}
