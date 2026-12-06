import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Gamepad2, Hammer, Users } from "lucide-react";
import { LayeredScene } from "@/components/scenes/LayeredScene";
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
    title: "Place before mechanic",
    detail:
      "Every project begins in a recognisable scene—a wet courtyard drain, a steaming tea counter, a monsoon roof—before choosing the mechanics that belong inside it.",
  },
  {
    title: "Playable prototypes first",
    detail:
      "Rather than writing pitch decks first, we test core movement and atmosphere in small playable slices so a world earns its scope through feel.",
  },
  {
    title: "Grounded Indian detail",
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
        className="relative overflow-hidden border-t border-white/10 bg-[#041419] py-20 sm:py-24"
      >
        {/* Right-half studio artwork background on desktop */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block">
          <LayeredScene scene={sceneManifest.studio} />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#041419] via-[#041419]/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#041419] via-transparent to-[#041419]/70"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-[580px]">
            <p className="text-sm font-medium text-[#FFB547]">
              Independent studio in India
            </p>
            <HeadingTag
              id="studio-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F2ECE1] sm:text-4xl"
            >
              The studio
            </HeadingTag>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C6D0CD] sm:text-base">
              A small team of builders, artists, and storytellers from India
              creating original games rooted in everyday life.
            </p>

            {/* 4-Column Horizontal Pillars */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4 sm:gap-5">
              {studioPillars.map(({ title, description, Icon }) => (
                <article key={title} className="flex flex-col">
                  <div className="mb-2.5 text-[#9AB0AC]">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#F2ECE1]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9AB0AC]">
                    {description}
                  </p>
                </article>
              ))}
            </div>

            {!asPageHeading && (
              <div className="mt-10">
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFB547] transition-colors hover:text-[#FFD486]"
                >
                  <span>Read about our studio</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile/Tablet studio artwork */}
          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 lg:hidden">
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
          className="border-t border-white/10 bg-[#061B22] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#FFB547]">Studio craft</p>
              <h2
                id="craft-ethos-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F2ECE1] sm:text-4xl"
              >
                Small worlds, built by hand
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D0CD] sm:text-base">
                Grove Games focuses on compact, atmospheric projects drawn from
                lived places—letting early playable experiments grow at their own
                pace.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {studioEthos.map((item) => (
                <article
                  key={item.title}
                  className="rounded-lg border border-white/10 bg-[#0A2229] p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-[#F2ECE1]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C6D0CD]">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-[#0A2229] p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium text-[#9AB0AC]">Catalog</p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#F2ECE1]">
                    Explore all 9 games
                  </p>
                </div>
                <Link
                  href="/games"
                  className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#FFB547] px-5 py-2.5 text-sm font-medium text-[#061B22] transition-colors hover:bg-[#FFD486]"
                >
                  <span>View games</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-[#0A2229] p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium text-[#9AB0AC]">
                    Collaborations
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#F2ECE1]">
                    Work with us
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/careers"
                    className="inline-flex shrink-0 items-center rounded-md border border-white/15 bg-[#061B22] px-4 py-2.5 text-sm font-medium text-[#F2ECE1] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                  >
                    Careers
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex shrink-0 items-center rounded-md border border-white/15 bg-[#061B22] px-4 py-2.5 text-sm font-medium text-[#F2ECE1] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                  >
                    Contact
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
