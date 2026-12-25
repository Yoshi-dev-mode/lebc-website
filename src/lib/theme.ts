import { cacheLife, cacheTag } from "next/cache";
import { IS_CHRISTMAS_SEASON } from "@/data/church";

export type SiteTheme = "default" | "christmas" | "anniversary";

const VALID_THEMES = new Set<SiteTheme>(["default", "christmas", "anniversary"]);

function normalizeTheme(raw?: string | null): SiteTheme {
  const value = String(raw ?? "").trim().toLowerCase() as SiteTheme;
  if (VALID_THEMES.has(value)) {
    return value;
  }
  return IS_CHRISTMAS_SEASON ? "christmas" : "default";
}

/**
 * Fetches the active website theme from the shared Supabase `public.site_settings`
 * table (`key = 'site_theme'`). Cached for 60 seconds so Admin Portal switches
 * go live on lebc-website within ~1 minute with zero code redeploys.
 */
export async function getSiteTheme(): Promise<SiteTheme> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag("site-theme");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!supabaseUrl || !publishableKey) {
    return IS_CHRISTMAS_SEASON ? "christmas" : "default";
  }

  const endpoint =
    `${supabaseUrl.replace(/\/$/, "")}/rest/v1/site_settings` +
    `?select=value&key=eq.site_theme&limit=1`;

  try {
    const res = await fetch(endpoint, {
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
        Accept: "application/json",
      },
    });
    if (!res.ok) {
      return IS_CHRISTMAS_SEASON ? "christmas" : "default";
    }

    const rows = (await res.json()) as Array<{ value?: string | null }>;
    const rowValue = Array.isArray(rows) ? rows[0]?.value : null;
    return normalizeTheme(rowValue);
  } catch {
    return IS_CHRISTMAS_SEASON ? "christmas" : "default";
  }
}
