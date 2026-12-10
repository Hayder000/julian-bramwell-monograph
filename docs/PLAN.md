# Project Plan: Bilingual Architectural Monograph & Broadsheet Index

## 1. Goal and Client Persona

- **Persona:** **Julian Bramwell | جوليان برامويل** (independent Architect, Exhibition Designer, and Cultural Strategist working between **London**, Clerkenwell studio, and **Amman**, Jabal Al-Weibdeh research desk).
  - *Phase 1 Name Verification:* Web search confirms no practicing architectural studio, exhibition designer, or public design monograph uses `"Julian Bramwell"` (only minor historical/business registry entries exist unrelated to architecture or exhibition design). Bilingual Arabic equivalent: **جوليان برامويل**.
- **Core Purpose:** Pure editorial presence. Zero e-commerce, zero booking widgets, zero SaaS dashboards. Every page expresses one practitioner's spatial discipline, material research, career arc, essays/lectures, and 6 deeply authored monographs.
- **Target Audience:** Museum directors, biennial curators, cultural foundations, architectural patrons, and academic symposia in Jordan, the wider Levant, Europe, and the UK.

---

## 2. Pages and User Flows

All routes live under `/[locale]/` (`en` and `ar`) with `trailingSlash: true` for static hosting. Root `/` performs a static client/meta redirect to the default locale (`/en/`).

1. **Home (`/[locale]/`)**
   - **Masthead & Monumental Opening:** Asymmetric broadsheet header with studio coordinates (`51.5229° N` London / `31.9539° N` Amman), live dual-city tabular clock (`Intl.DateTimeFormat`, no decorative pulsing dots), concise role statement, monumental bilingual serif H1, and a single crisp openly-licensed real studio/workspace or atmospheric editorial silhouette/architectural plate (`fetchpriority="high"`, strictly real photography with photographer attribution, zero AI-generated photos), framed with registration crosshairs and archival folio indexing.
   - **Selected Works Index:** Numbered archival table (`01` through `06`) with discipline, city, year, and typological tags. On desktop (`@media (hover: hover)` and keyboard focus), moving across rows updates a sticky split-screen framed preview image, material summary, and coordinate caption; on touch/mobile viewports, each row toggles an inline archival plate preview cleanly (full tap parity, >= 44px targets). Clicking any row triggers a React `<ViewTransition>` shared-element image morph into its monograph page.
   - **Manifesto / Approach Band:** Asymmetric two-zone layout pairing concise architectural/curatorial principles with a custom hairline architectural section/axonometric SVG diagram.
   - **Recognition, Exhibitions & Press Ledger:** Typographic 1px hairline ledger listing selected biennials, institutional commissions, teaching appointments, and monographs (zero fake metrics or invented testimonials).
2. **Works Index (`/[locale]/works/`) & Monograph Detail (`/[locale]/works/[slug]/`)**
   - **Index:** Filterable by discipline (`All`, `Architecture`, `Exhibition`, `Cultural Strategy`) inside `startTransition` so React `<ViewTransition>` smoothly reorders entries without page jumps.
   - **Detail (`[slug]`):** Structured around deep strategic narrative rather than decorative galleries:
     - Sticky metadata & specification column on desktop (Location, Year, Client/Institution, Role, Area/Scale, Material Palette, Custom SVG Spatial Diagram).
     - Four structured analytical chapters: *Context & Constraint*, *Spatial & Creative Direction*, *Material & Process Notes*, *Impact & Outcome*.
     - Asymmetrical photo sequence with CSS scroll-driven subtle reveals (`@supports (animation-timeline: view())`).
     - Previous / Next Monograph directional links (`transitionTypes={['nav-forward']}` / `['nav-back']`) plus shared-element return link to the index.
