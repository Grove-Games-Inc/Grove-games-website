"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { GroveLogo } from "@/components/ui/GroveLogo";
import { contactCta, primaryNavItems } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isNavActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href === "/studio") {
      return pathname === "/studio" || pathname === "/about";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#061B22]"
          : "border-b border-transparent bg-gradient-to-b from-[#041419]/85 via-[#041419]/40 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12 xl:px-16">
        {/* Faceted tree emblem + GROVE GAMES wordmark */}
        <Link
          href="/"
          aria-label="Grove Games — Home"
          className="group flex items-center focus-visible:rounded-sm"
          onClick={() => setMobileOpen(false)}
        >
          <GroveLogo variant="stacked" />
        </Link>

        {/* Architectural whisper-clean navigation links (Embark / Housemarque cadence) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-10"
        >
          {primaryNavItems.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors duration-200 ${
                  active
                    ? "text-[#F5E6CF]"
                    : "text-[#C6CECA]/75 hover:text-[#F5E6CF]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#FFB547] transition-transform duration-200 origin-left ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right architectural hairline CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href={contactCta.href}
            className="group hidden items-center gap-1.5 border-b border-[#FFB547]/55 pb-1 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FFB547] transition-colors duration-200 hover:border-[#FFB547] hover:text-[#F5E6CF] sm:inline-flex"
          >
            <span>{contactCta.label}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#465A55] bg-[#061B22]/90 text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer — covers viewport below header cleanly without slicing hero copy */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[4.5rem] bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-white/10 bg-[#061B22] px-5 pt-6 pb-10 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {primaryNavItems.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-4 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                    active
                      ? "border border-[#FFB547]/65 bg-[#FFB547]/10 text-[#FFB547]"
                      : "text-[#C6CECA] hover:bg-[#0D282E] hover:text-[#F5E6CF]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={contactCta.href}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-md bg-[#FFB547] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#061B22] transition-colors hover:bg-[#FFD486]"
            >
              <span>{contactCta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>

          <p className="font-mono-code text-center text-[10px] tracking-[0.2em] uppercase text-[#8C9D9B]">
            Grove Games &middot; Independent Studio &middot; India
          </p>
        </div>
      )}
    </header>
  );
}
