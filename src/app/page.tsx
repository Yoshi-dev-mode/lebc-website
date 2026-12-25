import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Users,
  Play,
} from "lucide-react";
import {
  ANNIVERSARY_COPY,
  CHRISTMAS_COPY,
  CHURCH,
  EVENT_PHOTOS,
  MINISTRIES,
  RECENT_EVENTS,
} from "@/data/church";
import { getFacebookPageData } from "@/lib/facebook";
import { getPublicAnnouncements } from "@/lib/announcements";
import { getSiteTheme } from "@/lib/theme";
import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { ShareInviteToolkit } from "@/components/ShareInviteToolkit";
import { RevealFrame } from "@/components/RevealFrame";
import { SeasonalSnowfall } from "@/components/SeasonalSnowfall";
import { ChristmasTree, PineTreeSkyline, SnowHeading } from "@/components/ChristmasDecorations";
import { FollowerCounter } from "@/components/FollowerCounter";

export default async function HomePage() {
  const [fb, announcements, theme] = await Promise.all([
    getFacebookPageData(),
    getPublicAnnouncements(),
    getSiteTheme(),
  ]);
  const isChristmas = theme === "christmas";
  const isAnniversary = theme === "anniversary";
  const featuredStreams = fb.livestreams.slice(0, 3);
  const featuredPhotos = EVENT_PHOTOS.filter((p) => p.featuredOnHome);
  const albumLookup = new Map(RECENT_EVENTS.map((a) => [a.id, a]));

  return (
    <>
      {/* 1. Full-Bleed Sanctuary Hero */}
      <section className="dark-surface relative min-h-[82vh] lg:min-h-[86vh] flex flex-col justify-end overflow-hidden bg-forest text-silk">
        <Image
          src="/images/hero-congregation.jpg"
          alt="The Lemery Evangelical Bible Church congregation gathered together inside the green-and-wood sanctuary beneath the illuminated cross."
          fill
          priority
          sizes="100vw"
          className="hero-photo-open object-cover object-center"
        />
        {/* Layered directional forest scrim so faces stay visible while headline stays crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071c0e]/95 via-[#0b2915]/60 to-[#0b2915]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071c0e]/80 via-[#071c0e]/35 to-transparent"
        />
        {isChristmas && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(233,199,112,0.22),transparent_56%)]"
            />
            <SeasonalSnowfall />
          </>
        )}
        {isAnniversary && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_22%,rgba(233,199,112,0.2),transparent_58%)]"
          />
        )}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-28 pb-12 sm:pb-14">
          <div className="max-w-2xl">
            <SnowHeading
              as="h1"
              variant="dark"
              className="sanctuary-reveal font-serif text-[clamp(2.55rem,5.4vw,4.5rem)] leading-[1.06] tracking-[-0.025em] font-medium text-silk"
            >
              A Place to Belong.{" "}
              <span
                className={`italic font-normal ${
                  isChristmas || isAnniversary ? "text-[#f1d58a]" : "text-[#b5f2bf]"
                }`}
              >
                A Family in Christ.
              </span>
            </SnowHeading>
            <div className="sanctuary-reveal-delay-1">
              <p className="mt-5 text-[17px] sm:text-[18px] leading-[1.6] text-[#e5f2e9] max-w-xl">
                {isChristmas ? (
                  CHRISTMAS_COPY.heroSubtitle
                ) : isAnniversary ? (
                  ANNIVERSARY_COPY.heroSubtitle
                ) : (
                  <>
                    For 51 years in Lemery, Batangas, {CHURCH.name} has been a
                    warm household proclaiming Christ as Lord—saved by grace
                    through faith in Christ alone.
                  </>
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/visit"
                  className={`group inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[15px] font-semibold active:scale-[0.985] transition-colors duration-150 ${
                    isChristmas
                      ? "bg-[#982027] text-[#fcfaf5] hover:bg-[#7c181e]"
                      : isAnniversary
                        ? "bg-[#c6922e] text-[#0b2915] hover:bg-[#d6a43e]"
                        : "bg-emerald text-forest hover:bg-[#3ad155]"
                  }`}
                >
                  Plan Your Visit
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href={CHURCH.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md border border-[rgba(253,253,253,0.45)] bg-[#0b2915]/45 backdrop-blur-sm px-5 py-3.5 text-[15px] font-medium text-silk hover:bg-[#0b2915]/75 active:scale-[0.985] transition-all duration-150"
                >
                  Watch &amp; Follow {CHURCH.handle}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* No-Scroll Essentials Ledger Bar anchored at bottom of Hero */}
        <div className="sanctuary-reveal-delay-2 relative z-10 border-t border-[rgba(203,224,209,0.28)] bg-[#071c0e]/90 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(203,224,209,0.22)]">
            <div className="py-4 sm:py-5 md:pr-6 flex items-center gap-3.5">
              <Clock className="h-5 w-5 text-emerald shrink-0" />
              <div>
                <p className="text-[15px] font-semibold text-silk tabular-nums">
                  {CHURCH.sundayLabel}
                </p>
                <p className="text-[13px] text-[#cbe0d1]">
                  Sunday Worship Service · In-Person &amp; Live
                </p>
              </div>
            </div>

            <div className="py-4 sm:py-5 md:px-6 flex items-center gap-3.5">
              <MapPin className="h-5 w-5 text-emerald shrink-0" />
              <div>
                <p className="text-[15px] font-semibold text-silk">
                  {CHURCH.addressShort}
                </p>
                <a
                  href={CHURCH.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-[#9deea9] hover:underline inline-flex items-center gap-1"
                >
                  Get directions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="py-4 sm:py-5 md:pl-6 flex items-center gap-3.5">
              <Users className="h-5 w-5 text-emerald shrink-0" />
              <div>
                <p className="text-[15px] font-semibold text-silk tabular-nums">
                  <FollowerCounter count={fb.followerCount} /> Followers on Facebook
                </p>
                <a
                  href={CHURCH.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-[#9deea9] hover:underline inline-flex items-center gap-1"
                >
                  Join {CHURCH.hashtag}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Announcements from LEBC Admin Portal / Supabase */}
      <AnnouncementsSection announcements={announcements} theme={theme} />

      {/* 2. What to Expect This Sunday (Silk White) */}
      <section className="bg-silk py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <SnowHeading
                as="h2"
                variant="light"
                className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
              >
                What to expect on your first Sunday
              </SnowHeading>
              <p className="text-[16px] leading-[1.65] text-ink-muted max-w-[60ch]">
                Visiting a new church can feel unfamiliar, so we keep things
                simple, honest, and welcoming. Here is what a Sunday morning at{" "}
                {CHURCH.shortName} feels like.
              </p>
            </div>

            <div className="divide-y divide-line border-t border-b border-line">
              <div className="py-6 space-y-1.5">
                <h3 className="font-serif text-xl font-medium text-ink">
                  Come just as you are
                </h3>
                <p className="text-[15px] leading-[1.6] text-ink-muted">
                  From casual everyday attire to Sunday best, you are welcome
                  here. Our hospitality team will greet you at the courtyard and
                  help you find a comfortable seat before worship starts at{" "}
                  <span className="font-medium text-ink tabular-nums">
                    {CHURCH.sundayTime}
                  </span>
                  .
                </p>
              </div>

              <div className="py-6 space-y-1.5">
                <h3 className="font-serif text-xl font-medium text-ink">
                  Heartfelt worship &amp; clear Bible teaching
                </h3>
                <p className="text-[15px] leading-[1.6] text-ink-muted">
                  Our worship band leads classic hymns and songs glorifying
                  Christ, followed by practical, Scripture-centered preaching in
                  warm English and Tagalog that speaks to real family life.
                </p>
              </div>

              <div className="py-6 space-y-1.5">
                <h3 className="font-serif text-xl font-medium text-ink">
                  A home for kids, youth, and whole families
                </h3>
                <p className="text-[15px] leading-[1.6] text-ink-muted">
                  Bring the whole household. We have generations seated side by
                  side—children, youth, young professionals, parents, and
                  grandparents—welcoming neighbors from{" "}
                  {CHURCH.serviceTowns.slice(0, 5).join(", ")}, and across
                  Batangas.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/visit"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-emerald-deep hover:underline"
              >
                Read the full visitor guide
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={CHURCH.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink-muted hover:text-ink transition-colors"
              >
                Open Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-2">
            <figure className="space-y-3">
              <RevealFrame className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-stone">
                <Image
                  src="/images/church-exterior.jpg"
                  alt="Congregation gathered in the paved courtyard outside the white and red-roofed Lemery Evangelical Bible Church building."
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center"
                />
              </RevealFrame>
              <figcaption className="text-[14px] leading-relaxed text-ink-muted flex flex-wrap items-center justify-between gap-2">
                <span>
                  Our church campus at Filipinismo St., Corner Mariño, Lemery,
                  Batangas.
                </span>
                <span className="font-medium text-emerald-deep">
                  Est. {CHURCH.foundedYear}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Meet Pastor Emmanuel C. Aranas (Warm Stone) */}
      <section className="bg-stone py-20 sm:py-28 border-t border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <RevealFrame className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-xl bg-sage">
              <Image
                src="/images/pastor-emmanuel-preaching.jpg"
                alt="Pastor Emmanuel C. Aranas preaching with a microphone inside the LEBC sanctuary."
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </RevealFrame>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SnowHeading
              as="h2"
              variant="light"
              className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
            >
              A welcome from {CHURCH.pastor}
            </SnowHeading>

            <blockquote className="font-serif italic text-[20px] sm:text-[23px] leading-[1.5] text-emerald-deep max-w-[46ch]">
              “{CHURCH.tagalogWelcome}”
            </blockquote>

            <p className="text-[16px] leading-[1.7] text-ink-muted max-w-[62ch]">
              Whether you have followed Jesus for decades, are returning to
              church after a long season away, or are simply curious about who
              God is, there is a seat at the table for you here. For over five
              decades in Lemery, our mission has stayed unchanged:{" "}
              <span className="font-medium text-ink">{CHURCH.tagline}</span>—to
              love God closely, love one another with forgiveness and respect,
              and share the hope of the Gospel sincerely.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <div>
                <p className="font-semibold text-[16px] text-ink">
                  {CHURCH.pastor}
                </p>
                <p className="text-[14px] text-ink-muted">
                  {CHURCH.pastorRole} · {CHURCH.name}
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-silk px-5 py-2.5 text-[14px] font-semibold text-ink hover:bg-sage transition-colors"
              >
                Our Story &amp; Beliefs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Life Together & Ministries (Silk White — Asymmetric Editorial Gallery) */}
      <section className="bg-silk py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <SnowHeading
                as="h2"
                variant="light"
                className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
              >
                Real community across every generation
              </SnowHeading>
              <p className="text-[16px] leading-[1.6] text-ink-muted">
                Every photo on this site is our real church family serving,
                singing, studying Scripture, and celebrating God’s faithfulness
                together.
              </p>
            </div>
            <Link
              href="/ministries"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-emerald-deep hover:underline shrink-0"
            >
              Explore all ministries
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Asymmetric 12-column photographic spread (not equal cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <Link
              href="/ministries#worship"
              className="group lg:col-span-7 flex flex-col gap-3.5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone">
                <Image
                  src="/images/worship-band.jpg"
                  alt="LEBC musicians leading Sunday worship on guitars, keyboard, bass, and drums."
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-emerald-deep transition-colors">
                    Music &amp; Praise &amp; Worship
                  </h3>
                  <p className="text-[15px] text-ink-muted mt-1">
                    Song leaders and live musicians keeping Sunday worship
                    centered on Christ.
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-emerald-deep shrink-0" />
              </div>
            </Link>

            <div className="lg:col-span-5 flex flex-col gap-8">
              <Link
                href="/ministries#youth"
                className="group flex flex-col gap-3"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone">
                  <Image
                    src="/images/youth-young-pro.jpg"
                    alt="LEBC Youth and Young Pro members smiling and posing together indoors during church fellowship."
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink group-hover:text-emerald-deep transition-colors">
                    Youth &amp; Young Pro
                  </h3>
                  <p className="text-[14px] text-ink-muted mt-0.5">
                    Discipleship and friendship for students and young adults.
                  </p>
                </div>
              </Link>

              <Link
                href="/ministries#fellowship"
                className="group flex flex-col gap-3"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone">
                  <Image
                    src="/images/baptism-fellowship.jpg"
                    alt="Families, kids, and youth gathered by the sea during LEBC Baptism 2026 fellowship."
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink group-hover:text-emerald-deep transition-colors">
                    Family Fellowships &amp; Baptisms
                  </h3>
                  <p className="text-[14px] text-ink-muted mt-0.5">
                    Shared meals, seaside baptisms, and life together beyond
                    Sunday morning.
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Clean hairline ministry directory index */}
          <div className="mt-14 pt-10 border-t border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
            {MINISTRIES.map((ministry) => (
              <Link
                key={ministry.id}
                href={`/ministries#${ministry.id}`}
                className="group pb-5 border-b border-line/70 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-[18px] font-medium text-ink group-hover:text-emerald-deep transition-colors">
                    {ministry.name}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-ink-muted group-hover:text-emerald-deep transition-colors shrink-0" />
                </div>
                <p className="text-[14px] leading-relaxed text-ink-muted">
                  {ministry.shortDesc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Recent Events & Moments (Warm Stone) */}
      <section className="bg-stone py-20 sm:py-28 border-t border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <SnowHeading
                as="h2"
                variant="light"
                className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
              >
                Recent moments from {CHURCH.hashtag}
              </SnowHeading>
              <p className="text-[16px] leading-[1.6] text-ink-muted">
                Highlights from our 2026 church calendar—Christmas banquet, our
                51st anniversary, beach baptisms, family fellowships, and youth
                retreats.
              </p>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-emerald-deep hover:underline shrink-0"
            >
              Browse all 2026 albums
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {featuredPhotos.map((photo) => {
              const album = albumLookup.get(photo.albumId);
              return (
                <Link
                  key={photo.id}
                  href="/events"
                  className="group flex flex-col gap-3"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-sage">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
                      className={`object-cover transition-transform duration-500 group-hover:scale-[1.025] ${
                        photo.imagePosition ?? "object-center"
                      }`}
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2 text-[13px]">
                      <span className="font-semibold text-emerald-deep group-hover:underline">
                        {album?.shortLabel}
                      </span>
                      <span className="text-ink-muted tabular-nums">
                        {album?.date}
                      </span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-ink-muted">
                      {photo.caption}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Deep Forest Band — Watch Live & Grow #pamilyanglebc */}
      <section className="dark-surface relative overflow-hidden bg-forest text-silk py-20 sm:py-28">
        {isChristmas && (
          <>
            <SeasonalSnowfall />
            <PineTreeSkyline />
          </>
        )}
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              {fb.isLiveNow && (
                <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#9deea9]">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald animate-pulse" />
                  Live Now on Facebook
                </p>
              )}
              <SnowHeading
                as="h2"
                variant="dark"
                className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.12] tracking-[-0.02em] font-medium text-silk"
              >
                Worship with{" "}
                <span
                  className={`italic ${
                    isChristmas || isAnniversary ? "text-[#f1d58a]" : "text-[#b5f2bf]"
                  }`}
                >
                  {CHURCH.hashtag}
                </span>{" "}
                from anywhere
              </SnowHeading>
              <p className="text-[16px] leading-[1.65] text-[#cbe0d1] max-w-[58ch]">
                Can’t make it in person this Sunday? Tune in to our Sunday
                Worship livestream every week at{" "}
                <span className="text-silk font-medium tabular-nums">
                  {CHURCH.sundayTime}
                </span>
                . Join{" "}
                <span className="text-silk font-semibold tabular-nums">
                  <FollowerCounter count={fb.followerCount} /> followers
                </span>{" "}
                on Facebook as we grow toward{" "}
                <span className="text-silk font-medium tabular-nums">
                  {CHURCH.followerGoal.toLocaleString()}+
                </span>{" "}
                neighbors reached with the Gospel.
              </p>

              <div className="space-y-3 pt-1">
                {featuredStreams.map((stream) => (
                  <a
                    key={stream.id}
                    href={stream.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5 border-b border-[rgba(203,224,209,0.2)] hover:border-emerald transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <Play className="h-4 w-4 text-emerald shrink-0" />
                      <span className="text-[15px] font-medium text-silk truncate group-hover:text-[#b5f2bf] transition-colors">
                        {stream.title}
                      </span>
                    </div>
                    <span
                      className={`text-[13px] tabular-nums shrink-0 ${
                        stream.isLive ? "text-[#9deea9] font-semibold" : "text-[#cbe0d1]"
                      }`}
                    >
                      {stream.duration}
                    </span>
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={CHURCH.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-emerald px-5 py-3 text-[15px] font-semibold text-forest hover:bg-[#3ad155] transition-colors"
                >
                  Follow {CHURCH.handle}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/watch"
                  className="inline-flex items-center gap-2 px-3 py-3 text-[15px] font-medium text-silk hover:text-[#b5f2bf] transition-colors"
                >
                  See all Sunday services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <RevealFrame className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-forest-soft">
                <Image
                  src="/images/worship-vocalists.jpg"
                  alt="LEBC worship song leaders singing on stage beside the illuminated cross during Sunday worship."
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-top"
                />
              </RevealFrame>
            </div>
          </div>

          <ShareInviteToolkit variant="dark" />
        </div>
      </section>

      {/* 6. Closing Invitation Strip (Warm Stone) */}
      <section className="bg-stone py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex items-start gap-4 max-w-xl">
            {isChristmas && (
              <ChristmasTree size="md" className="hidden sm:block mt-1" />
            )}
            <div className="space-y-2">
              <SnowHeading
                as="h2"
                variant="light"
                className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.18] tracking-[-0.02em] font-medium text-ink"
              >
                We would love to meet you this Sunday
              </SnowHeading>
              <p className="text-[16px] text-ink-muted">
                Let our welcome team know you’re visiting, or send a quiet prayer
                request to {CHURCH.pastor} and our church family.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/visit"
              className={`group inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[15px] font-semibold text-silk active:scale-[0.985] transition-colors duration-150 ${
                isChristmas
                  ? "bg-[#982027] hover:bg-[#7c181e]"
                  : "bg-emerald-deep hover:bg-emerald-hover"
              }`}
            >
              Plan Your Visit
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/visit#prayer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-silk px-6 py-3.5 text-[15px] font-medium text-ink hover:bg-sage transition-colors"
            >
              Send a Prayer Request
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
