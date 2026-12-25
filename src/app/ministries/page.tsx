import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { CHURCH, MINISTRIES } from "@/data/church";
import { getSiteTheme } from "@/lib/theme";
import { RevealFrame } from "@/components/RevealFrame";
import { SeasonalSnowfall } from "@/components/SeasonalSnowfall";
import { ChristmasTree, PineTreeSkyline, SnowHeading } from "@/components/ChristmasDecorations";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Explore Music & Praise & Worship, Christian Education & Kids, Youth & Young Pro, Ushering & Hospitality, Kitchen & Family Fellowships, Technical & Multimedia, and Missions at LEBC.",
};

export default async function MinistriesPage() {
  const theme = await getSiteTheme();
  const isChristmas = theme === "christmas";
  const isAnniversary = theme === "anniversary";

  return (
    <>
      {/* Header */}
      <section className="bg-silk pt-16 sm:pt-24 pb-16 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 max-w-4xl">
          <div className="flex items-start gap-4">
            {isChristmas && <ChristmasTree size="md" className="hidden sm:block mt-1" />}
            <SnowHeading
              as="h1"
              variant="light"
              className="font-serif text-[clamp(2.35rem,4.5vw,3.7rem)] leading-[1.08] tracking-[-0.025em] font-medium text-ink"
            >
              Every gift serving one family in Christ
            </SnowHeading>
          </div>
          <p className="mt-5 text-[17px] leading-[1.7] text-ink-muted max-w-[62ch]">
            From the musicians on stage and Sunday School teachers welcoming
            children, to the kitchen team preparing fellowship meals and our
            media volunteers livestreaming every Sunday—{CHURCH.shortName} moves
            forward together through ordinary people serving joyfully.
          </p>
        </div>
      </section>

      {/* Alternating Editorial Ministry Rows */}
      <section className="bg-silk">
        {MINISTRIES.map((ministry, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={ministry.id}
              id={ministry.id}
              className={`scroll-mt-20 py-16 sm:py-24 border-b border-line ${
                isEven ? "bg-silk" : "bg-stone"
              }`}
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <RevealFrame className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-sage">
                    <Image
                      src={ministry.image}
                      alt={ministry.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className={`object-cover ${
                        ministry.imagePosition ?? "object-center"
                      }`}
                    />
                  </RevealFrame>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <SnowHeading
                    as="h2"
                    variant="light"
                    className="font-serif text-[clamp(1.85rem,3vw,2.45rem)] leading-[1.15] tracking-[-0.02em] font-medium text-ink"
                  >
                    {ministry.name}
                  </SnowHeading>
                  <p className="text-[16px] leading-[1.7] text-ink-muted max-w-[58ch]">
                    {ministry.description}
                  </p>

                  <div className="pt-2">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-emerald-deep mb-3">
                      How the team serves
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {ministry.roles.map((role) => (
                        <li
                          key={role}
                          className="rounded-md border border-line bg-silk px-3 py-1.5 text-[13px] font-medium text-ink"
                        >
                          {role}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Volunteer Appreciation & Serve With Us */}
      <section className="dark-surface relative overflow-hidden bg-forest text-silk py-20 sm:py-28">
        {isChristmas && (
          <>
            <SeasonalSnowfall />
            <PineTreeSkyline />
          </>
        )}
        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
          <blockquote className="font-serif italic text-[clamp(1.45rem,2.6vw,2.05rem)] leading-[1.45] text-silk">
            “{CHURCH.verse1Cor1558.text}”
          </blockquote>
          <p
            className={`text-[14px] font-semibold ${
              isChristmas || isAnniversary ? "text-[#f1d58a]" : "text-[#9deea9]"
            }`}
          >
            {CHURCH.verse1Cor1558.ref}
          </p>
          <p className="text-[16px] leading-[1.65] text-[#cbe0d1] max-w-xl mx-auto pt-2">
            Whether you play an instrument, love teaching kids, enjoy cooking
            for a crowd, or want to run cameras and sound, we would be grateful
            to help you find a place to serve.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
            <a
              href={CHURCH.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[15px] font-semibold transition-colors ${
                isChristmas
                  ? "bg-[#982027] text-[#fcfaf5] hover:bg-[#7c181e]"
                  : "bg-emerald text-forest hover:bg-[#3ad155]"
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              Message Us to Serve
            </a>
            <Link
              href="/visit"
              className="inline-flex items-center gap-2 rounded-md border border-[rgba(203,224,209,0.35)] px-6 py-3.5 text-[15px] font-medium text-silk hover:bg-forest-soft transition-colors"
            >
              Plan Your Visit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
