import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "News",
  description:
    "Studio journal and development dispatches from Grove Games.",
};

export default function NewsPage() {
  return (
    <PageShell
      eyebrow="STUDIO JOURNAL"
      title="Notes from the Grove"
      description="Development dispatches, playable prototypes, and milestone updates as our slate of original Indian worlds takes shape."
    >
      <div className="divide-y divide-white/10 border-t border-b border-white/10">
        <article className="py-10">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-antique-gold">
            PLAYABLE PROTOTYPE &middot; WEB
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ivory-white sm:text-3xl">
            Water Woman is playable in the browser.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
            Try our early web prototype built around sliding momentum and
            overhead pot balance as you gather water on the move.
          </p>
          <a
            href="https://waterwoman.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-antique-gold transition-colors hover:text-ivory-white"
          >
            PLAY WATER WOMAN
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </article>

        <article className="py-10">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-antique-gold">
            STUDIO UPDATE &middot; IN DEVELOPMENT
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ivory-white sm:text-3xl">
            Nine original worlds actively growing in the grove.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
            Across Godot 4, Rust/WebAssembly, and TypeScript, we are actively
            prototyping JUGAAD, Jalebi Wala, DOR, Chai Rush Blitz, RANG, BAND
            BAAJA, DABBA, JHULA, and Water Woman.
          </p>
          <Link
            href="/games"
            className="group mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-antique-gold transition-colors hover:text-ivory-white"
          >
            EXPLORE THE FULL SLATE
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </article>
      </div>
    </PageShell>
  );
}
