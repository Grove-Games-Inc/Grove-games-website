"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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
    if (href.startsWith("/#")) {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-forest-black/90 backdrop-blur-sm border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.75rem] max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12 xl:px-16">
        {/* Stacked GROVE GAMES wordmark matching reference.jpg */}
        <Link
          href="/"
          aria-label="Grove Games — Home"
          className="group flex flex-col leading-none focus-visible:rounded-sm"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-display text-[1.125rem] font-extrabold tracking-[0.14em] text-ivory-white transition-colors group-hover:text-antique-gold sm:text-[1.25rem]">
            GROVE
          </span>
          <span className="mt-0.5 font-display text-[0.75rem] font-medium tracking-[0.34em] text-ivory-white/90 sm:text-[0.8125rem]">
            GAMES
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-10"
        >
          {primaryNavItems.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={
                  active && !item.href.startsWith("/#") ? "page" : undefined
                }
                className={`relative whitespace-nowrap py-2 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
                  active
                    ? "text-ivory-white"
                    : "text-ivory-white/75 hover:text-ivory-white"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-antique-gold transition-transform duration-300 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop outlined pill CTA matching reference.jpg */}
        <div className="hidden lg:block">
          <Link
            href={contactCta.href}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-border-sage/75 px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-white transition-colors duration-200 hover:border-antique-gold hover:text-antique-gold xl:px-6"
          >
            {contactCta.label}
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory-white transition-colors hover:border-antique-gold hover:text-antique-gold lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-forest-black/95 px-6 pb-8 pt-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {primaryNavItems.map((item) => {
              const active = isNavActive(item.href);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={
                      active && !item.href.startsWith("/#") ? "page" : undefined
                    }
                    onClick={() => setMobileOpen(false)}
                    className={`block border-b border-white/5 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                      active
                        ? "text-antique-gold"
                        : "text-ivory-white/85 hover:text-ivory-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6">
            <Link
              href={contactCta.href}
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full border border-border-sage/75 px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase text-ivory-white transition-colors hover:border-antique-gold hover:text-antique-gold"
            >
              {contactCta.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
