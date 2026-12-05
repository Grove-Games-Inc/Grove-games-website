import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "News",
  description:
    "Studio journal and future development dispatches from Grove Games.",
};

export default function NewsPage() {
  return (
    <PageShell
      eyebrow="STUDIO JOURNAL"
      title="Notes from the Grove"
      description="Development dispatches, artwork studies, and milestone announcements will be shared here as our first worlds take shape."
    >
      <article className="border-t border-b border-white/10 py-12">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-antique-gold">
          STUDIO UPDATE &middot; FOUNDATION
        </p>
        <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ivory-white sm:text-3xl">
          Quietly planting the roots of our first worlds.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
          Right now, our focus is on early world-building, visual direction, and
          playable prototypes. When we have genuine work ready to show, you will
          find it right here — without filler or premature hype.
        </p>
      </article>

      <div className="mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-sage">
          In the meantime, explore our studio philosophy and early concept
          directions.
        </p>
        <Link
          href="/games"
          className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-antique-gold transition-colors hover:text-ivory-white"
        >
          VIEW EARLY CONCEPTS
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </PageShell>
  );
}
