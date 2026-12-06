import Image from "next/image";
import { Code2, Gamepad2, Hammer, Users } from "lucide-react";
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

export function StudioSection({ asPageHeading = false }: { asPageHeading?: boolean }) {
  const HeadingTag = asPageHeading ? "h1" : "h2";

  return (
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
        <div className="max-w-[580px]">
          <p className="text-eyebrow">Independent Studio &middot; India</p>
          <HeadingTag
            id="studio-heading"
            className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5E6CF] sm:text-5xl"
          >
            The Studio
          </HeadingTag>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#C6CECA] sm:text-lg">
            A small, passionate team of builders, artists and storytellers from
            India creating original games rooted in everyday life.
          </p>

          {/* 4-Column Horizontal Pillars with thin divider matching Screen 5 */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4 sm:gap-5">
            {studioPillars.map(({ title, description, Icon }) => (
              <article key={title} className="flex flex-col">
                <div className="mb-3 text-antique-gold">
                  <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-ivory-white">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-sage">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet seamless studio illustration */}
        <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-xl lg:hidden [mask-image:radial-gradient(ellipse_88%_88%_at_50%_50%,black_65%,transparent_100%)]">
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
  );
}
