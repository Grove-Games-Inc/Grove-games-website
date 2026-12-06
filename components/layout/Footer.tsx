import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GroveLogo } from "@/components/ui/GroveLogo";
import { contactCta, primaryNavItems, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#041419]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <Link
              href="/"
              className="inline-flex focus-visible:rounded-sm"
            >
              <GroveLogo variant="badge" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8C9D9B]">
              {siteConfig.tagline} {siteConfig.motto}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            {primaryNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C6CECA] transition-colors hover:text-[#FFB547]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/careers"
              className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C6CECA] transition-colors hover:text-[#FFB547]"
            >
              Careers
            </Link>
            <a
              href={siteConfig.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C6CECA] transition-colors hover:text-[#FFB547]"
            >
              GITHUB
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <Link
              href={contactCta.href}
              className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#FFB547] transition-colors hover:text-[#FFD486]"
            >
              {contactCta.label}
            </Link>
          </nav>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8C9D9B] sm:flex-row sm:items-center">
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
            <span className="tracking-[0.14em] uppercase text-[#8C9D9B]/80">
              Independent Game Studio &middot; India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
