import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Gamepad2, Hammer, Users } from "lucide-react";
import { LayeredScene } from "@/components/scenes/LayeredScene";
import { Reveal } from "@/components/ui/Reveal";
import { sceneManifest } from "@/data/scenes";

const studioPillars = [
  {
    title: "Design",
    description: "Crafting playful experiences",
    Icon: Code2,
  },
  {
    title: "Build",
    description: "Turning ideas into games",
    Icon: Hammer,
  },
  {
    title: "Play",
    description: "Iterate, test and refine",
    Icon: Gamepad2,
  },
  {
    title: "Grow",
    description: "With our players and community",
    Icon: Users,
  },
] as const;

const studioEthos = [
  {
    number: "01",
    title: "Place Before Mechanic",
    detail:
      "Every project begins in a recognisable scene—a wet courtyard drain, a steaming tea counter, a monsoon roof—before choosing the mechanics that belong inside it.",
  },
  {
    number: "02",
    title: "Playable Prototypes First",
    detail:
      "Rather than writing pitch decks first, we test core movement and atmosphere in small playable slices so a world earns its scope through feel.",
  },
  {
    number: "03",
    title: "Grounded Indian Detail",
    detail:
      "Architectural texture, everyday soundscapes, and domestic routines come from direct observation—personal, specific, and welcoming to players everywhere.",
  },
] as const;

export function StudioSection({
  asPageHeading = false,
}: {
  asPageHeading?: boolean;
}) {
  const HeadingTag = asPageHeading ? "h1" : "h2";

  return (
    <>
      <section
        id="studio"
        aria-labelledby="studio-heading"
        className="relative overflow-hidden border-t border-white/10 bg-[#06181F] py-20 sm:py-28"
      >
        {/* Right-half seamless studio artwork background on desktop */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] lg:block">
          <LayeredScene scene={sceneManifest.studio} />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061B22] via-[#061B22]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#061B22] via-transparent to-[#061B22]/70"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal className="max-w-[580px]">
            <p className="text-eyebrow">
              {asPageHeading
                ? "Independent Studio · India"
                : "03 · Independent Studio · India"}
            </p>
            <HeadingTag
              id="studio-heading"
              className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl"
            >
              The Studio{" "}
              <span className="font-serif-editorial font-normal italic text-[#FFB547]">
                Craft
              </span>
            </HeadingTag>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#C6CECA] sm:text-lg">
              A small, passionate team of builders, artists and storytellers
              from India creating original games rooted in everyday life.
            </p>

            {/* 4-Column Horizontal Pillars */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4 sm:gap-5">
              {studioPillars.map(({ title, description, Icon }) => (
                <article key={title} className="flex flex-col">
                  <div className="mb-3 text-[#FFB547]">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F5E6CF]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#8C9D9B]">
                    {description}
                  </p>
                </article>
              ))}
            </div>

            {!asPageHeading && (
              <div className="mt-10">
                <Link
                  href="/studio"
                  className="group inline-flex items-center gap-2 border-b border-[#465A55] pb-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                >
                  <span>Explore Studio Ethos</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}
          </Reveal>

          {/* Mobile/Tablet seamless studio illustration */}
          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#465A55]/60 lg:hidden">
            <Image
              src="/images/studio-workspace.jpg"
              alt="Grove Games independent studio workspace in India at twilight"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {asPageHeading && (
        <section
          aria-labelledby="craft-ethos-heading"
          className="border-t border-white/10 bg-[#041419] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="max-w-2xl">
              <p className="text-eyebrow">Studio Craft</p>
              <h2
                id="craft-ethos-heading"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5E6CF] sm:text-4xl"
              >
                Small Worlds, Built by Hand
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6CECA] sm:text-base">
                Grove Games focuses on focused, atmospheric experiments drawn
                from lived places—letting small prototypes mature into distinct
                playable worlds.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {studioEthos.map((item) => (
                <article
                  key={item.number}
                  className="rounded-lg border border-[#465A55]/70 bg-[#0D282E]/70 p-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#FFB547]">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#F5E6CF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C6CECA]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#465A55]/70 bg-[#061B22] p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-eyebrow">Active Slate</p>
                  <p className="mt-1 font-display text-lg font-bold text-[#F5E6CF]">
                    Explore All 9 Worlds
                  </p>
                </div>
                <Link
                  href="/games"
                  className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#FFB547] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#061B22] transition-colors hover:bg-[#FFD486]"
                >
                  <span>View Slate</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#465A55]/70 bg-[#061B22] p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-eyebrow">Collaborators</p>
                  <p className="mt-1 font-display text-lg font-bold text-[#F5E6CF]">
                    Build With Us
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/careers"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#465A55] bg-[#0D282E] px-4 py-2.5 text-xs font-semibold text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                  >
                    <span>Careers</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#465A55] bg-[#0D282E] px-4 py-2.5 text-xs font-semibold text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                  >
                    <span>Contact</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
