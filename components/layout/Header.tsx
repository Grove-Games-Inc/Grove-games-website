"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#061B22]"
          : "border-b border-transparent bg-gradient-to-b from-[#041419]/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12 xl:px-16">
        <Link
          href="/"
          aria-label="Grove Games home"
          className="flex items-center focus-visible:rounded-sm"
          onClick={() => setMobileOpen(false)}
        >
          <GroveLogo variant="stacked" />
        </Link>

        {/* Quiet sentence-case studio navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {primaryNavItems.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "text-[#F2ECE1]"
                    : "text-[#B6C2BF] hover:text-[#F2ECE1]"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#FFB547]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={contactCta.href}
            className="hidden rounded-md border border-white/15 bg-[#0A2229] px-4 py-2 text-sm font-medium text-[#F2ECE1] transition-colors duration-150 hover:border-[#FFB547] hover:text-[#FFB547] sm:inline-flex"
          >
            {contactCta.label}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#0A2229] text-[#F2ECE1] transition-colors hover:border-[#FFB547] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Full-viewport mobile navigation drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[4.5rem] bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-white/10 bg-[#061B22] px-5 pt-6 pb-10 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {primaryNavItems.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-4 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#0B242C] text-[#FFB547]"
                      : "text-[#C6CECA] hover:bg-[#0B242C] hover:text-[#F2ECE1]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={contactCta.href}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-md bg-[#FFB547] px-5 py-3 text-sm font-medium text-[#061B22] transition-colors hover:bg-[#FFD486]"
            >
              {contactCta.label}
            </Link>
          </nav>

          <p className="text-xs text-[#8C9D9B]">
            Grove Games &middot; Independent Studio in India
          </p>
        </div>
      )}
    </header>
  );
}
