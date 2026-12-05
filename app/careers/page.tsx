import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Future opportunities and creative disciplines at Grove Games.",
};

const disciplines = [
  {
    name: "WORLD & ENVIRONMENT ART",
    detail:
      "Stylised 3D environments, lighting, architectural storytelling, and tactile materials.",
  },
  {
    name: "GAMEPLAY & SYSTEMS DESIGN",
    detail:
      "Playful interaction loops, approachable mechanics, and moment-to-moment game feel.",
  },
  {
    name: "GAMEPLAY ENGINEERING",
    detail:
      "Maintainable architecture, responsive tooling, and high-craft interactive performance.",
  },
  {
    name: "AUDIO & NARRATIVE CRAFT",
    detail:
      "Atmospheric soundscapes, music rooted in place, and understated human storytelling.",
  },
] as const;

export default function CareersPage() {
  return (
    <PageShell
      eyebrow="CAREERS"
      title="Growing a Craft-First Studio"
      description="We are an emerging independent studio in our foundational chapter. While there are no open roles listed right now, we always welcome thoughtful introductions from makers who share our love for original worlds."
    >
      <div className="border border-antique-gold/25 bg-deep-grove/25 p-8 sm:p-10">
        <p className="text-eyebrow">CURRENT STATUS</p>
        <h2 className="mt-3 font-display text-xl font-bold text-ivory-white sm:text-2xl">
          No open positions at the moment.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
          As Grove Games grows into active production, future roles and
          collaborations will be published here first.
        </p>
      </div>

      <div className="mt-16">
        <p className="text-eyebrow">DISCIPLINES WE VALUE</p>
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 md:grid-cols-2">
          {disciplines.map((item) => (
            <article key={item.name} className="border-b border-white/10 pb-8">
              <h3 className="font-display text-sm font-semibold tracking-[0.18em] uppercase text-ivory-white">
                {item.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-sage">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <p className="text-sm text-text-secondary">
          Want to introduce yourself for future collaborations?
        </p>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-antique-gold transition-colors hover:text-ivory-white"
        >
          SAY HELLO
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </PageShell>
  );
}
