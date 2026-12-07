# QUICK ERA DEVELOPMENTS — bilingual demo skeleton

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + TypeScript.
Arabic is the default locale; English is secondary. Full RTL support.

## Run

```bash
cd "Demo Website/quick-era"
npm install
npm run dev        # edit with hot reload on http://localhost:3001
npm run build && npx next start -p 3001   # fast production preview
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

## Google Maps

Interactive maps use `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, with a client-side fallback key for preview builds. If the key is rejected by HTTP-referrer restrictions, the component automatically falls back to a keyless Google Maps embed so maps still render on Vercel. Add `https://quick-era-dev.vercel.app/*` and the production domain to the key restrictions to use the full interactive JavaScript map.

## Page architecture

- **Our Story** — chairman's message, who we are, foundation and group heritage with all four company logos, Our People, and the 1996 → 2026 journey.
- **Experience Quick Era** — group heritage, the four companies, specialist disciplines, Our People, group projects and clients.
- **Quick Era Foundation** — development philosophy, approved vision and mission, the five values, and corporate commitments.

## Motion & media

- Scroll reveals, a slow hero image zoom, staggered hero text, page fade-in, a count-up for the 30-year group stat, hover lift on cards and a client-logo marquee. All motion is disabled under `prefers-reduced-motion`.
- The Media Room contains eight bilingual articles across news, press, events and gallery, plus a lightbox visual archive.
- Logos: group-company marks (Kuwait Era monogram, Hopes International, Center Claimer), 16 client marks and proper social icons in the footer and media kit.
- Flat grid system: no card shadows; 1px section rules, consistent light-grey surfaces and beige grid cards. Frosted effects are kept minimal.

## Brand palette

The site follows the five-colour hierarchy taken from the company profile:

| Token | Hex | Use |
| --- | --- | --- |
| Dark grey / ink | `#272726` | Primary dark surface, body text, logo |
| Light grey | `#d1d2d4` | Primary page and section background |
| Antique gold | `#b6942f` | Accent rules, icons, primary CTA background |
| Warm beige | `#f1e4d1` | Text on dark surfaces, warm card bodies |
| Burgundy | `#480902` | Display headings, brand emphasis |

Surface hierarchy: **light grey pages → dark grey storytelling sections → beige content cards → translucent white form panels**. Burgundy carries headings and active navigation; gold is reserved for rules, icons and primary CTAs; beige is used for text on dark and warm card bodies. Components stay square with soft layered shadows and frosted glass on the header, sub-navigation, gallery controls and forms.

Contrast rules applied: beige on dark grey, burgundy on light grey, dark grey on light grey, and dark grey on gold all meet AA for their size. Gold is never used for small text on light grey — only as a decorative or CTA accent.

## Assets supplied by the client

- **Fonts:** Butler, DX Rigraf, Neo Sans Arabic (Regular) and Abdo Joody (Bold) converted from `Quick Era FONTS.zip`, plus Baghdad for Arabic body copy (the face used in the company profile).
- **Brand campaign images:** `public/images/brand/` (Gate, Shadow, Roots).
- **Project / experience photography:** `public/images/experience/`, `public/images/group/`.
- **Texture backgrounds:** `public/images/textures/`.
- **Group client logos:** `public/images/clients/`.
- **Group company logos:** Kuwait Era, Hopes International and Center Claimer are used in the heritage section; the Kuwait Era mark is extracted from the company profile.
- **Quick Era logo:** transparent light and ink wordmarks extracted from the client company profile (`public/images/brand/quick-era-logo-*.png`).

## Content sources

Company narrative, vision, mission, values, group-company profiles, office addresses and map links are adapted from the client documents in `Desktop/Data--1` (Who We Are, Our Foundation, Our Development Philosophy, Vision/Mission/Values, KUWAIT ERA, HOPES INTERNATIONAL, CENTER CLAIMER, Contact Us) and the company profile PDF (`cp - QUICK ERA DEVELOPMENTS.pdf`). The chairman message (p3), group editorial structure (p5–p11), project portfolio (p9), contact details (p16) and logo artwork are taken from the PDF; group domains and the editorial group-company format are taken from `Group Digital Ecosystem .pdf`. The Google Drive documents supplied for the chairman, Who We Are, foundation/group heritage, the three group companies, development philosophy and vision/mission/values have been integrated into Our Story, Experience and Quick Era Foundation.

## Placeholders / TODOs for client content

- **Project data:** names and locations follow the latest client documents — Golden Era (New Cairo) and Twin Era Plaza (October Gardens, Giza). The company-profile PDF still uses “Golden Era Plaza” and “Era Plaza”; confirm which naming should be final. Plot areas, floor counts, unit counts and prices remain indicative.
- **Images:** real photography is in place with blur placeholders and a long-lived image cache. Project render galleries are populated from the client folders (`renders_golden era` / `renders_twin era plaza`) with lightweight thumbnails and high-quality full images only loaded in the lightbox; the project film is still pending.
- **Floor plans:** placeholders + link to `public/downloads/floor-plan-placeholder.pdf`; add real plans/interactive viewer later.
- **Project maps:** high-resolution location plans are in `public/images/maps/`, displayed centred in a dedicated Location Plan section with a click-to-open full-screen view. Interactive Google Maps use the JavaScript API key in `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` (`.env.local`); restrict the key to the production domain before launch.
- **Unit specs and prices:** all “Price on request” placeholders; sizes/statuses indicative.
- **Contact data:** hotline `17988` and both office addresses/map links are taken from the client contact sheet; WhatsApp number and working hours remain placeholders in `lib/config.ts`.
- **Social links:** Instagram, X, LinkedIn, Snapchat and TikTok are still `#`. A full crawl of `Data--1`, both PDFs, the Word relationships, the `.pages` files and the project source found no official social URLs — only the website, email, hotline and map links. The footer and Media Room now surface the available **Google Maps, email and hotline** contact links instead. Provide the official profiles and they can be dropped into `lib/config.ts`.
- **CRM:** `app/api/lead/route.ts` only logs. Add real endpoint, API key, field mapping, rate limiting and spam protection.
- **Analytics:** `lib/analytics.ts` only console-logs. Add GA4 / Meta / server-side IDs.
- **Brochure / media kit:** placeholder PDFs in `public/downloads/`.
- **Legal:** privacy and terms are placeholder copy pending legal review.
- **Media articles:** demo news/press/event/gallery entries in `lib/media.ts`.
- **Group portfolio / clients:** project names, client marks and group-company descriptions are taken from the `Data--1` documents and Google Drive company pages.
- **Our People:** the Experience page includes leadership/team categories and a note; individual profiles and team photography are pending.
- **Domain / OG:** domain set to quickeradevelopments.com; `public/og.jpg` is a generated 1200×630 share card based on the Gate campaign image.
- **Arabic numerals:** set `westernDigits: false` in `lib/config.ts` to use Arabic-Indic digits site-wide.
