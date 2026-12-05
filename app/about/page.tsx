import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Sprout, TreePine } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "About Grove Games — an independent Indian game studio creating immersive worlds inspired by Indian culture, stories, and everyday life.",
};

const studioValues = [
  {
    title: "ORIGINAL IP",
    body: "We focus on new worlds built from original foundations — from contraption physics in JUGAAD to freehand sweet-making in Jalebi Wala and rope co-op in DOR.",
    Icon: Sprout,
  },
  {
    title: "CULTURAL AUTHENTICITY",
    body: "Indian heritage enters our work through architecture, sound, everyday humour, and lived-in texture — familiar, forgotten, and imagined worlds made modern.",
    Icon: Compass,
  },
  {
    title: "UNIVERSAL IN PLAY",
    body: "We build across Godot 4, Rust/WebAssembly, and the web so tactile, joyful worlds feel effortless to pick up anywhere.",
    Icon: TreePine,
  },
] as const;

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="THE STUDIO"
      title="Indian at Heart. Universal in Play."
      description={siteConfig.description}
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-eyebrow">OUR PHILOSOPHY</p>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ivory-white sm:text-3xl">
            Rooted in heritage, built for the modern world.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-text-secondary lg:col-span-7">
          <p>
            The most memorable game worlds feel like places that existed before
            you arrived — a bustling roadside chai stall, a terracotta rooftop
            during monsoon, a wedding baraat echoing down a street, or a quiet
            courtyard painted in rangoli.
          </p>
          <p>
            At Grove Games, we bring the familiar, the forgotten, and the
            imagined to life through original games crafted with warmth,
            playful physics, and unmistakable visual identity.
          </p>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-14 md:grid-cols-3 lg:gap-14">
        {studioValues.map(({ title, body, Icon }) => (
          <article key={title}>
            <div className="mb-5 inline-flex h-10 w-10 items-center justify-center border border-antique-gold/30 text-antique-gold">
              <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h3 className="font-display text-sm font-semibold tracking-[0.2em] uppercase text-ivory-white">
              {title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-sage sm:text-[0.9375rem]">
              {body}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-20 flex flex-wrap items-center gap-6 border-t border-white/10 pt-10">
        <Link
          href="/games"
          className="inline-flex items-center justify-center rounded-full border border-antique-gold/65 px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white transition-colors hover:border-antique-gold hover:bg-antique-gold hover:text-forest-black"
        >
          EXPLORE OUR GAMES
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border border-border-sage/75 px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white transition-colors hover:border-antique-gold hover:text-antique-gold"
        >
          GET IN TOUCH
        </Link>
      </div>
    </PageShell>
  );
}
