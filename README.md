<div align="center">

# ⛪ Lemery Evangelical Bible Church — Official Website

[![Live Demo](https://img.shields.io/badge/Live_Demo-lebc--website.vercel.app-1CB537?style=for-the-badge&logo=vercel&logoColor=white)](https://lebc-website.vercel.app)
[![Next.js 16](https://img.shields.io/badge/Next.js_16-0B2915?style=for-the-badge&logo=nextdotjs&logoColor=1CB537)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-0B2915?style=for-the-badge&logo=typescript&logoColor=1CB537)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-0B2915?style=for-the-badge&logo=tailwindcss&logoColor=1CB537)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase_RLS-0B2915?style=for-the-badge&logo=supabase&logoColor=1CB537)](https://supabase.com)
[![Meta Graph API](https://img.shields.io/badge/Meta_Graph_API_v21-0B2915?style=for-the-badge&logo=meta&logoColor=1CB537)](https://developers.facebook.com/docs/graph-api)
[![GitHub](https://img.shields.io/badge/GitHub-Yoshi--dev--mode-0B2915?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Yoshi-dev-mode)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Evangel_Yoshiya-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/evangel-yoshiya-aranas-88b352414/)

<br />

![LEBC Website Hero Preview](./docs/preview-hero.png)

<p align="center">
  The production digital front door for <b>Lemery Evangelical Bible Church (LEBC)</b> in Lemery, Batangas — combining a calm <b>Warm Editorial Sanctuary</b> design system with <b>Next.js 16 Cache Components</b>, a live <b>Supabase RLS announcements CMS</b>, and automated <b>Meta Graph API v21.0</b> livestream &amp; follower syncing.
</p>

</div>

---

## 🌐 Project Overview & Real-World Impact

Built for a **51-year local evangelical Bible church** (`@lebcfamily`, est. 1975), this platform solves three real operational goals without adding maintenance overhead for church staff:

- **Zero-Friction Visitor Onboarding:** Surfaces Sunday Worship time (**9:30 AM**), exact Filipinismo St., Lemery Google Maps pin, and 1-click **Facebook Messenger** handoff forms for first-time guests and prayer requests.
- **No-Code Content Publishing:** Connected to the live companion [LEBC Admin Portal](https://lebc-admin-portal.vercel.app) via a shared **Supabase PostgreSQL** database so leadership can publish, pin, edit, or expire announcements directly from a PWA — updating the public site within ~60 seconds.
- **Authentic Community Growth:** Automatically syncs recent Sunday worship livestreams and follower counts from Facebook (`#pamilyanglebc`), paired with a bilingual English/Tagalog **Share & Invite** toolkit and a searchable **52-album gallery archive (2023–2026)**.

---

## ✨ Key Engineering & UX Highlights

- ⚡ **Next.js 16 App Router + Cache Components:** Uses `"use cache"`, `cacheLife`, and `cacheTag` for tiered Incremental Static Revalidation (`1m` for announcements, `5m` for Facebook data) with resilient fallbacks so the site stays fast and available even if an external API is temporarily unreachable.
- 🔐 **Supabase PostgreSQL CMS with Strict RLS:** Public reads use only the publishable key against a strict Row-Level Security policy (`is_active = true AND (expires_at IS NULL OR expires_at > now())`), while `INSERT`/`UPDATE`/`DELETE` operations are gated exclusively to authenticated admins via `private.is_approved_admin()`.
- 📡 **Meta Graph API v21.0 Live Sync:** Automatically exchanges a User token for the Page Access Token via `/me/accounts` when needed, fetches live follower counts (`@lebcfamily`), and filters out short clips (`< 3 min`) so only genuine worship broadcasts populate `/watch`.
- 🛡️ **Privacy-by-Design (RA 10173):** Engineered with Philippine Data Privacy Act compliance in mind — only Senior Pastor **Emmanuel C. Aranas** is named publicly, and zero individual volunteer, elder, deacon, or member contact records are exposed on the public site.
- 🎨 **Warm Editorial Sanctuary Design System:** Documented in [`DESIGN.md`](./DESIGN.md) and [`PRODUCT.md`](./PRODUCT.md), pairing `Source Serif 4` display type with `Figtree` body copy, `tabular-nums`, authentic church photography (zero AI or stock assets), and single-elevation `1px` hairlines.
- 🎄 **Reversible Seasonal Theme & Crafted SVG Filters:** A single boolean (`IS_CHRISTMAS_SEASON` in `src/data/church.ts`) toggles the entire Warm Candlelight Christmas theme across all 6 routes — featuring an evergreen ribbon navbar, subtle falling snow, and custom SVG-filtered **frosted snow caps** (`feComposite` + `feMorphology`) resting cleanly on light-surface serif headings.
- 🖱️ **Zero-Lag Interactive Cursor & Motion:** Custom emerald pointer (`EmeraldCursor.tsx`) built with `useSyncExternalStore` (desktop fine pointers only, zero per-pixel React re-renders, automatic hiding over text inputs & embeds), exponential ease-out photo curtains, portaled `z-[100]` keyboard lightbox, and full `prefers-reduced-motion` support.
- 🔎 **52-Album Filterable Archive (2023–2026):** Client-side year tabs (`2026`–`2023`), instant search without browser `×` icon collisions, and progressive **`See more`** pagination (`8` initial → `+10` per click, plus `Show all` / `Show less`).
- 📈 **Production SEO & Quality Gate:** Vercel-aware `metadataBase`, JSON-LD `Church` structured data, Open Graph preview cards, dynamic `robots.txt` & `sitemap.xml`, **`0` ESLint errors/warnings**, and **`0` TypeScript errors**.

<div align="center">

![LEBC Live Supabase Announcements & Editorial Preview](./docs/preview-announcements.png)

</div>

---

## 🏗️ Architecture Overview

```mermaid
flowchart LR
  Admin["LEBC Admin Portal (PWA)"] -->|"Authenticated CRUD"| DB["Supabase Postgres (RLS)"]
  DB -->|"Public Active Rows · 1m cache"| Web["lebc-website (Next.js 16 on Vercel)"]
  FB["Meta Graph API v21.0 (@lebcfamily)"] -->|"Live Streams & Followers · 5m cache"| Web
  Web -->|"SSR + Edge Cached Routes"| Users["Visitors (Desktop & Mobile)"]
  Users -->|"1-Click Visit & Prayer Handoff"| Msg["Facebook Messenger"]
```

---

## 🗺️ Routes & Caching Strategy

| Route | Purpose | Revalidate | Expire |
| :--- | :--- | :---: | :---: |
| `/` | Hero, essentials bar, live announcements, Sunday guide, pastor welcome, featured events & worship invite | `1m` | `1h` |
| `/visit` | First-time visitor FAQ, Google Maps embed, **Plan Your Visit** & **Prayer Request** Messenger forms | `5m` | `1h` |
| `/about` | 51-year story, Pastor Emmanuel C. Aranas welcome, Tagalog/English Mission & Vision, core beliefs | `5m` | `1h` |
| `/ministries` | All 7 active church ministries with authentic photography and service roles | `5m` | `1h` |
| `/events` | Live announcements, filterable 2026 photo gallery + lightbox, and **52-album archive (2023–2026)** | `1m` | `1h` |
| `/watch` | Auto-synced Sunday worship broadcasts, live follower counter, and Share/Invite toolkit | `5m` | `1h` |
| `/robots.txt` | Search crawler directives pointing to the canonical sitemap | Static | — |
| `/sitemap.xml` | Canonical XML sitemap for search indexing | Static | — |

---

## 🗂️ Project Directory Structure

```text
├── docs/
│   ├── preview-hero.png           # Live 1440×900 production hero screenshot
│   └── preview-announcements.png  # Live Supabase announcements editorial preview
├── public/
│   └── images/                    # 100% authentic LEBC photography & official logo
│       └── events/                # Curated 2026 gathering photos for /events gallery
├── src/
│   ├── app/
│   │   ├── about/page.tsx         # Story, pastor welcome & doctrinal beliefs
│   │   ├── events/page.tsx        # Announcements, gallery & 52-album archive
│   │   ├── ministries/page.tsx    # 7 church ministries with real photography
│   │   ├── visit/page.tsx         # Directions, Google Maps & Messenger forms
│   │   ├── watch/page.tsx         # Facebook Live broadcasts & invite toolkit
│   │   ├── apple-icon.jpg         # iOS / bookmark icon
│   │   ├── favicon.ico            # 64×64 official LEBC circular tab icon
│   │   ├── icon.jpg               # App Router metadata icon
│   │   ├── globals.css            # Design tokens, seasonal theme & motion rules
│   │   ├── layout.tsx             # Root metadata, JSON-LD, fonts & global chrome
│   │   ├── page.tsx               # Home landing page
│   │   ├── robots.ts              # Dynamic robots.txt generator
│   │   ├── sitemap.ts             # Canonical sitemap.xml generator
│   │   └── template.tsx           # Subtle route entrance transition
│   ├── components/
│   │   ├── AnnouncementsSection.tsx   # Editorial single-surface announcement cards
│   │   ├── ChristmasBanner.tsx        # Dismissible seasonal greeting ribbon
│   │   ├── ChristmasDecorations.tsx   # Toggleable trees, snow bank, icicles & SVG filters
│   │   ├── EmeraldCursor.tsx          # Zero-lag fine-pointer emerald interactive cursor
│   │   ├── EventPhotoGallery.tsx      # Album filter tabs & portaled z-[100] lightbox
│   │   ├── FacebookAlbumArchive.tsx   # Searchable 52-album archive with See more
│   │   ├── RevealFrame.tsx            # Progressive-enhancement photo curtain reveal
│   │   ├── SeasonalSnowfall.tsx       # GPU-only subtle snowfall on dark pine bands
│   │   ├── ShareInviteToolkit.tsx     # English/Tagalog copy-and-share invite controls
│   │   ├── SiteFooter.tsx             # Forest sanctuary footer & church navigation
│   │   ├── SiteHeader.tsx             # Sticky responsive navbar & mobile drawer
│   │   └── VisitAndPrayerForms.tsx    # Validated Messenger-handoff forms
│   ├── data/
│   │   ├── albums.ts              # 52 verified Facebook album entries (2023–2026)
│   │   └── church.ts              # Church metadata, ministries & IS_CHRISTMAS_SEASON flag
│   └── lib/
│       ├── announcements.ts       # Cached Supabase PostgREST public reader
│       ├── facebook.ts            # Cached Meta Graph API v21.0 sync w/ fallback
│       └── site-url.ts            # Vercel-aware canonical URL resolver
├── .env.example                   # Documented environment variable template
├── DESIGN.md                      # Visual system, color tokens & motion principles
├── PRODUCT.md                     # Product goals, constraints & RA 10173 privacy rules
├── next.config.ts                 # Next.js 16 Cache Components & Turbopack config
└── package.json                   # Scripts & dependencies
```

---

## 🛠️ Tech Stack & Tooling

| Domain | Technologies |
| :--- | :--- |
| **Framework & Runtime** | Next.js `16.5.3` (App Router, Turbopack, Cache Components), React `19.3.1` |
| **Language & Styling** | TypeScript `5`, Tailwind CSS `v4`, `lucide-react`, CSS Custom Properties |
| **Data & Integrations** | Supabase PostgreSQL (PostgREST + RLS), Meta Graph API `v21.0`, Google Maps Embed |
| **Security & Privacy** | Row-Level Security (`anon` read-only), `private.is_approved_admin()`, URL sanitization, RA 10173 PII hygiene |
| **Typography & Motion** | `Source Serif 4`, `Figtree` (`next/font/google`), SVG filters, GPU-composited transitions, `prefers-reduced-motion` |
| **Deployment & SEO** | Vercel (GitHub auto-deploy), JSON-LD `Church` schema, Open Graph, `robots.txt`, `sitemap.xml` |
| **Code Quality** | ESLint `10` (`eslint-config-next`), strict TypeScript (`tsc --noEmit`) |

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/Yoshi-dev-mode/lebc-website.git
cd lebc-website
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in the values you need:

| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for Open Graph, `robots.txt`, and `sitemap.xml` (auto-falls back to Vercel env URLs) |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL for live church announcements |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Optional | Public publishable key (`anon` read-only via RLS) |
| `FACEBOOK_PAGE_ID` | Optional | Facebook Page username or numeric ID (e.g. `lebcfamily`) |
| `FACEBOOK_PAGE_ACCESS_TOKEN` | Optional | Long-lived/never-expiring Page Access Token (`pages_show_list`, `pages_read_engagement`) for live broadcasts & follower sync |

> [!TIP]
> The site still builds and runs cleanly with zero environment variables configured — announcements hide gracefully and Facebook data falls back to curated worship entries.

### 3. Run Locally & Verify
```bash
npm run dev          # Start local dev server at http://localhost:3000
npm run lint         # Run ESLint
npx tsc --noEmit     # Verify TypeScript types
npm run build        # Build production bundle
```

### Seasonal Theme Toggle
Switch between the **Warm Candlelight Christmas** edition and the year-round **Warm Editorial Sanctuary** palette in one line inside [`src/data/church.ts`](./src/data/church.ts):

```ts
export const IS_CHRISTMAS_SEASON = true; // Set false after the holiday season
```

---

## 👨‍💻 Author

**Evangel Yoshiya G. Aranas** — Computer Engineering Student & Full-Stack Developer focused on building clean, secure, real-world web systems.

- 🐙 **GitHub:** [github.com/Yoshi-dev-mode](https://github.com/Yoshi-dev-mode)
- 💼 **LinkedIn:** [Evangel Yoshiya G. Aranas](https://www.linkedin.com/in/evangel-yoshiya-aranas-88b352414/)
- 🌐 **Live Site:** [lebc-website.vercel.app](https://lebc-website.vercel.app)
- 🛠️ **Companion CMS:** [lebc-admin-portal.vercel.app](https://lebc-admin-portal.vercel.app)
