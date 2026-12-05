# QUICK ERA DEVELOPMENTS — bilingual demo skeleton

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + TypeScript.
Arabic is the default locale; English is secondary. Full RTL support.

## Run

```bash
cd "Demo Website/quick-era"
npm install
npm run dev        # http://localhost:3001
npm run build
```

The existing Meridian demo at `../` stays on port 3000. This app runs on **3001**.

## Routes

Both `/ar` and `/en` are generated for every route:

- `/` home
- `/our-story`, `/experience`, `/foundation`
- `/projects`, `/projects/golden-era-plaza`, `/projects/era-plaza`
- `/e-services`, `/brokers`, `/media`, `/media/[slug]`
- `/contact`, `/register`, `/privacy`, `/terms`, 404
- `/api/lead` placeholder handler (logs payloads)
- `/sitemap.xml`, `/robots.txt`

`/` redirects to `/ar` in `next.config.ts`.

## Structure

- `messages/ar.json`, `messages/en.json` — all UI strings and page copy.
- `lib/config.ts` — brand, contact, offices, country codes, social links, tracking flags.
- `lib/projects.ts` — both projects: names, locations, facts, units, plans, amenities, advantages.
- `lib/group.ts` — group project portfolio and client logos for the Foundation page.
- `lib/media.ts` — demo articles.
- `lib/format.ts` — EGP currency and localized dates; Arabic-Indic digit flag.
- `lib/analytics.ts` — named event wrapper (`enquire_submit`, `register_submit`, `brochure_download`, `whatsapp_click`, `call_click`).
- `components/` — Header, Footer, LanguageSwitcher, WhatsAppButton, CTAButton, SectionHeading, ProjectCard, ProjectSlider, Gallery, FloorPlanTabs, UnitTable, AmenityGrid, LeadForm, PageHero, OfficeCard, MediaGrid, SiteImage.

## Motion & media

- Scroll reveals, a slow hero image zoom, staggered hero text, page fade-in, a count-up for the 30-year group stat, hover lift on cards and a client-logo marquee. All motion is disabled under `prefers-reduced-motion`.
- The Media Room contains eight bilingual articles across news, press, events and gallery, plus a lightbox visual archive.
- Logos: group-company marks (Kuwait Era monogram, Hopes International, Center Claimer), 16 client marks and proper social icons in the footer and media kit.
- Glass & depth: frosted sticky header/sub-navigation, translucent rounded form panels, softly rounded cards, and layered shadows. No hard glass boxes.

## Brand palette

The site is built on the four-colour brand palette supplied by the client:

| Token | Hex | Use |
| --- | --- | --- |
| Dark Scarlet / ink | `#480902` | Primary dark surface, body text on light surfaces |
| Warm Beige | `#f1e4d1` | Primary light surface, text on dark |
| Antique Gold | `#b8962e` | Accent rules, icons, focus details, primary CTA background |
| Light Grey | `#d4d5d7` | Secondary neutral surface and form panels |

Contrast rules applied throughout: beige on ink (12.7:1), ink on beige (12.7:1), ink on gold (5.7:1), ink on light grey (10.9:1). Gold is never used for small text on beige — only as a decorative accent.

## Assets supplied by the client

- **Fonts:** Butler, DX Rigraf, Neo Sans Arabic (Regular) and Abdo Joody (Bold) converted from `Quick Era FONTS.zip` to WOFF2 in `public/fonts/`. Confirm licences for web embedding.
- **Brand campaign images:** `public/images/brand/` (Gate, Shadow, Roots).
- **Project / experience photography:** `public/images/experience/`, `public/images/group/`.
- **Texture backgrounds:** `public/images/textures/`.
- **Group client logos:** `public/images/clients/`.
- **Quick Era logo:** transparent light/dark wordmarks extracted from the client company profile (`public/images/brand/quick-era-logo-*.png`).

## Content sources

Company narrative, vision, mission, values, group-company profiles, office addresses and map links are adapted from the client documents in `Desktop/Data--1` (Who We Are, Our Foundation, Our Development Philosophy, Vision/Mission/Values, KUWAIT ERA, HOPES INTERNATIONAL, CENTER CLAIMER, Contact Us) and the company profile PDF (`cp - QUICK ERA DEVELOPMENTS.pdf`). The chairman message (p3), group editorial structure (p5–p11), project portfolio (p9), contact details (p16) and logo artwork are taken from the PDF; group domains and the editorial group-company format are taken from `Group Digital Ecosystem .pdf`.

## Placeholders / TODOs for client content

- **Project data:** names and locations follow the latest client documents — Golden Era (New Cairo) and Twin Era Plaza (October Gardens, Giza). The company-profile PDF still uses “Golden Era Plaza” and “Era Plaza”; confirm which naming should be final. Plot areas, floor counts, unit counts and prices remain indicative.
- **Images:** real photography is in place, but final project renders and the project video still need to be supplied at the correct aspect ratios.
- **Floor plans:** placeholders + link to `public/downloads/floor-plan-placeholder.pdf`; add real plans/interactive viewer later.
- **Unit specs and prices:** all “Price on request” placeholders; sizes/statuses indicative.
- **Contact data:** hotline `17988` and both office addresses/map links are taken from the client contact sheet; WhatsApp number and working hours remain placeholders in `lib/config.ts`.
- **Social links:** Instagram, X, LinkedIn, Snapchat, TikTok are `#`.
- **CRM:** `app/api/lead/route.ts` only logs. Add real endpoint, API key, field mapping, rate limiting and spam protection.
- **Analytics:** `lib/analytics.ts` only console-logs. Add GA4 / Meta / server-side IDs.
- **Brochure / media kit:** placeholder PDFs in `public/downloads/`.
- **Legal:** privacy and terms are placeholder copy pending legal review.
- **Media articles:** demo news/press/event/gallery entries in `lib/media.ts`.
- **Group portfolio / clients:** project names, client marks and group-company descriptions are taken from the `Data--1` company documents; confirm photography and logo usage rights before launch.
- **Domain / OG:** domain set to quickeradevelopments.com; `public/og.jpg` is a generated 1200×630 share card based on the Gate campaign image.
- **Arabic numerals:** set `westernDigits: false` in `lib/config.ts` to use Arabic-Indic digits site-wide.
