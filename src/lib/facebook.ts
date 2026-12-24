import { cacheLife, cacheTag } from "next/cache";
import { CHURCH, RECENT_LIVESTREAMS, type LivestreamItem } from "@/data/church";

export interface FacebookPageData {
  followerCount: number;
  livestreams: LivestreamItem[];
  isLiveNow: boolean;
  source: "live" | "fallback";
}

interface GraphVideo {
  id: string;
  title?: string;
  description?: string;
  permalink_url?: string;
  created_time?: string;
  length?: number;
  live_status?: string;
}

interface GraphVideosResponse {
  data?: GraphVideo[];
}

interface GraphPageResponse {
  followers_count?: number;
  fan_count?: number;
}

const FALLBACK_DATA: FacebookPageData = {
  followerCount: CHURCH.followerCount,
  livestreams: RECENT_LIVESTREAMS,
  isLiveNow: false,
  source: "fallback",
};

function formatVideoTitle(video: GraphVideo): string {
  const explicit = video.title?.trim();
  if (explicit) return truncateTitle(explicit);

  const firstLine = video.description
    ?.split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.length > 0);

  if (firstLine) return truncateTitle(firstLine);
  return "Sunday Worship Service";
}

function truncateTitle(text: string, maxLength = 88): string {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const clean = lastSpace > 48 ? sliced.slice(0, lastSpace) : sliced;
  return `${clean.trimEnd()}…`;
}

function formatDuration(lengthSeconds?: number, isLive?: boolean): string {
  if (isLive) return "Live";
  if (typeof lengthSeconds !== "number" || !Number.isFinite(lengthSeconds) || lengthSeconds <= 0) {
    return "Video";
  }
  const totalMinutes = Math.round(lengthSeconds / 60);
  if (totalMinutes < 60) {
    return `${Math.max(1, totalMinutes)}m`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

function formatCreatedDate(isoDate?: string): string {
  if (!isoDate) return "Recent Sunday";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "Recent Sunday";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Manila",
  }).format(parsed);
}

function normalizePermalink(permalink?: string): string {
  if (!permalink) return CHURCH.facebookLiveUrl;
  if (permalink.startsWith("http://") || permalink.startsWith("https://")) {
    return permalink;
  }
  if (permalink.startsWith("/")) {
    return `https://www.facebook.com${permalink}`;
  }
  return CHURCH.facebookLiveUrl;
}

function mapVideo(video: GraphVideo): LivestreamItem {
  const isLive = video.live_status === "LIVE";
  return {
    id: video.id,
    title: formatVideoTitle(video),
    subtitle: isLive
      ? "Streaming Live on Facebook"
      : "Sunday Worship Service & Message",
    duration: formatDuration(video.length, isLive),
    recency: isLive ? "Live now" : formatCreatedDate(video.created_time),
    url: normalizePermalink(video.permalink_url),
    isLive,
  };
}

interface GraphAccountsResponse {
  data?: Array<{
    id: string;
    name?: string;
    username?: string;
    access_token?: string;
  }>;
}

const DEFAULT_PAGE_ID = "107561204610451";

async function resolvePageAuth(
  rawToken: string,
  configuredPageId: string
): Promise<{ pageId: string; pageToken: string }> {
  // First check if rawToken is a User token with access to /me/accounts
  try {
    const accountsRes = await fetch(
      `https://graph.facebook.com/v21.0/me/accounts?fields=id,name,username,access_token&access_token=${encodeURIComponent(rawToken)}`,
      { headers: { Accept: "application/json" } }
    );
    if (accountsRes.ok) {
      const payload = (await accountsRes.json()) as GraphAccountsResponse;
      const accounts = Array.isArray(payload.data) ? payload.data : [];
      const match =
        accounts.find(
          (a) =>
            a.id === configuredPageId ||
            a.username?.toLowerCase() === configuredPageId.toLowerCase() ||
            a.id === DEFAULT_PAGE_ID
        ) ?? accounts[0];
      if (match?.access_token && match.id) {
        return { pageId: match.id, pageToken: match.access_token };
      }
    }
  } catch {
    // Fall through and treat rawToken as a direct Page Access Token
  }

  return { pageId: configuredPageId, pageToken: rawToken };
}

/**
 * Fetches recent videos and follower count from LEBC's Facebook Page via
 * Meta Graph API v21.0, cached every 5 minutes via Next.js Cache Components.
 * Automatically resolves a Page Access Token if a User token with page
 * access is provided, and falls back cleanly when unset or unreachable.
 */
export async function getFacebookPageData(): Promise<FacebookPageData> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  cacheTag("facebook-page");

  const rawToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN?.trim();
  const configuredPageId = process.env.FACEBOOK_PAGE_ID?.trim() || "lebcfamily";

  if (!rawToken) {
    return FALLBACK_DATA;
  }

  const { pageId, pageToken } = await resolvePageAuth(rawToken, configuredPageId);
  const encodedPage = encodeURIComponent(pageId);
  const encodedToken = encodeURIComponent(pageToken);

  const profileUrl = `https://graph.facebook.com/v21.0/${encodedPage}?fields=followers_count,fan_count&access_token=${encodedToken}`;
  const videosUrl = `https://graph.facebook.com/v21.0/${encodedPage}/videos?fields=id,title,description,permalink_url,created_time,length,live_status&limit=12&access_token=${encodedToken}`;

  const [profileRes, videosRes] = await Promise.allSettled([
    fetch(profileUrl, { headers: { Accept: "application/json" } }),
    fetch(videosUrl, { headers: { Accept: "application/json" } }),
  ]);

  let followerCount: number = CHURCH.followerCount;
  let livestreams: LivestreamItem[] = RECENT_LIVESTREAMS;
  let isLiveNow = false;
  let hasLiveData = false;

  if (profileRes.status === "fulfilled" && profileRes.value.ok) {
    try {
      const profile = (await profileRes.value.json()) as GraphPageResponse;
      const count = profile.followers_count ?? profile.fan_count;
      if (typeof count === "number" && Number.isFinite(count) && count > 0) {
        followerCount = count;
        hasLiveData = true;
      }
    } catch {
      // Keep fallback follower count
    }
  }

  if (videosRes.status === "fulfilled" && videosRes.value.ok) {
    try {
      const payload = (await videosRes.value.json()) as GraphVideosResponse;
      const rawVideos = Array.isArray(payload.data) ? payload.data : [];
      const worshipVideos = rawVideos.filter((v): v is GraphVideo => {
        if (!v || !v.id) return false;
        if (v.live_status === "LIVE" || v.live_status === "VOD") return true;
        return typeof v.length === "number" && v.length >= 180;
      });
      const mapped = (worshipVideos.length > 0 ? worshipVideos : rawVideos)
        .filter((v): v is GraphVideo => Boolean(v && v.id))
        .slice(0, 6)
        .map(mapVideo);

      if (mapped.length > 0) {
        livestreams = mapped;
        isLiveNow = mapped.some((item) => item.isLive);
        hasLiveData = true;
      }
    } catch {
      // Keep fallback livestream list
    }
  }

  return {
    followerCount,
    livestreams,
    isLiveNow,
    source: hasLiveData ? "live" : "fallback",
  };
}
