import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  CHURCH,
  CORE_BELIEFS,
  LOGO_QUADRANTS,
} from "@/data/church";
import { getSiteTheme } from "@/lib/theme";
import { RevealFrame } from "@/components/RevealFrame";
import { SeasonalSnowfall } from "@/components/SeasonalSnowfall";
import { ChristmasDivider, ChristmasTree, PineTreeSkyline, SnowHeading } from "@/components/ChristmasDecorations";

export const metadata: Metadata = {
  title: "About & Beliefs",
  description:
    "Discover the 51-year story of Lemery Evangelical Bible Church, our official Tagalog and English Mission & Vision, what our cross-and-circle logo means, and Pastor Emmanuel C. Aranas.",
};

export default async function AboutPage() {
  const theme = await getSiteTheme();
  const isChristmas = theme === "christmas";
  const isAnniversary = theme === "anniversary";

  return (
    <>
      {/* Opening Story */}
      <section className="bg-silk pt-16 sm:pt-24 pb-20 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-start gap-4">
              {isChristmas && <ChristmasTree size="md" className="hidden sm:block mt-1" />}
              <SnowHeading
                as="h1"
                variant="light"
                className="font-serif text-[clamp(2.35rem,4.5vw,3.7rem)] leading-[1.08] tracking-[-0.025em] font-medium text-ink"
              >
                51 years of God’s faithfulness in Lemery
              </SnowHeading>
            </div>
            <p className="text-[17px] leading-[1.7] text-ink-muted">
              From our founding in {CHURCH.foundedYear} through our golden{" "}
              <em>“{CHURCH.anniversary50Theme}”</em> milestone and into our 51st
              year proclaiming Christ as Lord, {CHURCH.name} has remained a
              Bible-believing, family-centered church serving Lemery and
              neighboring towns across Batangas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 relative aspect-[3/2] overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/church-exterior.jpg"
                alt="Large LEBC congregation gathered in matching shirts in front of the church building."
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <div className="lg:col-span-5 relative aspect-[3/2] lg:aspect-auto overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/baptism-group.jpg"
                alt="LEBC church members, youth, and Pastor Emmanuel C. Aranas standing together at the 2026 beach baptism."
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bilingual Mission & Vision (Committed Forest Surface) */}
      <section className="dark-surface relative overflow-hidden bg-forest text-silk py-20 sm:py-28">
        {isChristmas && (
          <>
            <SeasonalSnowfall />
            <PineTreeSkyline />
          </>
        )}
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <SnowHeading
              as="h2"
              variant="dark"
              className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.02em] font-medium text-silk"
            >
              Our Mission &amp; Vision
            </SnowHeading>
            <p className="text-[16px] text-[#cbe0d1]">
              Shared in our church’s mother tongue alongside a faithful English
              translation so every member and newcomer can embrace our calling.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 border-t border-[rgba(203,224,209,0.22)] pt-10">
            <div className="space-y-4">
              <h3
                className={`text-[14px] font-semibold tracking-[0.04em] uppercase ${
                  isChristmas || isAnniversary ? "text-[#f1d58a]" : "text-[#9deea9]"
                }`}
              >
                Sa Wikang Tagalog (Original)
              </h3>
              <p className="font-serif italic text-[19px] sm:text-[21px] leading-[1.65] text-silk">
                “{CHURCH.missionTagalog}”
              </p>
            </div>

            <div className="space-y-4">
              <h3
                className={`text-[14px] font-semibold tracking-[0.04em] uppercase ${
                  isChristmas || isAnniversary ? "text-[#f1d58a]" : "text-[#9deea9]"
                }`}
              >
                In English
              </h3>
              <p className="font-serif text-[19px] sm:text-[21px] leading-[1.65] text-[#e5f2e9]">
                “{CHURCH.missionEnglish}”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Our Logo Means */}
      <section className="bg-stone py-20 sm:py-28 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start gap-6">
            <RevealFrame className="h-56 w-56 sm:h-64 sm:w-64 rounded-2xl bg-[#f7f7f7] border border-line overflow-hidden flex items-center justify-center">
              <Image
                src="/images/lebc-logo.jpg"
                alt="Official Lemery Evangelical Bible Church green circle and white cross emblem featuring the dove, open Bible, serving hands, and family."
                width={256}
                height={256}
                className="h-full w-full object-contain"
              />
            </RevealFrame>
            <p className="text-[14px] leading-relaxed text-ink-muted max-w-xs text-center lg:text-left">
              At the center of every quadrant stands the{" "}
              <span className="font-medium text-ink">cross of Jesus Christ</span>
              —holding our worship, Word, service, and fellowship together.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <SnowHeading
              as="h2"
              variant="light"
              className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
            >
              What our church emblem means
            </SnowHeading>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-line pt-8">
              {LOGO_QUADRANTS.map((q) => (
                <div key={q.title} className="space-y-1.5">
                  <h3 className="font-serif text-xl font-medium text-ink">
                    {q.title}
                  </h3>
                  <p className="text-[13px] font-semibold text-emerald-deep">
                    {q.meaning}
                  </p>
                  <p className="text-[15px] leading-[1.6] text-ink-muted">
                    {q.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Beliefs */}
      <section className="bg-silk py-20 sm:py-28 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          {isChristmas && <ChristmasDivider />}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <SnowHeading
              as="h2"
              variant="light"
              className="font-serif text-[clamp(2rem,3.2vw,2.6rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
            >
              What we believe
            </SnowHeading>
            <p className="text-[16px] leading-[1.65] text-ink-muted">
              {CHURCH.graceStatement} Everything we teach and practice flows
              from the plain Gospel of Jesus Christ.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-line border-t border-b border-line">
            {CORE_BELIEFS.map((belief) => (
              <div
                key={belief.title}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-5 space-y-0.5">
                  <h3 className="font-serif text-xl font-medium text-ink">
                    {belief.title}
                  </h3>
                  <p className="text-[13px] font-medium text-emerald-deep">
                    {belief.reference}
                  </p>
                </div>
                <p className="sm:col-span-7 text-[15px] leading-[1.65] text-ink-muted">
                  {belief.summary}
                </p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Pastoral Leadership */}
      <section className="bg-stone py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <RevealFrame className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sage">
              <Image
                src="/images/pastor-emmanuel-preaching.jpg"
                alt="Pastor Emmanuel C. Aranas preaching with a microphone inside the LEBC sanctuary."
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </RevealFrame>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <SnowHeading
              as="h2"
              variant="light"
              className="font-serif text-[clamp(2rem,3.2vw,2.6rem)] leading-[1.14] tracking-[-0.02em] font-medium text-ink"
            >
              Shepherding our church family
            </SnowHeading>
            <div>
              <p className="font-serif text-2xl font-medium text-emerald-deep">
                {CHURCH.pastor}
              </p>
              <p className="text-[14px] font-medium text-ink-muted">
                {CHURCH.pastorRole}
              </p>
            </div>
            <p className="text-[16px] leading-[1.7] text-ink-muted max-w-[60ch]">
              Serving faithfully alongside our Board of Elders, Deacons,
              Christian Education leaders, worship musicians, and dedicated
              volunteers, {CHURCH.pastor} leads {CHURCH.shortName} with steady
              Bible teaching, pastoral care, and a heart for reaching families
              across Lemery and Batangas.
            </p>
            <p className="text-[14px] text-ink-muted">
              To respect the privacy of our congregation and volunteers, we
              highlight ministry teams and roles rather than publishing
              individual member rosters online.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/ministries"
                className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold text-silk transition-colors ${
                  isChristmas
                    ? "bg-[#982027] hover:bg-[#7c181e]"
                    : "bg-emerald-deep hover:bg-emerald-hover"
                }`}
              >
                Meet Our Ministries
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/visit"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-emerald-deep transition-colors"
              >
                Plan Your Visit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
