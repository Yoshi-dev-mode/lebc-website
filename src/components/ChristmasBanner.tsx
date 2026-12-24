"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Star, X } from "lucide-react";
import { CHRISTMAS_COPY } from "@/data/church";

export function ChristmasBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Christmas seasonal greeting"
      className="dark-surface bg-[#7e1920] text-[#fcfaf5] border-b border-[rgba(233,199,112,0.38)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-2.5 flex items-center justify-between gap-3 text-[13px] sm:text-[14px]">
        <div className="flex items-center gap-2.5 min-w-0">
          <Star
            className="h-3.5 w-3.5 text-[#f1d58a] fill-[#f1d58a] shrink-0"
            aria-hidden="true"
          />
          <p className="truncate sm:whitespace-normal">
            <span className="font-semibold">{CHRISTMAS_COPY.bannerShort}</span>
            <span className="hidden md:inline text-[#f3e6ca]">
              {" "}
              — {CHRISTMAS_COPY.bannerVerse}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={CHRISTMAS_COPY.bannerHref}
            className="group hidden sm:inline-flex items-center gap-1 font-semibold text-[#f5dc97] hover:underline whitespace-nowrap"
          >
            {CHRISTMAS_COPY.bannerCta}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss Christmas greeting"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#f3e6ca] hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