3. **Journey (`/[locale]/journey/`)**
   - Interactive biographical and career arc across **Amman**, **London**, **Venice**, and **Cairo**.
   - Chapter anchor rail (sticky sub-navigation on desktop, horizontal scroll-snap pill/tab rail on mobile with >= 44px targets) stepping through formative practice, curatorial commissions, academic teaching, and awards.
4. **Writing & Talks (`/[locale]/writing/`) & Essay/Transcript Detail (`/[locale]/writing/[slug]/`)**
   - **Index:** Editorial ledger of 4 bilingual essays and lecture transcripts with publication venue, year, reading time, and language notes.
   - **Detail (`[slug]`):** Long-form broadsheet reading rhythm (max 68ch Latin / balanced Arabic measure), pull quotes, numbered archival footnotes with back-links, and talk/press citation metadata.
5. **Correspondence (`/[locale]/contact/`)**
   - Quiet personal correspondence page listing London and Amman studio addresses (`Clerkenwell, London` and `Jabal Al-Weibdeh, Amman`), direct one-click email copy with live `aria-live` confirmation (`studio@bramwell-monograph.example`, RFC 2606 reserved `.example` domain), pre-filled **WhatsApp & Speaking Inquiry Builder** outputting a formatted `wa.me/962700000000?text=...` draft and `mailto:` link with a clear **Demo Mode** notice and unassigned `+962 70 000 0000` phone number, plus archival/academic links.
   - Global footer across all routes includes bilingual creator attribution: `Made by: Hayderov` (EN) / `المصمم و المطور: حيدروف` (AR).

---

## 3. Features (Must-Have vs Nice-to-Have)

### Must-Have
- Bilingual `/en/` (LTR default) and `/ar/` (RTL) static routes via `next-intl` with persistent route-preserving language switcher.
- Strict WCAG 2.2 AA contrast, keyboard navigation, visible `:focus-visible` indicators, and 44x44px minimum touch targets.
- Native React `<ViewTransition>` shared-element image morphs (Home/Works Index <-> Monograph Detail) + directional `nav-forward` / `nav-back` chapter transitions.
- Native CSS scroll-driven reveal/parallax (`@supports (animation-timeline: view())`, `transform` and `opacity` only) with visible default fallback and `prefers-reduced-motion: reduce` disablement.
- Interactive Selected Works Index (desktop hover/focus split preview + mobile tap-parity inline preview).
- Works discipline filter (`startTransition` + keyed `<ViewTransition>`), Journey city/era chapter anchors, long-form Writing reader with interactive footnote links, and Correspondence Demo Mode WhatsApp/Email inquiry builder.
- Local real openly-licensed photography in `public/images/` (studio/workspace, atmospheric silhouette/profile, architectural and exhibition plates from real photographers credited in `README.md`, zero AI-generated photos) + custom inline architectural SVG diagrams + unified CSS monochrome/archival tonal grading.
- SEO & machine readability: `hreflang` alternates, static `sitemap.ts` & `robots.ts` (`dynamic = 'force-static'`), `Person` and `CreativeWork` JSON-LD.
- Playwright verification suite covering `Desktop Chrome`, `Mobile Chrome` (Pixel 7), `Mobile Safari` (iPhone 15), and `Mobile Safari small` (iPhone SE) at 320, 360, 390, and 430 px in both `ar` and `en`.

### Nice-to-Have
- Footnote smooth focus-jump return controls inside essay pages (`[slug]`) for scholarly reading convenience.
- Print stylesheet rules (`@media print`) formatting Monograph and Writing pages cleanly as broadsheet reference sheets.
- Keyboard shortcut (`/` or `J`/`K` optional, non-interfering) or accessible Prev/Next keyboard controls on Works detail pages.

---

## 4. Design Direction

