import { CHURCH } from "@/data/church";
import type { ChurchAnnouncement } from "@/lib/announcements";

export interface CalendarEventSpec {
  id: string;
  title: string;
  description: string;
  location: string;
  url: string;
  allDay: boolean;
  year: number;
  month: number; // 1–12
  day: number; // 1–31
  startHour?: number; // 0–23 (PHT)
  startMinute?: number; // 0–59 (PHT)
  durationMinutes?: number; // defaults to 120 when !allDay
  displayDateLabel: string;
  filename: string;
}

const PHT_OFFSET_HOURS = 8;
const PHT_OFFSET_MS = PHT_OFFSET_HOURS * 60 * 60 * 1000;
const SITE_VISIT_URL = "https://lebc-website.vercel.app/visit";
const DEFAULT_LOCATION = `${CHURCH.name}, ${CHURCH.address}`;

const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const MONTH_MAP: Record<string, number> = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function slugifyFilename(value: string): string {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${slug || "lebc-event"}.ics`;
}

function isValidCalendarDate(year: number, month: number, day: number): boolean {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const d = new Date(Date.UTC(year, month - 1, day));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}

function format12Hour(hour: number, minute: number): string {
  const suffix = hour >= 12 ? "PM" : "AM";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${pad2(minute)} ${suffix}`;
}

function formatDisplayDate(
  year: number,
  month: number,
  day: number,
  allDay: boolean,
  startHour?: number,
  startMinute?: number
): string {
  const d = new Date(Date.UTC(year, month - 1, day));
  const dayName = SHORT_DAYS[d.getUTCDay()];
  const monthName = SHORT_MONTHS[month - 1];
  if (allDay || startHour === undefined || startMinute === undefined) {
    return `${dayName}, ${monthName} ${day} · All day`;
  }
  return `${dayName}, ${monthName} ${day} · ${format12Hour(startHour, startMinute)} PHT`;
}

function formatYmd(date: Date): string {
  return `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}`;
}

