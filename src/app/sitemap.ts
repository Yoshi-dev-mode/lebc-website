import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

const LAST_MODIFIED = "2026-12-24";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  return [
    { url: `${baseUrl}/`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/visit`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ministries`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/events`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/watch`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
  ];
}
