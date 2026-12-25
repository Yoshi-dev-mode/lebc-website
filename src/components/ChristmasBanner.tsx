"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Sparkles, Star, X } from "lucide-react";
import { ANNIVERSARY_COPY, CHRISTMAS_COPY } from "@/data/church";
import type { SiteTheme } from "@/lib/theme";

interface ChristmasBannerProps {
  theme: SiteTheme;
}

export function ChristmasBanner({ theme }: ChristmasBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (theme === "default" || dismissed) return null;

  const isChristmas = theme === "christmas";
  const copy = isChristmas ? CHRISTMAS_COPY : ANNIVERSARY_COPY;

  return (
    <div
      role="region"
      aria-label={isChristmas ? "Christmas seasonal greeting" : "Church anniversary banner"}
      className={
        isChristmas
          ? "dark-surface bg-[#7e1920] text-[#fcfaf5] border-b border-[rgba(233,199,112,0.38)]"
          : "dark-surface bg-[#0f381f] text-[#fcfaf5] border-b border-[rgba(233,199,112,0.42)]"
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-2.5 flex items-center justify-between gap-3 text-[13px] sm:text-[14px]">
        <div className="flex items-center gap-2.5 min-w-0">
          {isChristmas ? (
            <Star
              className="h-3.5 w-3.5 text-[#f1d58a] fill-[#f1d58a] shrink-0"
              aria-hidden="true"
            />
          ) : (
            <Sparkles
              className="h-3.5 w-3.5 text-[#f1d58a] shrink-0"
              aria-hidden="true"
            />
          )}
          <p className="truncate sm:whitespace-normal">
            <span className="font-semibold">{copy.bannerShort}</span>
            <span className="hidden md:inline text-[#f3e6ca]">
              {" "}
              — {copy.bannerVerse}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={copy.bannerHref}
            className="group hidden sm:inline-flex items-center gap-1 font-semibold text-[#f5dc97] hover:underline whitespace-nowrap"
          >
            {copy.bannerCta}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label={isChristmas ? "Dismiss Christmas greeting" : "Dismiss anniversary banner"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#f3e6ca] hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
