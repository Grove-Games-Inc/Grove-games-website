import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for the Grove Games studio website and original game concepts.",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-eyebrow">LEGAL</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-4 text-sm text-[#8C9D9B]">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-[#C6CECA]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#F5E6CF]">
                1. Studio Intellectual Property
              </h2>
              <p className="mt-2">
                All original game titles, environmental artwork, character
                designs, brand emblems, and written materials on this site
                belong to Grove Games unless otherwise noted.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F5E6CF]">
                2. Works in Development
              </h2>
              <p className="mt-2">
                Games showcased on this website—including concept art,
                prototypes, and feature descriptions—are actively in
                development and subject to change prior to final release.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F5E6CF]">
                3. Acceptable Use
              </h2>
              <p className="mt-2">
                You are welcome to browse, share links, and play public web
                prototypes for personal enjoyment. Automated scraping or
                redistribution of studio assets without permission is not
                permitted.
              </p>
            </section>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <Link
              href="/games"
              className="text-sm font-medium text-[#FFB547] hover:underline"
            >
              Explore Our Games &rarr;
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
