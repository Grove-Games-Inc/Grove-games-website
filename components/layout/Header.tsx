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
          ? "border-b border-white/10 bg-[#061B22]"
          : "border-b border-transparent bg-gradient-to-b from-[#041419]/65 to-transparent"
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

        {/* Desktop pill navigation matching mockup */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex lg:gap-2.5"
        >
          {primaryNavItems.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? "border border-[#FFB547]/80 bg-[#FFB547]/10 text-[#FFB547]"
                    : "border border-transparent text-[#F5E6CF]/80 hover:text-[#F5E6CF]"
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
            className="hidden items-center gap-2 rounded-md border border-[#465A55] bg-[#061B22]/85 px-4 py-1.5 text-[13px] font-medium text-[#F5E6CF] transition-colors duration-200 hover:border-[#FFB547] hover:text-[#FFB547] sm:inline-flex"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#465A55] bg-[#061B22]/85 text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547] md:hidden"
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
        <div className="border-t border-white/10 bg-[#061B22] px-5 pt-4 pb-8 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {primaryNavItems.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "border border-[#FFB547]/80 bg-[#FFB547]/10 text-[#FFB547]"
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
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-[#465A55] bg-[#0D282E] px-5 py-3 text-sm font-medium text-[#F5E6CF] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
            >
              <Gamepad2 className="h-4 w-4 text-[#FFB547]" aria-hidden="true" />
              <span>{contactCta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
