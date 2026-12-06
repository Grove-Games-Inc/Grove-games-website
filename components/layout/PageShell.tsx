import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: PageShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-[#061B22] text-[#F5E6CF]">
      <Header />

      <main id="main-content" className="flex-1">
        {/* Editorial page header */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#041419] pt-32 pb-14 sm:pt-36 sm:pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(13,40,46,0.65),transparent_72%)]"
          />
          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
            <p className="text-eyebrow">{eyebrow}</p>
            <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#F5E6CF] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C6CECA] sm:text-lg">
              {description}
            </p>
          </div>
        </section>

        {/* Page body */}
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
