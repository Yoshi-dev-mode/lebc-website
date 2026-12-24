import { cacheLife, cacheTag } from "next/cache";

export interface ChurchAnnouncement {
  id: string;
  title: string;
  message: string;
  category: string;
  eventDateLabel: string;
  ctaLabel: string;
  ctaUrl: string;
  isPinned: boolean;
  createdAt: string;
}

interface RawAnnouncementRow {
  id: string;
  title: string;
  message: string;
  category?: string | null;
  event_date_label?: string | null;
  cta_label?: string | null;
  cta_url?: string | null;
  is_pinned?: boolean | null;
  created_at: string;
}

function sanitizeCtaUrl(raw?: string | null): string {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) return trimmed;
  return "";
}

/**
 * Fetches published, unexpired church announcements from the shared
 * lebc-admin-portal Supabase database. RLS enforces public visibility
 * (is_active = true AND (expires_at IS NULL OR expires_at > now())).
 * Cached for 60 seconds so Admin Portal updates go live within ~1 minute.
 */
export async function getPublicAnnouncements(): Promise<ChurchAnnouncement[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag("announcements");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!supabaseUrl || !publishableKey) {
    return [];
  }

  const endpoint =
    `${supabaseUrl.replace(/\/$/, "")}/rest/v1/announcements` +
    `?select=id,title,message,category,event_date_label,cta_label,cta_url,is_pinned,created_at` +
    `&is_active=eq.true&order=is_pinned.desc,created_at.desc&limit=6`;

  try {
    const res = await fetch(endpoint, {
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
        Accept: "application/json",
      },
    });
    if (!res.ok) return [];

    const rows = (await res.json()) as RawAnnouncementRow[];
    if (!Array.isArray(rows)) return [];

    return rows
      .filter((row): row is RawAnnouncementRow => Boolean(row?.id && row?.title && row?.message))
      .map((row) => ({
        id: row.id,
        title: row.title.trim(),
        message: row.message.trim(),
        category: (row.category ?? "General").trim() || "General",
        eventDateLabel: (row.event_date_label ?? "").trim(),
        ctaLabel: (row.cta_label ?? "").trim(),
        ctaUrl: sanitizeCtaUrl(row.cta_url),
        isPinned: Boolean(row.is_pinned),
        createdAt: row.created_at,
      }));
  } catch {
    return [];
  }
}
