import Link from "next/link";
import { contactCta, primaryNavItems, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070C08]">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <Link
              href="/"
              className="inline-flex flex-col leading-none focus-visible:rounded-sm"
            >
              <span className="font-display text-lg font-extrabold tracking-[0.14em] text-ivory-white">
                GROVE
              </span>
              <span className="mt-0.5 font-display text-xs font-medium tracking-[0.34em] text-ivory-white/85">
                GAMES
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-sage">
              {siteConfig.tagline} An independent Indian game development studio.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-8 gap-y-3"
          >
            {primaryNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white/70 transition-colors hover:text-antique-gold"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={contactCta.href}
              className="text-[11px] font-medium tracking-[0.18em] uppercase text-antique-gold/90 transition-colors hover:text-antique-gold"
            >
              {contactCta.label}
            </Link>
          </nav>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted-sage sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-muted-sage/80">
            Independent Game Studio &middot; India
          </p>
        </div>
      </div>
    </footer>
  );
}