- **Creative Direction:** Bilingual architectural and cultural-strategy monograph flagship for curators, museum directors, and architectural patrons, built around a Museum Monograph & Broadsheet Index aesthetic.
- **Differentiation:** Completely distinct from earlier portfolio demos (Project2 desert sandstone/ochre and Project3 architectural limestone/teal). No sand/ochre tones, no teal accents, no generic 3-card grids, no pill-shaped UI everywhere, no blue-purple gradients, no dot-grid backgrounds, no glassmorphism stacks, no em dashes (`—`), and no invented stats or testimonials.
- **Color Palette (Strict 3 Neutrals + 1 Accent, WCAG AA Verified):**
  - Warm Archival Paper (Surface): `#F4F1EA`
  - Secondary Paper Hairline / Plate Tint: `#E7E2D6` (strictly for 1px hairline rules and subtle plate frames, keeping `#F4F1EA` as primary ground)
  - Deep Carbon Ink (Primary Text): `#121211` (Contrast on `#F4F1EA`: **16.62:1**)
  - Muted Slate / Stone (Secondary Text): `#5C5850` / `#6A665E` (`#6A665E` on `#F4F1EA`: **5.07:1**; `#5C5850` on `#F4F1EA`: **6.28:1**, both passing 4.5:1 AA normal text)
  - Single Editorial Accent: **Deep Klein Cobalt `#1B3FD1`** (**6.95:1** on `#F4F1EA`, **7.84:1** against `#FFFFFF`, avoiding generic cream+terracotta AI palette tells). Used strictly at key focal moments (active index marker, current locale/nav state, focal CTA border/fill, architectural registration marks, schematic reference line).
- **UI & Visual Signature (Museum Monograph Craft):**
  - Strict `0px` architectural corners across plates, frames, rules, and interactive rows so every surface reads like a printed monograph and drafting sheet.
  - Custom inline architectural hairline SVG registration crosshairs, scale ticks, and vellum-style spatial diagrams (`ArchitecturalDiagramSvg`) unified with the `1px` broadsheet grid.
  - Unified CSS archival tonal grading (`contrast(1.03) saturate(0.86) sepia(0.05)`) across all real openly-licensed photography so studio portraits, Amman limestone facades, London exhibition galleries, and Venice/Cairo spaces belong to a single editorial print run.
- **Typography:**
  - English Display: `Cormorant Garamond` (weights 400, 500, 600, italic 400/500 for book/exhibition titles only, never single-word headline accent tricks).
  - Arabic Display: `Amiri` (weights 400, 700) for monumental literary broadsheet titles.
  - UI & Body: `IBM Plex Sans` (EN) + `IBM Plex Sans Arabic` (AR). Arabic body scaled 12.5% larger than English (`1.125rem` / `18px` base vs `1rem` / `16px` English), `line-height: 1.72` on Arabic prose, zero `letter-spacing` and zero uppercase transforms on Arabic.
  - Archival Numbers & Coordinates: `IBM Plex Mono` (`font-variant-numeric: tabular-nums`) strictly for catalog indices, coordinates, dates, dimensions, and live city clocks. Small Latin labels (`11px`–`12px`, `0.08em` tracking) only in English where functionally labeling table columns or archival plates.
- **Texture & Motion:**
  - Subtle SVG fractal-noise archival paper grain overlay at `opacity: 0.03` (`pointer-events: none`) on desktop/mobile without `background-attachment: fixed` or expensive full-page `mix-blend-mode` compositing.
  - 1px hairline rules (`1px solid`), crisp `0px`–`2px` corners (architectural plates), zero generic drop-shadow stacks.
  - Motion: React `<ViewTransition>` shared-element image morphs + directional `nav-forward` / `nav-back` slides + CSS `@supports (animation-timeline: view())` compositor-only (`transform`, `opacity`) reveals, gated behind `@media (prefers-reduced-motion: no-preference)`.

---

## 5. Tech Stack

