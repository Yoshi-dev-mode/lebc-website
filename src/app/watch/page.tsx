import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play, Radio } from "lucide-react";
import { CHURCH } from "@/data/church";
import { getFacebookPageData } from "@/lib/facebook";
import { getSiteTheme } from "@/lib/theme";
import { ShareInviteToolkit } from "@/components/ShareInviteToolkit";
import { SeasonalSnowfall } from "@/components/SeasonalSnowfall";
import { PineTreeSkyline, SnowHeading } from "@/components/ChristmasDecorations";
import { FollowerCounter } from "@/components/FollowerCounter";

export const metadata: Metadata = {
  title: "Watch & Connect",
  description:
    "Watch Sunday Worship Service live every Sunday at 9:30 AM PHT with Lemery Evangelical Bible Church on Facebook @lebcfamily and share #pamilyanglebc.",
};

export default async function WatchPage() {
  const [fb, theme] = await Promise.all([
    getFacebookPageData(),
    getSiteTheme(),
  ]);
  const isChristmas = theme === "christmas";
  const isAnniversary = theme === "anniversary";

  return (
    <>
      {/* Live Stream Hero Split */}
      <section className="dark-surface relative overflow-hidden bg-forest text-silk py-16 sm:py-24">
        {isChristmas && (
          <>
            <SeasonalSnowfall />
            <PineTreeSkyline />
          </>
        )}
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            {fb.isLiveNow && (
              <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#9deea9]">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald animate-pulse" />
                Live Now on Facebook
              </p>
            )}
            <SnowHeading
              as="h1"
              variant="dark"
              className="font-serif text-[clamp(2.35rem,4.5vw,3.6rem)] leading-[1.08] tracking-[-0.025em] font-medium text-silk"
            >
              Watch Sunday Worship live with{" "}
              <span
                className={`italic ${
                  isChristmas || isAnniversary ? "text-[#f1d58a]" : "text-[#b5f2bf]"
                }`}
              >
                {CHURCH.hashtag}
              </span>
            </SnowHeading>
            <p className="text-[17px] leading-[1.65] text-[#cbe0d1] max-w-[56ch]">
              Join us live on Facebook every{" "}
              <span className="text-silk font-semibold tabular-nums">
                Sunday at {CHURCH.sundayTime} PHT
              </span>{" "}
              for praise and worship, prayer, and practical Bible preaching from
              our sanctuary in Lemery, Batangas.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={CHURCH.facebookLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[15px] font-semibold transition-colors ${
                  isChristmas
                    ? "bg-[#982027] text-[#fcfaf5] hover:bg-[#7c181e]"
                    : "bg-emerald text-forest hover:bg-[#3ad155]"
                }`}
              >
                <Radio className="h-4 w-4" />
                Watch on Facebook Live
              </a>
              <a
                href={CHURCH.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[rgba(203,224,209,0.35)] px-5 py-3.5 text-[15px] font-medium text-silk hover:bg-forest-soft transition-colors"
              >
                Follow {CHURCH.handle}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <p className="text-[14px] text-[#cbe0d1] tabular-nums">
              Currently{" "}
              <span className="text-silk font-semibold">
                <FollowerCounter count={fb.followerCount} /> followers
              </span>{" "}
              on Facebook — help us welcome our next neighbors!
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-forest-soft">
              <Image
                src="/images/pulpit-sanctuary.jpg"
                alt="Preaching behind the clear acrylic pulpit inside the Lemery Evangelical Bible Church sanctuary."
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="hero-photo-open object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Recent Sunday Worship Gatherings */}
      <section className="bg-silk py-20 sm:py-24 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <SnowHeading
                as="h2"
                variant="light"
                className="font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
              >
                Recent Sunday gatherings
              </SnowHeading>
              <p className="text-[15px] text-ink-muted max-w-xl">
                Catch up on full worship services and messages archived on our
                official Facebook page
                {fb.source === "live" ? ` · Synced with ${CHURCH.handle}.` : "."}
              </p>
            </div>
            <a
              href={CHURCH.facebookLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-emerald-deep hover:underline shrink-0"
            >
              Open Facebook video library
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="divide-y divide-line border-t border-b border-line">
            {fb.livestreams.map((stream) => (
              <a
                key={stream.id}
                href={stream.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-center"
              >
                <div className="sm:col-span-7 flex items-start gap-4">
                  <span className="h-10 w-10 rounded-full bg-sage text-emerald-deep flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-deep group-hover:text-silk transition-colors">
                    <Play className="h-4 w-4 ml-0.5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink group-hover:text-emerald-deep transition-colors">
                      {stream.title}
                    </h3>
                    <p className="text-[14px] text-ink-muted mt-0.5">
                      {stream.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={`sm:col-span-3 sm:text-right text-[14px] tabular-nums ${
                    stream.isLive ? "text-emerald-deep font-semibold" : "text-ink-muted"
                  }`}
                >
                  {stream.recency} · {stream.duration}
                </div>

                <div className="sm:col-span-2 sm:text-right">
                  <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-emerald-deep group-hover:underline">
                    {stream.isLive ? "Watch live" : "Watch"}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Grow #pamilyanglebc Toolkit */}
      <section className="bg-stone py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <SnowHeading
              as="h2"
              variant="light"
              wrapperClassName="flex flex-col items-center"
              className="font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
            >
              Help spread the word in Lemery
            </SnowHeading>
            <p className="text-[16px] leading-[1.6] text-ink-muted">
              A simple share or invitation on Facebook can be how a neighbor or
              loved one finds hope this Sunday.
            </p>
          </div>

          <ShareInviteToolkit variant="light" />

          <div className="text-center pt-2">
            <Link
              href="/visit"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-emerald-deep hover:underline"
            >
              Ready to visit us in person? Plan your Sunday
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