function formatYmdHms(date: Date): string {
  return `${formatYmd(date)}T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function parseExplicitDate(
  text: string
): { year: number; month: number; day: number } | null {
  // Month DD, YYYY (e.g., Dec 27, 2026 or December 27, 2026 or Dec. 27, 2026)
  const monthNameMatch = text.match(
    /\b(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?\s+(\d{1,2}),?\s+(\d{4})\b/i
  );
  if (monthNameMatch) {
    const month = MONTH_MAP[monthNameMatch[1].toLowerCase()];
    const day = Number(monthNameMatch[2]);
    const year = Number(monthNameMatch[3]);
    if (month && isValidCalendarDate(year, month, day)) {
      return { year, month, day };
    }
  }

  // YYYY-MM-DD
  const isoMatch = text.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (isValidCalendarDate(year, month, day)) {
      return { year, month, day };
    }
  }

  // MM/DD/YYYY
  const slashMatch = text.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/);
  if (slashMatch) {
    const month = Number(slashMatch[1]);
    const day = Number(slashMatch[2]);
    const year = Number(slashMatch[3]);
    if (isValidCalendarDate(year, month, day)) {
      return { year, month, day };
    }
  }

  return null;
}

function parseExplicitTime(
  text: string
): { startHour: number; startMinute: number } | null {
  const match = text.match(/\b(1[0-2]|0?[1-9])(?::([0-5]\d))?\s*(AM|PM)\b/i);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = match[2] ? Number(match[2]) : 0;
  const meridiem = match[3].toUpperCase();
  if (meridiem === "AM") {
    hour = hour === 12 ? 0 : hour;
  } else {
    hour = hour === 12 ? 12 : hour + 12;
  }
  return { startHour: hour, startMinute: minute };
}

export function getNextSundayEvent(
  now = new Date(),
  overrides?: {
    id?: string;
    title?: string;
    description?: string;
    filename?: string;
  }
): CalendarEventSpec {
  const manila = new Date(now.getTime() + PHT_OFFSET_MS);
  const dow = manila.getUTCDay();
  const manilaMinutes = manila.getUTCHours() * 60 + manila.getUTCMinutes();
  const daysToAdd = dow === 0 ? (manilaMinutes < 11 * 60 ? 0 : 7) : 7 - dow;

  const target = new Date(
    Date.UTC(
      manila.getUTCFullYear(),
      manila.getUTCMonth(),
      manila.getUTCDate() + daysToAdd
    )
  );
  const year = target.getUTCFullYear();
  const month = target.getUTCMonth() + 1;
  const day = target.getUTCDate();
  const startHour = 9;
  const startMinute = 30;
  const durationMinutes = 120;

  const defaultDescription = [
    `Join us for Sunday Worship Service at ${CHURCH.name} (${CHURCH.sundayTime} PHT).`,
    "",
    `Address: ${CHURCH.address}`,
    `Directions: ${CHURCH.googleMapsUrl}`,
    `Watch Live: ${CHURCH.facebookLiveUrl}`,
  ].join("\n");

  return {
    id: overrides?.id ?? "lebc-sunday-worship",
    title: overrides?.title ?? `Sunday Worship Service — ${CHURCH.name}`,
    description: overrides?.description ?? defaultDescription,
    location: DEFAULT_LOCATION,
    url: SITE_VISIT_URL,
    allDay: false,
    year,
    month,
    day,
    startHour,
    startMinute,
    durationMinutes,
    displayDateLabel: formatDisplayDate(year, month, day, false, startHour, startMinute),
    filename: overrides?.filename ?? "lebc-sunday-worship.ics",
  };
}

export type AnnouncementCalendarInput = Pick<
  ChurchAnnouncement,
  "id" | "title" | "message" | "category" | "eventDateLabel"
>;

export function isSundayServiceAnnouncement(
  announcement: Pick<ChurchAnnouncement, "category" | "eventDateLabel">
): boolean {
  return (
    announcement.category.toLowerCase().includes("sunday") ||
    /every\s+sunday/i.test(announcement.eventDateLabel)
  );
}

export function parseAnnouncementCalendarEvent(
  announcement: AnnouncementCalendarInput,
  now = new Date()
): CalendarEventSpec | null {
  const details = [
    announcement.message.trim(),
    "",
    `Location: ${CHURCH.address}`,
    `Directions: ${CHURCH.googleMapsUrl}`,
    `Updates: ${CHURCH.facebookUrl}`,
  ].join("\n");

  if (isSundayServiceAnnouncement(announcement)) {
    return getNextSundayEvent(now, {
      id: `lebc-${announcement.id}`,
      title: `${announcement.title} — ${CHURCH.shortName}`,
      description: details,
      filename: slugifyFilename(`${announcement.title}-lebc`),
    });
  }

  let parsedDate = parseExplicitDate(announcement.eventDateLabel);
  if (
    !parsedDate &&
    (announcement.category.toLowerCase() === "event" ||
      /\d/.test(announcement.eventDateLabel))
  ) {
    parsedDate = parseExplicitDate(announcement.message);
  }

  if (!parsedDate) return null;

  const parsedTime = parseExplicitTime(
    `${announcement.eventDateLabel} ${announcement.message}`
  );
  const { year, month, day } = parsedDate;

  if (parsedTime) {
    return {
      id: `lebc-${announcement.id}`,
      title: `${announcement.title} — ${CHURCH.shortName}`,
      description: details,
      location: DEFAULT_LOCATION,
      url: SITE_VISIT_URL,
      allDay: false,
      year,
      month,
      day,
      startHour: parsedTime.startHour,
      startMinute: parsedTime.startMinute,
      durationMinutes: 120,
      displayDateLabel: formatDisplayDate(
        year,
        month,
        day,
        false,
        parsedTime.startHour,
        parsedTime.startMinute
      ),
      filename: slugifyFilename(`${announcement.title}-lebc`),
    };
  }

  return {
    id: `lebc-${announcement.id}`,
    title: `${announcement.title} — ${CHURCH.shortName}`,
    description: details,
    location: DEFAULT_LOCATION,
    url: SITE_VISIT_URL,
    allDay: true,
    year,
    month,
    day,
    displayDateLabel: formatDisplayDate(year, month, day, true),
    filename: slugifyFilename(`${announcement.title}-lebc`),
  };
}

/**
 * Deterministic check safe to call during Server Component rendering
 * (uses a fixed reference date instead of wall-clock new Date()).
 */
export function canAddAnnouncementToCalendar(
  announcement: AnnouncementCalendarInput
): boolean {
  return Boolean(
    parseAnnouncementCalendarEvent(announcement, new Date(Date.UTC(2026, 0, 1)))
  );
}

export function buildGoogleCalendarUrl(event: CalendarEventSpec): string {
  let dates: string;
  if (event.allDay || event.startHour === undefined || event.startMinute === undefined) {
    const start = new Date(Date.UTC(event.year, event.month - 1, event.day));
    const end = new Date(Date.UTC(event.year, event.month - 1, event.day + 1));
    dates = `${formatYmd(start)}/${formatYmd(end)}`;
  } else {
    const duration = event.durationMinutes ?? 120;
    const start = new Date(
      Date.UTC(event.year, event.month - 1, event.day, event.startHour, event.startMinute)
    );
    const end = new Date(
      Date.UTC(
        event.year,
        event.month - 1,
        event.day,
        event.startHour,
        event.startMinute + duration
      )
    );
    dates = `${formatYmdHms(start)}/${formatYmdHms(end)}`;
  }

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates,
    location: event.location,
    details: event.description,
    ctz: "Asia/Manila",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(event: CalendarEventSpec): string {
  const dtStamp = `${formatYmdHms(new Date(Date.UTC(event.year, event.month - 1, event.day, 0, 0, 0)))}Z`;
  const uid = `${event.id}-${event.year}${pad2(event.month)}${pad2(event.day)}@lebcfamily`;

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lemery Evangelical Bible Church//LEBC Website//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
  ];

  if (event.allDay || event.startHour === undefined || event.startMinute === undefined) {
    const start = new Date(Date.UTC(event.year, event.month - 1, event.day));
    const end = new Date(Date.UTC(event.year, event.month - 1, event.day + 1));
    lines.push(`DTSTART;VALUE=DATE:${formatYmd(start)}`);
    lines.push(`DTEND;VALUE=DATE:${formatYmd(end)}`);
  } else {
    const duration = event.durationMinutes ?? 120;
    const startUtc = new Date(
      Date.UTC(
        event.year,
        event.month - 1,
        event.day,
        event.startHour - PHT_OFFSET_HOURS,
        event.startMinute
      )
    );
    const endUtc = new Date(
      Date.UTC(
        event.year,
        event.month - 1,
        event.day,
        event.startHour - PHT_OFFSET_HOURS,
        event.startMinute + duration
      )
    );
    lines.push(`DTSTART:${formatYmdHms(startUtc)}Z`);
    lines.push(`DTEND:${formatYmdHms(endUtc)}Z`);
  }

  lines.push(`SUMMARY:${escapeIcsText(event.title)}`);
  lines.push(`DESCRIPTION:${escapeIcsText(event.description)}`);
  lines.push(`LOCATION:${escapeIcsText(event.location)}`);
  lines.push(`URL:${event.url}`);

  if (!event.allDay) {
    lines.push(
      "BEGIN:VALARM",
      "TRIGGER:-PT1H",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeIcsText(`Reminder: ${event.title}`)}`,
      "END:VALARM"
    );
  }

  lines.push("END:VEVENT", "END:VCALENDAR");
  return `${lines.join("\r\n")}\r\n`;
}

export function downloadIcsFile(event: CalendarEventSpec): void {
  const ics = buildIcsContent(event);
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = event.filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objectUrl);
}