- **Next.js 16 (App Router, `output: 'export'`):** Delivers React 19 `<ViewTransition>` support, file-based static generation, and zero-dollar Cloudflare static hosting.
- **TypeScript (`strict: true`):** Prevents schema drift across bilingual monograph, journey, and essay data.
- **Tailwind CSS v4:** Enables CSS-first `@theme` tokens, RTL/LTR logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`), and `@supports (animation-timeline: view())`.
- **shadcn/ui (minimal selective primitives only where interactive behavior needs focus/keyboard rigor, e.g., mobile navigation Sheet/Dialog):** Prevents custom focus-trap and iOS scroll-lock bugs without pulling unused UI kits.
- **next-intl:** Manages typed `ar` and `en` message dictionaries (`messages/ar.json`, `messages/en.json`), `[locale]` routing, and `Intl` date/number formatting.
- **Playwright (`@playwright/test`):** Runs automated smoke, overflow, tap-target, RTL mirroring, and 320/360/390/430 px visual checks across WebKit and Chromium.

---

## 6. Hosting and Data Plan

- **Static-First ($0 Hosting):** `next.config.ts` enforces `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }`. Build output lands in `out/` and deploys directly to Cloudflare Pages / Cloudflare Workers Static Assets at $0 with zero server runtime, zero database, and zero paid APIs.
- **Typed Local Data Layer:** All monographs, career milestones, essays/transcripts, recognition entries, and copy reside in typed TypeScript/JSON modules under `src/data/` and `messages/`, structured behind clean repository helper functions (`getWorks`, `getWorkBySlug`, `getEssays`, `getEssayBySlug`, `getJourneyEras`) so a headless CMS could replace them later without touching components.
- **Correspondence State:** Client-side inquiry builder stores draft preferences optionally in `localStorage` (non-sensitive draft state only) and builds `wa.me` / `mailto` links locally with an explicit **Demo Mode** notice.

---

## 7. Data Model

- **`WorkMonograph` (`src/data/works.ts`):**
  - `id`, `slug`, `indexCode` (`"01"`–`"06"`), `discipline` (`"architecture" | "exhibition" | "strategy"`), `year`, `cityKey` (`"amman" | "london" | "venice" | "cairo"`), `coordinates`, `area`, `featured`, `diagramId` (`"courtyard-axis" | "pavilion-truss" | "museum-circulation" | "limestone-section" | "archive-grid" | "acoustic-baffle"`).
  - `coverImage` (`src`, `width`, `height`, `credit`, `license`, `alt: { en, ar }`), `gallery` (array of 3–4 plates with `aspect`, `caption: { en, ar }`, `src`, `width`, `height`, `credit`).
  - `localized: { en: WorkLocaleContent; ar: WorkLocaleContent }` containing `title`, `subtitle`, `institution`, `role`, `materials`, `summary`, and 4 narrative sections (`contextConstraint`, `spatialDirection`, `materialProcess`, `impactOutcome`).
- **`JourneyChapter` (`src/data/journey.ts`):**
  - `id`, `anchorId`, `period`, `city`, `coordinates`, `localized: { en, ar }` with `eraTitle`, `summary`, and `entries` (`year`, `type`: `"practice" | "exhibition" | "teaching" | "recognition"`, `title`, `institution`, `note`).
- **`WritingEntry` (`src/data/writing.ts`):**
  - `slug`, `indexCode`, `kind` (`"essay" | "lecture"`), `dateISO`, `readingMinutes`, `venue`, `localized: { en, ar }` with `title`, `deck`, `citation`, `pullQuote`, `paragraphs` (structured blocks), and `footnotes` (`id`, `text`).
- **`RecognitionEntry` (`src/data/recognition.ts`):**
  - `year`, `category` (`"exhibition" | "award" | "teaching" | "press"`), `city`, `localized: { en, ar }` (`title`, `institution`, `roleOrNote`).

---

## 8. Folder Structure

```text
Project7/
├── docs/
│   └── PLAN.md
├── public/
│   ├── images/
│   │   ├── works/              # Local openly-licensed architectural & exhibition photos
│   │   └── hero-vignette.jpg   # Local openly-licensed opening vignette
│   └── favicon.svg
├── messages/
│   ├── ar.json
│   └── en.json
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx          # Minimal root shell
│   │   ├── page.tsx            # Static redirect to /en/
│   │   ├── robots.ts           # force-static robots.txt
│   │   ├── sitemap.ts          # force-static bilingual sitemap
│   │   └── [locale]/
│   │       ├── layout.tsx      # Locale html[lang/dir], fonts, header, footer, JSON-LD
│   │       ├── page.tsx        # Home
│   │       ├── works/
│   │       │   ├── page.tsx
│   │       │   └── [slug]/page.tsx
│   │       ├── journey/page.tsx
│   │       ├── writing/
│   │       │   ├── page.tsx
│   │       │   └── [slug]/page.tsx
│   │       └── contact/page.tsx
│   ├── components/
│   │   ├── layout/             # Masthead, MobileNavDrawer, LanguageSwitch, Footer, TransitionLink
│   │   ├── home/               # OpeningHero, SelectedWorksIndex, ManifestoBand, RecognitionLedger
│   │   ├── works/              # WorksCatalog, MonographDetail, ArchitecturalDiagramSvg
│   │   ├── journey/            # JourneyArc, ChapterAnchorRail
│   │   ├── writing/            # WritingIndex, EssayReader
│   │   └── contact/            # CorrespondenceDesk, InquiryBuilder
│   ├── data/                   # works.ts, journey.ts, writing.ts, recognition.ts, repository.ts
│   ├── i18n/                   # routing.ts, request.ts
│   └── lib/                    # format.ts (Intl helpers), seo.ts (JSON-LD & hreflang metadata)
├── tests/
│   ├── mobile.spec.ts
│   └── flows.spec.ts
├── .env.example
├── .gitignore                  # Ignores local deployment keys, .env*, out/, .next/, test-results/
├── next.config.ts
├── playwright.config.ts
├── eslint.config.mjs
├── package.json
└── README.md
```

---

## 9. Localization Plan (Arabic and English, RTL)

- **Routing & Metadata:** `next-intl` with `locales: ['en', 'ar']`, `defaultLocale: 'en'`, static `generateStaticParams()`. Every page exports `alternates.languages` (`en`, `ar`, `x-default`) and localized `<title>` / `<meta description>`.
- **Direction & Logical Styling:** `<html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>`. Zero `ml-*`, `mr-*`, `left-*`, `right-*`, `text-left`, or `text-right`; exclusively logical Tailwind/CSS (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`).
- **Typography Adaptation:** `[data-locale="ar"]` bumps body scale by +12.5%, sets `line-height: 1.72` on prose, disables `letter-spacing` and `text-transform: uppercase`. Coordinates, years, phone numbers (`+962 70 000 0000`), and email addresses inside Arabic prose wrap in `<bdi dir="ltr">` so BiDi ordering never scrambles punctuation.
- **Iconography:** Directional arrows/chevrons in navigation, Next/Previous monograph controls, and index rows mirror automatically in RTL via `[dir="rtl"] .rtl-flip`. Photographic plates, logos, and architectural plans do not mirror.
- **Language Switcher:** Preserves exact pathname (`/ar/works/01-dar-al-athar/` <-> `/en/works/01-dar-al-athar/`) with `aria-label` and >= 44x44px hit box.
- **Jordan Conventions & Copy Integrity:** Uses authentic Modern Standard Arabic cultural/architectural vocabulary (marked "needs native review" in `README.md`), `+962 70 000 0000` unassigned demo number, `wa.me/962700000000` builder, and authentic Amman neighborhood context (`Jabal Al-Weibdeh`, `Jabal Amman`).

