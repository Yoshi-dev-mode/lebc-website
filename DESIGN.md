# Design System — Lemery Evangelical Bible Church (LEBC)

## Aesthetic Direction: Warm Editorial Sanctuary

Anchored to the official LEBC circular cross logo (`#1CB537` emerald green on `#FDFDFD` silk white), the site pairs quiet editorial restraint with full-bleed real sanctuary photography and deep forest-green rhythm bands.

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--bg-silk` | `#FDFDFD` | Primary page canvas and header surface |
| `--bg-stone` | `#F5F6F2` | Alternating warm editorial section band |
| `--bg-sage-wash` | `#EAF4EC` | Soft botanical confirmation and prayer band |
| `--brand-emerald` | `#1CB537` | Exact logo emerald (accents, active bar, dark-surface primary CTA) |
| `--brand-emerald-deep` | `#137A26` | Light-surface primary CTA and links (high contrast ≥ 4.5:1) |
| `--brand-emerald-hover` | `#0E611E` | Hover state for deep emerald buttons |
| `--brand-forest` | `#0B2915` | Deep sanctuary band background (Watch/Follow, Mission, Footer) |
| `--brand-forest-soft` | `#143A21` | Elevated surface inside forest bands |
| `--ink-primary` | `#0F2417` | Primary text on light surfaces |
| `--ink-muted` | `#43574A` | Secondary body copy on light surfaces |
| `--ink-on-dark-muted` | `#CBE0D1` | Secondary body copy on forest surfaces |
| `--accent-cedar` | `#9A5B2D` | Subtle altar-wood warmth for validation accents |
| `--border-subtle` | `#DCE5DE` | 1px hairlines and form borders |

## Typography

- **Display / Editorial Headings:** `Source Serif 4` (`normal` and `italic`), balanced headings, tight display tracking (`-0.02em` to `-0.025em`).
- **UI & Body Copy:** `Figtree`, comfortable line-height (`1.6–1.7`), `tabular-nums` for service times, years, durations, and follower counts.
- **Avoided:** Inter, Playfair Display, Lora, DM Sans, Outfit, Space Grotesk, generic uppercase eyebrow/kicker labels above headings.

## Layout & Anti-Slop Principles

- **Rhythm:** Alternates `#FDFDFD` silk, `#F5F6F2` warm stone, and committed `#0B2915` forest bands.
- **No-Scroll Essentials:** Homepage hero integrates Sunday Worship (`9:30 AM`), address (`Filipinismo St., Corner Mariño, Lemery, Batangas`), and Facebook follower community (`984 Followers · #pamilyanglebc`).
- **Hairlines over Box Grids:** Uses hairline-separated rows, asymmetric photo spreads, and alternating ministry bands rather than generic equal icon-card grids.
- **Single Elevation Rule:** Controls and containers use crisp `1px` borders or subtle tonal shift—never border plus wide blurred shadow.
- **Browser Surfaces:** Custom themed `::selection`, `caret-color`, scrollbar, `underline-offset`, and accessible `:focus-visible` outlines.

## Photography & Brand Mark Rules

- **100% Authentic Photography:** All photographs in `public/images/` (including `public/images/events/`) come directly from LEBC's official Facebook page or leadership uploads. Zero AI-generated or stock photos.
- **Portrait Framing:** Use `object-top` for Pastor Emmanuel C. Aranas, Technical & Multimedia, and vocalists/candid frames so faces are never cropped.
- **Logo Integrity:** Render `public/images/lebc-logo.jpg` with `object-contain` inside a crisp frame so the extending white cross stays completely unclipped.

## Motion & Transitions

- **Easing:** Exponential ease-out `--ease-sanctuary: cubic-bezier(0.16, 1, 0.3, 1)` (zero bounce/elastic curves).
- **Focal Hero Sequence:** Sanctuary congregation photo gently settles (`scale(1.045)` → `scale(1)`, `900ms`) while headline, subcopy/CTAs, and the bottom Essentials Ledger Bar arrive across a calm 3-beat sequence (`0ms`, `100ms`, `200ms`).
- **Editorial Photo Curtains:** Below-the-fold focal imagery uses progressive-enhancement `RevealFrame` (`clip-path` + `scale(1.02)` settle, `620ms`), remaining fully visible if JavaScript is unavailable.
- **Route & State Continuity:** Subtle `template.tsx` route entrance (`220ms`), smooth mobile drawer panel entrance (`280ms`), header scroll elevation, album tab grid transition, lightbox backdrop/frame entrance + photo crossfade, form confirmation/alert arrival, and tactile `active:scale-[0.985]` button presses.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` removes spatial movement and clip-path animations while keeping subtle opacity and color state confirmations legible.
