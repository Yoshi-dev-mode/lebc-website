"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { CHURCH, NAV_LINKS } from "@/data/church";
import type { SiteTheme } from "@/lib/theme";
import {
  ChristmasHat,
  ChristmasHeaderIcicles,
  ChristmasHeaderSnowBank,
  HeaderDarkSnowOverlay,
} from "@/components/ChristmasDecorations";

interface SiteHeaderProps {
  theme?: SiteTheme;
}

export function SiteHeader({ theme = "default" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isChristmas = theme === "christmas";
  const isAnniversary = theme === "anniversary";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        isChristmas
          ? `dark-surface bg-gradient-to-b from-[#0e4e24] via-[#0b3c1c] to-[#082c14] text-silk border-b border-[#d4e6f1]/80 ${
              scrolled ? "shadow-[0_10px_28px_-14px_rgba(7,28,14,0.5)]" : ""
            }`
          : `bg-silk/95 backdrop-blur-sm border-b border-line ${
              scrolled ? "shadow-[0_6px_24px_-16px_rgba(11,41,21,0.22)]" : ""
            }`
      }`}
    >
      {isAnniversary && (
        <div aria-hidden="true" className="anniversary-gold-rule" />
      )}
      <div className="relative">
        {isChristmas && (
          <>
            <HeaderDarkSnowOverlay />
            <ChristmasHeaderSnowBank />
          </>
        )}
        <div
          className={`relative z-10 mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-6 ${
            isChristmas ? "h-[84px] pt-2" : "h-20"
          }`}
        >
          <Link
            href="/"
            className="flex items-center gap-3.5 group shrink-0"
            onClick={() => setOpen(false)}
          >
            <span className="relative h-12 w-12 shrink-0">
              <span
                className={`relative h-12 w-12 rounded-full bg-silk overflow-hidden flex items-center justify-center ${
                  isChristmas
                    ? "ring-2 ring-[#e9c770]/75"
                    : isAnniversary
                      ? "ring-2 ring-[#c6922e]/65"
                      : "border border-line"
                }`}
              >
                <Image
                  src="/images/lebc-logo.jpg"
                  alt="Lemery Evangelical Bible Church official logo"
                  width={48}
                  height={48}
                  className="h-11 w-11 object-contain"
                  priority
                />
              </span>
              {isChristmas && (
                <ChristmasHat className="absolute -top-3 -right-2.5 h-7 w-7 rotate-[18deg] drop-shadow-[0_1px_1px_rgba(11,41,21,0.25)]" />
              )}
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className={`font-serif text-[15px] sm:text-[17px] xl:text-[18px] font-semibold tracking-tight transition-colors ${
                  isChristmas
                    ? "text-[#fcfaf5] group-hover:text-[#f1d58a]"
                    : "text-ink group-hover:text-emerald-deep"
                }`}
              >
                Lemery Evangelical Bible Church
              </span>
              <span
                className={`text-[12px] font-medium tracking-[0.01em] ${
                  isChristmas
                    ? "text-[#f1d58a]"
                    : isAnniversary
                      ? "text-[#8e6412]"
                      : "text-ink-muted"
                }`}
              >
                {isAnniversary
                  ? `${CHURCH.shortName} · Est. ${CHURCH.foundedYear} · ${CHURCH.yearsLabel}`
                  : `${CHURCH.shortName} · Est. ${CHURCH.foundedYear}`}
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (isChristmas) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative text-[15px] font-medium transition-colors duration-150 rounded-md ${
                      active
                        ? "bg-[#fcfaf5] text-[#0b3c1c] font-semibold px-3 py-1 shadow-[0_1px_3px_rgba(0,0,0,0.2)]"
                        : "text-[#e6f3ea] hover:text-[#f1d58a] px-1 py-1"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-[15px] font-medium transition-colors duration-200 ${
                    active
                      ? isAnniversary
                        ? "text-[#8e6412]"
                        : "text-emerald-deep"
                      : "text-ink-muted hover:text-ink nav-link-underline"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      className={`absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full ${
                        isAnniversary ? "bg-[#c6922e]" : "bg-emerald"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/visit"
              className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-[14px] font-semibold text-silk active:scale-[0.985] transition-colors duration-150 ${
                isChristmas
                  ? "bg-[#982027] hover:bg-[#7c181e] ring-1 ring-[#e9c770]/50"
                  : isAnniversary
                    ? "bg-emerald-deep hover:bg-emerald-hover ring-1 ring-[#c6922e]/50"
                    : "bg-emerald-deep hover:bg-emerald-hover"
              }`}
            >
              Plan Your Visit
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border transition-colors ${
              isChristmas
                ? "border-white/35 text-[#fcfaf5] hover:bg-white/10"
                : "border-line text-ink hover:bg-stone"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Hanging glistening icicles draped cleanly beneath the evergreen ribbon */}
        {isChristmas && !open && <ChristmasHeaderIcicles />}
      </div>

      {/* Mobile navigation drawer */}
      {open && (
        <div
          id="mobile-nav"
          className="lg:hidden sanctuary-panel-in border-t border-line bg-silk px-5 pt-4 pb-6 shadow-[0_12px_28px_-18px_rgba(11,41,21,0.28)]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`py-3.5 text-[16px] font-medium border-b border-line/70 flex items-center justify-between transition-colors ${
                    active ? "text-emerald-deep font-semibold" : "text-ink"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isAnniversary ? "bg-[#c6922e]" : "bg-emerald"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <Link
              href="/visit"
              onClick={() => setOpen(false)}
              className={`w-full inline-flex items-center justify-center rounded-md px-5 py-3 text-[15px] font-semibold text-silk active:scale-[0.985] transition-colors duration-150 ${
                isChristmas
                  ? "bg-[#982027] hover:bg-[#7c181e]"
                  : "bg-emerald-deep hover:bg-emerald-hover"
              }`}
            >
              Plan Your Visit
            </Link>
            <a
              href={CHURCH.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-line px-5 py-2.5 text-[14px] font-medium text-ink hover:bg-stone transition-colors"
            >
              Follow {CHURCH.handle} on Facebook
              <ArrowUpRight className="h-4 w-4 text-ink-muted" />
            </a>
          </div>

          <div className="mt-5 pt-4 border-t border-line space-y-2 text-[13px] text-ink-muted">
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-emerald-deep shrink-0" />
              <span>{CHURCH.sundayLabel}</span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-emerald-deep shrink-0 mt-0.5" />
              <span>{CHURCH.addressShort}</span>
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
