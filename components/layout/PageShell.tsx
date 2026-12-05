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
    <div className="flex min-h-dvh flex-col bg-forest-black text-ivory-white">
      <Header />

      <main id="main-content" className="flex-1">
        {/* Editorial page header */}
        <section className="relative overflow-hidden bg-night-canopy pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(24,39,26,0.45),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-12 xl:px-14">
            <p className="text-eyebrow">{eyebrow}</p>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.1] tracking-display text-ivory-white sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {description}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-antique-gold/25 to-transparent"
          />
        </section>

        {/* Page body */}
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12 xl:px-14">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
