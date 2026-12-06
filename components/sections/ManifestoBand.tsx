import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { gamesCatalogue } from "@/data/games";
import { getGameBySlug } from "@/data/games";

/**
 * Editorial statement band inspired by thatgamecompany & Remedy:
 * generous negative space, high-contrast serif/sans manifesto typography,
 * and clean index metrics grounding the studio's slate.
 */
export function ManifestoBand() {
  const waterWoman = getGameBySlug("water-woman");
  const totalCount = String(gamesCatalogue.length).padStart(2, "0");

  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-heading"
      className="relative border-t border-white/10 bg-[#061B22] bg-studio-lattice py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <Reveal>
          <p className="text-eyebrow">01 &middot; Studio Manifesto</p>

          <h2
            id="manifesto-heading"
            className="mt-6 max-w-5xl font-display text-[clamp(1.65rem,3.3vw,3rem)] font-semibold leading-[1.22] tracking-[-0.015em] text-[#F5E6CF]"
          >
            Grove Games builds{" "}
            <span className="font-serif-editorial font-normal italic text-[#FFB547]">
              handcrafted interactive worlds
            </span>{" "}
            from everyday Indian life&mdash;where a monsoon drain, a roadside tea
            kettle, or a roof kite carries a story{" "}
            <span className="font-serif-editorial font-normal italic text-[#FFB547]">
              worth lingering in.
            </span>
          </h2>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="font-mono-code text-2xl font-medium tabular-nums text-[#F5E6CF]">
                {totalCount}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFB547]">
                Original Worlds
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#8C9D9B]">
                Distinct mechanics and art direction spanning action, arcade, and
                narrative play.
              </p>
            </div>

            <div>
              <p className="font-mono-code text-2xl font-medium tabular-nums text-[#F5E6CF]">
                01
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFB547]">
                Playable Today
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#8C9D9B]">
                {waterWoman ? (
                  <>
                    <Link
                      href={`/games/${waterWoman.slug}`}
                      className="inline-flex items-center gap-1 text-[#F5E6CF] underline decoration-[#FFB547]/60 underline-offset-4 transition-colors hover:text-[#FFB547]"
                    >
                      <span>{waterWoman.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>{" "}
                    is open to play directly in the browser.
                  </>
                ) : (
                  "Early playable prototypes tested openly in the browser."
                )}
              </p>
            </div>

            <div>
              <p className="font-mono-code text-2xl font-medium tabular-nums text-[#F5E6CF]">
                India
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#FFB547]">
                Independent Origin
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#8C9D9B]">
                Rooted in local places, rhythms, and soundscapes&mdash;crafted
                for players everywhere.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
