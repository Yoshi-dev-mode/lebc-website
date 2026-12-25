import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CHURCH } from "@/data/church";
import { FACEBOOK_ALBUM_ARCHIVE } from "@/data/albums";
import { getPublicAnnouncements } from "@/lib/announcements";
import { getSiteTheme } from "@/lib/theme";
import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { EventPhotoGallery } from "@/components/EventPhotoGallery";
import { FacebookAlbumArchive } from "@/components/FacebookAlbumArchive";
import { SeasonalSnowfall } from "@/components/SeasonalSnowfall";
import { ChristmasTree, PineTreeSkyline, SnowHeading } from "@/components/ChristmasDecorations";

export const metadata: Metadata = {
  title: "Events & Gallery",
  description:
    "Browse real photographs from recent 2026 gatherings at Lemery Evangelical Bible Church — Christmas Family Banquet, 51st Church Anniversary, Baptism 2026, Family Fellowships, Youth & Young Pro, and Family Day Out.",
};

export default async function EventsPage() {
  const [announcements, theme] = await Promise.all([
    getPublicAnnouncements(),
    getSiteTheme(),
  ]);
  const isChristmas = theme === "christmas";
  const isAnniversary = theme === "anniversary";

  return (
    <>
      {/* Editorial Opening */}
      <section className="bg-silk pt-16 sm:pt-24 pb-12 sm:pb-16 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-start gap-4">
              {isChristmas && <ChristmasTree size="md" className="hidden sm:block mt-1" />}
              <SnowHeading
                as="h1"
                variant="light"
                className="font-serif text-[clamp(2.35rem,4.5vw,3.7rem)] leading-[1.08] tracking-[-0.025em] font-medium text-ink"
              >
                Recent events &amp; moments from{" "}
                <span
                  className={`italic ${
                    isChristmas
                      ? "text-[#982027]"
                      : isAnniversary
                        ? "text-[#8e6412]"
                        : "text-emerald-deep"
                  }`}
                >
                  {CHURCH.hashtag}
                </span>
              </SnowHeading>
            </div>
            <p className="text-[17px] leading-[1.65] text-ink-muted max-w-[60ch]">
              Real highlights from our 2026 gatherings—shared meals, beachside
              baptisms, youth retreats, and Sunday celebrations. Click any photo
              to view it larger or open the full album on Facebook.
            </p>
          </div>
          <a
            href={CHURCH.facebookAlbumsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-emerald-deep hover:underline shrink-0"
          >
            See all albums on Facebook
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Live Announcements from LEBC Admin Portal / Supabase */}
      <AnnouncementsSection announcements={announcements} compact theme={theme} />

      {/* Interactive Filterable Gallery */}
      <section className="bg-silk py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <EventPhotoGallery />
        </div>
      </section>

      {/* Facebook Album Archive (2023–2026) */}
      <section className="bg-stone py-20 sm:py-24 border-t border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <SnowHeading
              as="h2"
              variant="light"
              className="font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
            >
              Facebook album archive (2023–2026)
            </SnowHeading>
            <p className="text-[15px] text-ink-muted">
              Browse all {FACEBOOK_ALBUM_ARCHIVE.length} church event albums
              from 2023 to 2026—each linking directly to its full gallery on{" "}
              <a
                href={CHURCH.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-deep hover:underline"
              >
                {CHURCH.handle}
              </a>
              .
            </p>
          </div>

          <FacebookAlbumArchive />
        </div>
      </section>

      {/* Closing Invitation */}
      <section className="dark-surface relative overflow-hidden bg-forest text-silk py-16 sm:py-20">
        {isChristmas && (
          <>
            <SeasonalSnowfall />
            <PineTreeSkyline />
          </>
        )}
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <SnowHeading
              as="h2"
              variant="dark"
              className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.18] tracking-[-0.02em] font-medium text-silk"
            >
              Be part of our next gathering
            </SnowHeading>
            <p className="text-[16px] text-[#cbe0d1]">
              Join us in person every Sunday at {CHURCH.sundayTime} in Lemery,
              Batangas, and follow {CHURCH.handle} for upcoming fellowship
              dates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/visit"
              className={`inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[15px] font-semibold transition-colors ${
                isChristmas
                  ? "bg-[#982027] text-[#fcfaf5] hover:bg-[#7c181e]"
                  : "bg-emerald text-forest hover:bg-[#3ad155]"
              }`}
            >
              Plan Your Visit
              <ArrowRight className="h-4 w-4" />
            </Link>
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
        </div>
      </section>
    </>
  );
}
