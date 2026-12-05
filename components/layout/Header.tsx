"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Gamepad2, Menu, X } from "lucide-react";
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
          ? "border-b border-white/10 bg-[#061216]/90 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#061216]/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12 xl:px-16">
        {/* Custom SVG Grove emblem + GROVE GAMES stacked wordmark */}
        <Link
          href="/"
          aria-label="Grove Games — Home"
          className="group flex items-center focus-visible:rounded-sm"
          onClick={() => setMobileOpen(false)}
        >
          <GroveLogo variant="stacked" />
        </Link>

        {/* Desktop pill navigation matching mockup */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 lg:flex xl:gap-2.5"
        >
          {primaryNavItems.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? "border border-antique-gold/85 bg-antique-gold/10 text-antique-gold"
                    : "border border-transparent text-ivory-white/80 hover:border-white/15 hover:text-ivory-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href={contactCta.href}
            className="hidden items-center gap-2 rounded-full border border-white/25 bg-[#0B1D22]/80 px-4 py-1.5 text-[13px] font-medium text-ivory-white transition-all duration-200 hover:border-antique-gold hover:text-antique-gold sm:inline-flex"
          >
            <Gamepad2 className="h-4 w-4 text-antique-gold" aria-hidden="true" />
            <span>{contactCta.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-ivory-white transition-colors hover:border-antique-gold hover:text-antique-gold lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#061216]/98 px-5 pt-4 pb-8 backdrop-blur-md lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {primaryNavItems.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "border border-antique-gold/60 bg-antique-gold/10 text-antique-gold"
                      : "text-ivory-white/85 hover:bg-white/5 hover:text-ivory-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={contactCta.href}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-antique-gold/80 bg-antique-gold/10 px-5 py-3 text-sm font-medium text-antique-gold transition-colors hover:bg-antique-gold hover:text-forest-black"
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>{contactCta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
