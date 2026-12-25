import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pin } from "lucide-react";
import type { ChurchAnnouncement } from "@/lib/announcements";
import { getSiteTheme, type SiteTheme } from "@/lib/theme";
import {
  canAddAnnouncementToCalendar,
  isSundayServiceAnnouncement,
} from "@/lib/calendar";
import { SnowHeading } from "@/components/ChristmasDecorations";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AddToCalendarButton } from "@/components/AddToCalendarButton";

interface AnnouncementsSectionProps {
  announcements: ChurchAnnouncement[];
  compact?: boolean;
  theme?: SiteTheme;
}

export async function AnnouncementsSection({
  announcements,
  compact = false,
  theme,
}: AnnouncementsSectionProps) {
  if (!announcements.length) return null;

  const activeTheme = theme ?? (await getSiteTheme());
  const isChristmas = activeTheme === "christmas";
  const isAnniversary = activeTheme === "anniversary";

  const gridClass =
    announcements.length === 1
      ? "grid grid-cols-1 max-w-3xl"
      : announcements.length === 2
        ? "grid grid-cols-1 md:grid-cols-2 gap-6"
        : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <section
      aria-label="Church announcements"
      className={`border-b border-line ${
        compact ? "bg-stone py-14 sm:py-16" : "bg-sage py-16 sm:py-20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <SnowHeading
              as="h2"
              variant="light"
              className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] font-medium text-ink"
            >
              Church Announcements
            </SnowHeading>
            <p className="text-[15px] text-ink-muted">
              Latest schedules, gatherings, and notices from LEBC leadership.
            </p>
          </div>
          {!compact && (
            <Link
              href="/events"
              className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-emerald-deep hover:underline shrink-0"
            >
              Events &amp; gallery
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        <div className={gridClass}>
          {announcements.map((item, idx) => {
            const isExternal =
              item.ctaUrl.startsWith("http://") || item.ctaUrl.startsWith("https://");
            const showCta = Boolean(item.ctaLabel && item.ctaUrl);
            const hasCalendar = canAddAnnouncementToCalendar(item);
            const isSunday = isSundayServiceAnnouncement(item);
            const accentClass =
              isChristmas && item.isPinned
                ? "text-[#982027]"
                : isAnniversary && item.isPinned
                  ? "text-[#8e6412]"
                  : "text-emerald-deep";

            return (
              <ScrollReveal
                key={item.id}
                delay={idx * 0.07}
                className="relative flex focus-within:z-20"
              >
                <article
                  className="flex-1 rounded-xl bg-silk border border-line p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-[#b7cbbd]"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className={`font-semibold ${accentClass}`}>
                          {item.category}
                        </span>
                        {item.eventDateLabel && (
                          <>
                            <span aria-hidden="true" className="text-ink-muted/60">
                              &middot;
                            </span>
                            <span className="font-medium text-ink-muted tabular-nums">
                              {item.eventDateLabel}
                            </span>
                          </>
                        )}
                      </div>

                      {item.isPinned && (
                        <span
                          className={`inline-flex items-center gap-1 text-[12px] font-semibold ${
                            isChristmas
                              ? "text-[#982027]"
                              : isAnniversary
                                ? "text-[#8e6412]"
                                : "text-emerald-deep"
                          }`}
                        >
                          <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                          Pinned
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-[clamp(1.35rem,2vw,1.65rem)] font-medium leading-[1.22] tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>

                    <p className="text-[15px] leading-[1.68] text-ink-muted max-w-[60ch]">
                      {item.message}
                    </p>
                  </div>

                  {(showCta || hasCalendar) && (
                    <div className="pt-5 border-t border-line flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
                      {showCta &&
                        (isExternal ? (
                          <a
                            href={item.ctaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-emerald-deep hover:text-emerald-hover hover:underline"
                          >
                            {item.ctaLabel}
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <Link
                            href={item.ctaUrl}
                            className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-emerald-deep hover:text-emerald-hover hover:underline"
                          >
                            {item.ctaLabel}
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}

                      {hasCalendar && (
                        <AddToCalendarButton
                          mode="announcement"
                          announcement={{
                            id: item.id,
                            title: item.title,
                            message: item.message,
                            category: item.category,
                            eventDateLabel: item.eventDateLabel,
                          }}
                          label={isSunday ? "Remind Me (9:30 AM)" : "Add to Calendar"}
                          variant="subtle"
                          align={showCta ? "right" : "left"}
                        />
                      )}
                    </div>
                  )}
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
