import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { ANNIVERSARY_COPY, CHRISTMAS_COPY, CHURCH, NAV_LINKS } from "@/data/church";
import { getFacebookPageData } from "@/lib/facebook";
import type { SiteTheme } from "@/lib/theme";
import { SeasonalSnowfall } from "@/components/SeasonalSnowfall";
import { ChristmasTree, PineTreeSkyline } from "@/components/ChristmasDecorations";

interface SiteFooterProps {
  theme: SiteTheme;
}

export async function SiteFooter({ theme }: SiteFooterProps) {
  const fb = await getFacebookPageData();
  const isChristmas = theme === "christmas";
  const isAnniversary = theme === "anniversary";

  return (
    <footer className="dark-surface relative overflow-hidden bg-forest text-silk">
      <div
        aria-hidden="true"
        className={
          isChristmas
            ? "christmas-gold-rule relative z-10"
            : isAnniversary
              ? "anniversary-gold-rule relative z-10"
              : "h-[2px] bg-emerald"
        }
      />
      {isChristmas && (
        <>
          <SeasonalSnowfall />
          <PineTreeSkyline />
        </>
      )}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[rgba(203,224,209,0.2)]">
          {/* Identity column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-silk flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/images/lebc-logo.jpg"
                  alt="Lemery Evangelical Bible Church emblem"
                  width={56}
                  height={56}
                  className="h-12 w-12 object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-silk leading-snug">
                  {CHURCH.name}
                </p>
                <p className="text-[13px] text-[#cbe0d1]">
                  {CHURCH.theme} · {CHURCH.yearsLabel} in Lemery
                </p>
              </div>
            </div>

            <p className="text-[15px] leading-relaxed text-[#cbe0d1] max-w-md">
              {CHURCH.graceStatement} Led by{" "}
              <span className="text-silk font-medium">{CHURCH.pastor}</span>.
              A warm, multi-generational church family serving Lemery and
              neighboring towns across Batangas.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={CHURCH.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald px-4 py-2.5 text-[14px] font-semibold text-forest hover:bg-[#3ad155] transition-colors"
              >
                Follow {CHURCH.handle}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={CHURCH.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(203,224,209,0.35)] px-4 py-2.5 text-[14px] font-medium text-silk hover:bg-forest-soft transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Message Us
              </a>
            </div>
          </div>

          {/* Visit details */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-lg font-medium text-silk">
              Join Us This Sunday
            </h3>
            <ul className="space-y-3.5 text-[15px] text-[#cbe0d1]">
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-emerald shrink-0 mt-1" />
                <div>
                  <p className="text-silk font-medium tabular-nums">
                    Sundays at {CHURCH.sundayTime}
                  </p>
                  <p className="text-[13px] text-[#cbe0d1]">
                    In-person sanctuary & Facebook Live
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-emerald shrink-0 mt-1" />
                <div>
                  <p className="text-silk">{CHURCH.addressShort}</p>
                  <a
                    href={CHURCH.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] text-[#9deea9] hover:underline mt-0.5"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-medium text-silk">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#cbe0d1] hover:text-silk hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/visit#prayer"
                  className="text-[#cbe0d1] hover:text-silk hover:underline transition-colors"
                >
                  Prayer Requests
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#cbe0d1]">
          <p>
            © 2026 {CHURCH.name}. All rights reserved.
          </p>
          <p className="font-medium text-silk tabular-nums inline-flex items-center gap-2">
            {isChristmas ? (
              <>
                <ChristmasTree size="sm" variant="dark" className="w-5 h-6" />
                <span>
                  <span className="text-[#f1d58a]">{CHRISTMAS_COPY.footerGreeting}</span>
                  {" · "}
                  {fb.followerCount.toLocaleString()} followers on Facebook
                </span>
              </>
            ) : isAnniversary ? (
              <span>
                <span className="text-[#f1d58a]">{ANNIVERSARY_COPY.footerGreeting}</span>
                {" · "}
                {fb.followerCount.toLocaleString()} followers on Facebook
              </span>
            ) : (
              <>
                {CHURCH.hashtag} · {fb.followerCount.toLocaleString()} followers on Facebook
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