---

## 10. Milestones

### Milestone 1: Foundation, Design Tokens, Static Export & Bilingual Shell [DONE]
- [x] Initialize Next.js 16 + TypeScript (`strict`) + Tailwind v4 + `next-intl` + Prettier + ESLint + Playwright configuration (`playwright.config.ts`).
- [x] Add local secret/credential files, `.env*`, `out/`, and `.next/` to `.gitignore`; add `.env.example` and `"typecheck": "tsc --noEmit"` to `package.json`.
- [x] Configure `next.config.ts` (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`).
- [x] Implement `globals.css` design tokens, paper grain overlay, typography variables (`Cormorant Garamond`, `Amiri`, `IBM Plex Sans`, `IBM Plex Sans Arabic`, `IBM Plex Mono`), CSS View Transition recipes (`morph`, `text-morph`, `nav-forward`, `nav-back`, live root, reduced-motion), and `@supports (animation-timeline: view())` reveal utilities.
- [x] Build localized `[locale]/layout.tsx`, `Masthead`, `MobileNavDrawer` (safe-area aware, Escape-closable, >= 44px touch targets), `LanguageSwitch`, `TransitionLink`, and `Footer` (including `Made by: Hayderov` / `المصمم و المطور: حيدروف`), plus root redirect `app/page.tsx`.
- **Acceptance Criteria:** `/ar/` and `/en/` render cleanly with zero console errors, proper `lang`/`dir`, sticky/mobile nav drawer works by keyboard and tap, and static build emits `out/ar/index.html` and `out/en/index.html`.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### Milestone 2: Photographic Assets, Typed Monograph Data & Custom Architectural SVGs [DONE]
- [x] Download and verify real openly-licensed studio/workspace, atmospheric editorial profile/silhouette, architectural, museum, stone, concrete, and exhibition photographs from real photographers into `public/images/` (recording exact photographer name, source URL, and license for `README.md` credits; strictly zero AI-generated photographs).
- [x] Author bilingual `messages/ar.json` and `messages/en.json` with identical key parity and clear editorial copy.
- [x] Create typed data modules (`src/data/works.ts` for 6 detailed monographs, `src/data/journey.ts` for 4 era/city chapters across Amman/London/Venice/Cairo, `src/data/writing.ts` for 4 essays/lecture transcripts with footnotes, `src/data/recognition.ts`) and repository access functions (`src/data/repository.ts`).
- [x] Build 6 crisp custom SVG architectural section/plan diagrams (`ArchitecturalDiagramSvg.tsx`) matching the monograph palette.
- **Acceptance Criteria:** Full parity between `ar.json` and `en.json`; zero uncredited or hotlinked images; every image includes intrinsic `width`/`height`; TypeScript compiles cleanly with strict types.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### Milestone 3: Home Page (Broadsheet Opening, Selected Works Index, Manifesto & Ledger) [DONE]
- [x] Build `OpeningHero` with live Amman/London `Intl.DateTimeFormat` tabular clock, monumental typography, and priority-loaded architectural vignette plate.
- [x] Build interactive `SelectedWorksIndex`: desktop hover/focus split preview panel + mobile inline preview & tap parity, numbered rows (`01`–`06`), and React `<ViewTransition name={...} share="morph">` wrapped thumbnail links into `/[locale]/works/[slug]/`.
- [x] Build `ManifestoBand` (asymmetric statement + custom architectural SVG) and `RecognitionLedger` (1px hairline ledger).
- **Acceptance Criteria:** Desktop hover/focus preview and mobile tap preview both work; no layout shift (`CLS`), no horizontal overflow at 320px, and zero hover-only traps on touch devices.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### Milestone 4: Works Archive, Monograph Detail Pages & React View Transitions [DONE]
- [x] Build `/[locale]/works/` with `startTransition` discipline filtering and keyed `<ViewTransition>` list reordering.
- [x] Build `/[locale]/works/[slug]/` with sticky desktop specification sidebar, custom SVG diagram, 4 analytical chapters (*Context & Constraint*, *Spatial & Creative Direction*, *Material & Process Notes*, *Impact & Outcome*), asymmetrical CSS scroll-driven image sequence, and Previous/Next monograph links using `nav-forward` / `nav-back` `transitionTypes`.
- **Acceptance Criteria:** Shared-element image morph fires cleanly between Works Index / Home Index and Monograph Detail; Prev/Next transitions work in both `ar` (RTL mirrored) and `en`; all 6 monograph routes export statically.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### Milestone 5: Journey, Writing & Talks, and Correspondence Pages [DONE]
- [x] Build `/[locale]/journey/` with interactive chapter anchor rail (desktop vertical rail + mobile scroll-snap bar), city/era progression across Amman, London, Venice, and Cairo, and compositor scroll reveals.
- [x] Build `/[locale]/writing/` and `/[locale]/writing/[slug]/` with long-form reading measure, pull quotes, clickable numbered footnotes + return links, and lecture citations.
- [x] Build `/[locale]/contact/` with Amman & London studio details, direct email copy button (`aria-live` status), Demo Mode notice, and interactive WhatsApp (`wa.me/962700000000`) & Email inquiry composer with >= 16px inputs, validation, and empty/error/ready feedback states.
- **Acceptance Criteria:** All routes render in `ar` and `en`; footnote jumps clear sticky nav (`scroll-margin-top`); form validation/feedback works cleanly via keyboard and touch without iOS input zoom.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build`

### Milestone 6: SEO, Structured Data, Security, Accessibility & Full Multi-Viewport QA [DONE]
- [x] Implement static `robots.ts`, `sitemap.ts`, `hreflang` metadata alternates, and JSON-LD (`Person`, `CreativeWork`, `Article`) in `src/lib/seo.ts`.
- [x] Write Playwright suite (`tests/mobile.spec.ts` covering all routes for overflow, 16px inputs, 44px tap targets, viewport meta, and 320/360/390/430 px screenshots in `ar` and `en`; `tests/flows.spec.ts` covering locale switching, Works filtering, ViewTransition navigation to Monograph Detail, Journey anchors, Writing footnotes, and Correspondence inquiry validation/output).
- [x] Optimize local photographs to match display sizes, run static security/link hygiene checks, fix color contrast, run WCAG 2.2 AA / SEO / Lighthouse audits on `out/`, inspect full-page mobile screenshots, and write `README.md` with Wikimedia Commons attributions, screenshots, feature summary, and run/deploy notes.
- **Acceptance Criteria:** `pnpm lint && pnpm typecheck && pnpm build` and `pnpm exec playwright test` pass across `Mobile Safari`, `Mobile Safari small`, `Mobile Chrome`, and `Desktop Chrome` with zero console errors and zero high-severity audit findings.
- **Verification:** `pnpm lint && pnpm typecheck && pnpm build` and `pnpm exec playwright test`

---

## 11. Risks and Out-of-Scope Items

- **Risks:**
  - *Next.js Static Export + `next-intl` + `transitionTypes`:* Wrapped link components can drop `transitionTypes` props or trailing slashes. Mitigation: build a dedicated `TransitionLink` around `next/link` that prefixes `/${locale}` with trailing slash and passes `transitionTypes` directly.
  - *Scroll-Driven Animations on Mobile Safari:* Non-compositor properties or scroll-jacking jump on iOS address-bar resize. Mitigation: confine animations to `transform` and `opacity` inside `@supports (animation-timeline: view())` and verify on WebKit Mobile Safari projects.
  - *Arabic Contrast & Diacritic/Line-Height Clipping:* Tight line heights clip Arabic ascenders/descenders. Mitigation: enforce `line-height: 1.72` on Arabic prose and inspect screenshots across 320–430 px.
- **Out-of-Scope:**
  - Server-side contact form submission, backend databases, user accounts, CMS admin panels, booking/calendar scheduling, payment flows, and real phone/email provisioning.
  - Deploying to Cloudflare before user provides or confirms deployment step after GitHub push.
