import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GroveLogo } from "@/components/ui/GroveLogo";
import { contactCta, primaryNavItems, siteConfig } from "@/lib/site";

const featuredWorlds = [
  { title: "Water Woman", slug: "water-woman" },
  { title: "ChaiRush", slug: "chairush" },
  { title: "Dabba", slug: "dabba" },
  { title: "Rangoli Rush", slug: "rangoli-rush" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#041419]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Left Studio Crest (vertical badge matching original tree crest) */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex focus-visible:rounded-sm">
              <GroveLogo variant="badge" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#8C9D9B]">
              {siteConfig.tagline}{" "}
              <span className="font-serif-editorial italic text-[#C6CECA]">
                {siteConfig.motto}
              </span>
            </p>
          </div>

          {/* Right Multi-Column Architectural Studio Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="font-mono-code text-[10px] font-medium tracking-[0.22em] uppercase text-[#FFB547]">
                Worlds
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C6CECA]">
                {featuredWorlds.map((world) => (
                  <li key={world.slug}>
                    <Link
                      href={`/games/${world.slug}`}
                      className="transition-colors hover:text-[#FFB547]"
                    >
                      {world.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/games"
                    className="font-medium text-[#F5E6CF] transition-colors hover:text-[#FFB547]"
                  >
                    All 09 Worlds &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-code text-[10px] font-medium tracking-[0.22em] uppercase text-[#FFB547]">
                Studio
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C6CECA]">
                {primaryNavItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[#FFB547]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/careers"
                    className="transition-colors hover:text-[#FFB547]"
                  >
                    Careers &amp; Craft
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono-code text-[10px] font-medium tracking-[0.22em] uppercase text-[#FFB547]">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C6CECA]">
                <li>
                  <Link
                    href={contactCta.href}
                    className="font-medium text-[#FFB547] transition-colors hover:text-[#FFD486]"
                  >
                    {contactCta.label}
                  </Link>
                </li>
                <li>
                  <a
                    href={siteConfig.githubOrgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#FFB547]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8C9D9B] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-[#FFB547]">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#FFB547]">
              Terms
            </Link>
            <span className="font-mono-code text-[11px] tracking-[0.16em] uppercase text-[#8C9D9B]/80">
              Independent Game Studio &middot; India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
