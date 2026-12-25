import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Clock, MapPin, HeartHandshake } from "lucide-react";
import { CHURCH, WEEKLY_GATHERINGS } from "@/data/church";
import { getSiteTheme } from "@/lib/theme";
import {
  PlanYourVisitForm,
  PrayerRequestForm,
} from "@/components/VisitAndPrayerForms";
import { RevealFrame } from "@/components/RevealFrame";
import { ChristmasDivider, ChristmasTree, SnowHeading } from "@/components/ChristmasDecorations";

export const metadata: Metadata = {
  title: "I'm New — Plan Your Visit",
  description:
    "Plan your first Sunday at Lemery Evangelical Bible Church (9:30 AM, Filipinismo St., Corner Mariño, Lemery, Batangas). What to expect, directions, and prayer requests.",
};

export default async function VisitPage() {
  const theme = await getSiteTheme();
  const isChristmas = theme === "christmas";

  return (
    <>
      {/* Intro Split */}
      <section className="bg-silk pt-16 sm:pt-24 pb-16 sm:pb-20 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              {isChristmas && <ChristmasTree size="md" />}
              <SnowHeading
                as="h1"
                variant="light"
                className="font-serif text-[clamp(2.35rem,4.5vw,3.6rem)] leading-[1.08] tracking-[-0.025em] font-medium text-ink"
              >
                You are welcome here this Sunday
              </SnowHeading>
            </div>
            <p className="text-[17px] leading-[1.65] text-ink-muted max-w-[58ch]">
              {CHURCH.tagalogWelcome} Whether you are new to Lemery or looking
              for a church family to call home, we want your very first visit to
              feel warm, relaxed, and straightforward.
            </p>

            <div className="pt-2 space-y-3 text-[15px] text-ink">
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-emerald-deep shrink-0" />
                <span className="font-semibold tabular-nums">
                  Sunday Worship Service · {CHURCH.sundayTime}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-deep shrink-0 mt-0.5" />
                <span>{CHURCH.address}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/welcome-fellowship.jpg"
                alt="A smiling young church member inside the bright LEBC sanctuary during a warm fellowship gathering."
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Gatherings & Plan Your Visit Form */}
      <section className="bg-stone py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <SnowHeading
                as="h2"
                variant="light"
                className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.16] tracking-[-0.02em] font-medium text-ink"
              >
                When we gather
              </SnowHeading>
              <p className="text-[15px] leading-relaxed text-ink-muted">
                Our main weekly gathering is Sunday morning at{" "}
                <span className="font-medium text-ink tabular-nums">
                  {CHURCH.sundayTime}
                </span>
                . Follow{" "}
                <a
                  href={CHURCH.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-deep hover:underline"
                >
                  {CHURCH.handle}
                </a>{" "}
                for exact midweek prayer meeting and youth fellowship notices.
              </p>
            </div>

            <div className="divide-y divide-line border-t border-b border-line">
              {WEEKLY_GATHERINGS.map((item) => (
                <div key={item.name} className="py-5 space-y-1">
                  <h3 className="font-serif text-lg font-medium text-ink">
                    {item.name}
                  </h3>
                  <p className="text-[13px] font-semibold text-emerald-deep tabular-nums">
                    {item.when}
                  </p>
                  <p className="text-[14px] leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-[14px] text-ink-muted">
              <p className="font-semibold text-ink">
                Neighbors joining us from across Batangas:
              </p>
              <p>{CHURCH.serviceTowns.join(" · ")}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PlanYourVisitForm />
          </div>
        </div>
      </section>

      {/* What to Expect Quick Answers */}
      <section className="bg-silk py-20 sm:py-24 border-t border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          {isChristmas && <ChristmasDivider className="mb-2" />}
          <SnowHeading
            as="h2"
            variant="light"
            className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.16] tracking-[-0.02em] font-medium text-ink"
          >
            Common questions from first-time guests
          </SnowHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-8 border-t border-line pt-8">
            <div className="space-y-2">
              <h3 className="font-serif text-xl font-medium text-ink">
                What should I wear?
              </h3>
              <p className="text-[15px] leading-[1.65] text-ink-muted">
                Wear whatever makes you feel comfortable and respectful—polo
                shirts, casual dresses, jeans, or Sunday best are all part of
                our congregation every week.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl font-medium text-ink">
                How long is Sunday Worship?
              </h3>
              <p className="text-[15px] leading-[1.65] text-ink-muted">
                We begin worship at{" "}
                <span className="font-medium text-ink tabular-nums">
                  {CHURCH.sundayTime}
                </span>
                . Plan for about two hours of unhurried congregational singing,
                Scripture reading, prayer, and a thoughtful message from God’s
                Word—followed by warm conversation after service.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl font-medium text-ink">
                Are children and families welcome?
              </h3>
              <p className="text-[15px] leading-[1.65] text-ink-muted">
                Yes—children, teenagers, parents, and grandparents are at the
                heart of {CHURCH.shortName}. Our Christian Education team leads
                Sunday School classes and kids’ outreach designed to help young
                hearts know Jesus personally.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl font-medium text-ink">
                Will I be asked to stand up or speak?
              </h3>
              <p className="text-[15px] leading-[1.65] text-ink-muted">
                Never put on the spot. Our ushers will welcome you warmly at the
                door, and you are free to participate at your own comfort level.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Find Us & Map */}
      <section className="bg-silk py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <SnowHeading
              as="h2"
              variant="light"
              className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.16] tracking-[-0.02em] font-medium text-ink"
            >
              Find us in Lemery
            </SnowHeading>
            <p className="text-[16px] leading-[1.65] text-ink-muted">
              {CHURCH.address}
            </p>
            <p className="text-[14px] text-ink-muted">
              Google Maps Plus Code:{" "}
              <span className="font-medium text-ink tabular-nums">
                {CHURCH.plusCode}
              </span>
            </p>
            <a
              href={CHURCH.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-[14px] font-semibold text-silk transition-colors ${
                isChristmas
                  ? "bg-[#982027] hover:bg-[#7c181e]"
                  : "bg-emerald-deep hover:bg-emerald-hover"
              }`}
            >
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <RevealFrame className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-stone mt-4">
              <Image
                src="/images/church-exterior.jpg"
                alt="Exterior view of Lemery Evangelical Bible Church with the congregation gathered in the front courtyard."
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover object-center"
              />
            </RevealFrame>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-line bg-stone aspect-[4/3] lg:aspect-[16/11] w-full">
              <iframe
                title="Map showing Lemery Evangelical Bible Church at Filipinismo St., Corner Mariño, Lemery, Batangas"
                src={CHURCH.googleMapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Prayer Request Anchor Section */}
      <section
        id="prayer"
        className="scroll-mt-24 bg-sage py-20 sm:py-24 border-t border-line"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <HeartHandshake className="h-7 w-7 text-emerald-deep" />
            <SnowHeading
              as="h2"
              variant="light"
              className="font-serif text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.16] tracking-[-0.02em] font-medium text-ink"
            >
              How can we pray for you?
            </SnowHeading>
            <p className="text-[16px] leading-[1.65] text-ink-muted">
              Our church gathers faithfully in prayer—for healing, peace in the
              home, wisdom for students and workers, and salvation for loved
              ones. Send a request privately, with or without your name.
            </p>
          </div>
          <div className="lg:col-span-7">
            <PrayerRequestForm />
          </div>
        </div>
      </section>
    </>
  );
}
