import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Feather, Music, Palette } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "Careers & Craft",
  description:
    "Grow with Grove Games — open studio inquiries across world art, engineering, narrative, and audio.",
};

const craftAreas = [
  {
    title: "World & Environment Art",
    detail:
      "Handcrafted environments, sprite craft, architecture, lighting, and atmosphere rooted in Indian observation.",
    Icon: Palette,
  },
  {
    title: "Gameplay Engineering",
    detail:
      "Responsive movement, tactile physics systems, tight input loops, and clean playable prototypes.",
    Icon: Code2,
  },
  {
    title: "Sound & Cultural Storytelling",
    detail:
      "Soundscapes, folk percussion, tactile audio cues, and ambient textures that make places feel lived-in.",
    Icon: Music,
  },
  {
    title: "Narrative & Game Design",
    detail:
      "Compact story worlds, grounded characters, visual storytelling, and systems shaped around everyday life.",
    Icon: Feather,
  },
] as const;

export default function CareersPage() {
  return (
    <PageShell
      eyebrow="Careers & Craft"
      title="Build with Grove Games"
      description="Grove Games is an independent Indian studio shaped by builders, artists, and storytellers who care deeply about original worlds."
    >
      <div className="space-y-12">
        <div className="rounded-lg border border-[#465A55]/75 bg-[#0D282E]/80 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-eyebrow">Open Conversation</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F5E6CF] sm:text-3xl">
                No Fixed Openings Listed — Open to Collaborators
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6CECA] sm:text-base">
                As our slate matures, we welcome thoughtful notes from artists,
                engineers, musicians, and designers whose sensibilities resonate
                with what we are building.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#FFB547] px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#061B22] transition-colors hover:bg-[#FFD486]"
            >
              <span>Start a Conversation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div>
          <p className="text-eyebrow">Craft Areas</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F5E6CF]">
            Where We Collaborate
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {craftAreas.map(({ title, detail, Icon }) => (
              <div
                key={title}
                className="rounded-lg border border-[#465A55]/70 bg-[#0D282E]/55 p-6"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#FFB547]/40 bg-[#FFB547]/10 text-[#FFB547]">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#F5E6CF]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C6CECA]">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
