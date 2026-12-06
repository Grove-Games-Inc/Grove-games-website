import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Grove Games studio website and playable web prototypes.",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />
      <main id="main-content" className="flex-1 pt-28 pb-24 sm:pt-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-eyebrow">LEGAL</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[#8C9D9B]">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-[#C6CECA]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#F5E6CF]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                The Grove Games website is an informational studio showcase. We
                do not run third-party advertising trackers or sell personal
                information. Essential browser storage (such as session storage
                to remember whether you have already seen the studio splash
                intro) stays strictly on your device.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F5E6CF]">
                2. Contact &amp; Inquiries
              </h2>
              <p className="mt-2">
                When you reach out to Grove Games regarding collaborations,
                press, or game support, any details you provide are used solely
                to respond to your inquiry.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-[#F5E6CF]">
                3. Playable Prototypes &amp; External Links
              </h2>
              <p className="mt-2">
                Links to playable web prototypes (such as Water Woman) or our
                public GitHub organization may operate on separate hosting
                platforms with their own standard server logs.
              </p>
            </section>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <Link
              href="/contact"
              className="text-sm font-medium text-[#FFB547] hover:underline"
            >
              Questions? Contact Grove Games &rarr;
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
