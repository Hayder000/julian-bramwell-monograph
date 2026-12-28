# Julian Bramwell | Architectural Monograph & Spatial Practice

Bilingual (`en` default LTR / `ar` RTL) architectural monograph and spatial-design flagship connecting London and Amman through curated architectural works, essays, and exhibition chronologies.

**Live Demo:** [English](https://bramwell-monograph.pages.dev/en/) · [Arabic RTL](https://bramwell-monograph.pages.dev/ar/) _(root `https://bramwell-monograph.pages.dev` defaults to `/en/`)_  
**Mobile Lighthouse _(Dec 2026)_:** `99` Performance · `100` Accessibility · `100` Best Practices · `100` SEO

> **Demo Mode & Localization Notice:** This repository presents a fictional architectural and cultural-strategy practice (**Julian Bramwell | جوليان برامويل**). All institutional briefs, `studio@bramwell-monograph.example`, and the unassigned Jordanian phone number (`+962 70 000 0000`) run client-side without external submission. Arabic copy should undergo native editorial review before commercial publication.

---

## Visual Overview

| English Edition (`/en/`)                               | Arabic Edition (`/ar/`)                               |
| ------------------------------------------------------ | ----------------------------------------------------- |
| ![English Home Overview](docs/screenshots/home-en.png) | ![Arabic Home Overview](docs/screenshots/home-ar.png) |

| Case Study Monograph                                   | Career Journey                                         | Correspondence (RTL)                                      |
| ------------------------------------------------------ | ------------------------------------------------------ | --------------------------------------------------------- |
| ![Monograph Detail](docs/screenshots/monograph-en.png) | ![Journey Chronology](docs/screenshots/journey-en.png) | ![Arabic Correspondence](docs/screenshots/contact-ar.png) |

| Mobile English (`390px`)                               | Mobile Arabic RTL (`390px`)                            |
| ------------------------------------------------------ | ------------------------------------------------------ |
| ![Mobile Home EN](docs/screenshots/mobile-home-en.png) | ![Mobile Home AR](docs/screenshots/mobile-home-ar.png) |

---

## Features

- **Editorial Broadsheet Architecture:** Built on archival warm paper (`#F4F1EA`), carbon ink (`#121211`), stone slate (`#5C5850`), and vivid Klein Cobalt (`#143CE0`) with sharp `0px` plate geometry and hairline rules.
- **Bilingual EN/AR & True RTL Adaptation:** English primary route (`/en/`) and Arabic route (`/ar/`) sharing symmetric `hreflang` alternates, logical spacing (`ms-*`/`me-*`/`ps-*`/`pe-*`), mirrored directional arrows, `+12.5%` Arabic typographic scale (`line-height: 1.76`, zero letter-spacing), and `<bdi dir="ltr">` BiDi isolation for coordinates and phone numbers.
- **React `<ViewTransition>` Continuity:** Shared-element morph transitions between the Selected Works Index / Archive and individual Monograph chapters, paired with directional `nav-forward` / `nav-back` route transitions and compositor-only CSS `@supports (animation-timeline: view())` reveals.
- **Interactive Monograph Plates & Custom SVG Diagrams:** Sticky split-screen plate preview on desktop, tap-toggle inline preview on mobile, and 6 original inline SVG architectural section/plan diagrams alongside 4-stage analytical chapters.
- **Long-Form Essay & Lecture Reader:** Bilingual articles with pull quotes, reading-time metadata, and bidirectional numbered footnotes (`[1]` to footnote and back, clearing sticky navigation).
- **Zero-Backend Correspondence Desk:** Client-side `localStorage` draft builder defaulting to pre-formatted `mailto:` email drafts (with optional `wa.me/962700000000` messaging) and one-click email copying.
- **SEO & Structured Data:** Static `robots.txt`, bilingual `sitemap.xml`, per-route canonical + `hreflang` tags, and Schema.org `Person`, `CreativeWork`, and `Article` JSON-LD.

---

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`)
- **UI & Typography:** React `19.3.1`, TypeScript (`strict`), Tailwind CSS v4, `@radix-ui/react-dialog`, `next-intl`
- **Fonts:** Cormorant Garamond, Amiri, IBM Plex Sans, IBM Plex Sans Arabic, IBM Plex Mono (`next/font/google`)
- **Testing & QA:** Playwright (`Mobile Safari`, `Mobile Safari small`, `Mobile Chrome`, `Desktop Chrome`), ESLint, Prettier

---

## Running Locally

```bash
pnpm install
pnpm dev
```

Open `http://127.0.0.1:3000/en/` or `http://127.0.0.1:3000/ar/`.

### Verification & Static Export

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm build
```

The static bundle is generated in `out/`. `scripts/normalize-static-export.mjs` flattens nested Windows App Router segment directories so static servers (`pnpm exec serve out`) serve all RSC `.txt` payloads cleanly.

### Running Playwright Checks

```bash
pnpm exec playwright test
```

Playwright serves the static `out/` export and verifies zero horizontal overflow, clean console output, `>= 16px` form inputs, `>= 44x44px` interactive targets, viewport safe areas, responsive widths (`320px` to `430px`), and full end-to-end interactive flows across iPhone Safari, iPhone SE, Mobile Chrome, and Desktop Chrome.

---

## Free Deployment ($0 Static Hosting)

Target hosts are **Cloudflare Pages** or **Netlify** static hosting on free tiers:

- **Build command:** `pnpm build`
- **Output directory:** `out`
- Optional environment variable: set `NEXT_PUBLIC_SITE_URL` in your `.env` or hosting dashboard (see `.env.example`).

---

## Image Attributions (Wikimedia Commons)

All architectural, exhibition, and model photography is stored locally under `public/images/` and used under Wikimedia Commons open licenses:

| Local File                 | Photographer        | License       | Source                                                                                                                                                                                  |
| -------------------------- | ------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `julian-bramwell.jpg`      | Foto Sushi          | CC0 1.0       | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Gray-haired_man_portrait_(Unsplash).jpg>)                                                                                  |
| `hero-studio.jpg`          | 14GTR               | CC0 1.0       | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Granby_Four_Streets_terraced_house_section_model_01.jpg)                                                                    |
| `hero-gallery.jpg`         | chris.rycroft       | CC BY 2.0     | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Turbine_hall_at_the_Tate_Modern_art_gallery.jpg)                                                                            |
| `works/amman-01.jpg`       | Jean-Pierre Dalbéra | CC BY 2.0     | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Le_Darat_al_Funun_(Amman,_Jordanie)_(38996758462).jpg>)                                                                    |
| `works/amman-02.jpg`       | Freedom's Falcon    | CC BY-SA 3.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Darat_Al_Funun_Amman_29.jpg)                                                                                                |
| `works/amman-03.jpg`       | Tarawneh            | CC BY-SA 3.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Darat_Al_Funun_197.JPG)                                                                                                     |
| `works/clerkenwell-01.jpg` | Txllxt TxllxT       | CC BY-SA 4.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:London_-_Euston_Road_-_British_Library_1997_by_Colin_St_John_Wilson_-_Behind_the_Smoked_Glass,_The_King%27s_Library_01.jpg) |
| `works/clerkenwell-02.jpg` | 14GTR               | CC0 1.0       | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:British_Museum_Reading_Room_interior,_Nov_2024.jpg)                                                                         |
| `works/clerkenwell-03.jpg` | Bobulous            | CC BY-SA 4.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:British_Museum_Reading_Room,_reading_desk_F1.jpg)                                                                           |
| `works/venice-01.jpg`      | Silvana Gallio      | CC BY-SA 4.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Palazzo_Querini_Stampalia_-_Giardino_dell%27area_Carlo_Scarpa_-Venezia.jpg)                                                 |
| `works/venice-02.jpg`      | Paolo Monti         | CC BY-SA 4.0  | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Paolo_Monti_-_Servizio_fotografico_(Venezia,_1963)_-_BEIC_6337249.jpg>)                                                    |
| `works/venice-03.jpg`      | Silvana Gallio      | CC BY-SA 4.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Palazzo_Querini_Stampalia_-_Area_Carlo_Scarpa.jpg)                                                                          |
| `works/cairo-01.jpg`       | Hassan Hamdy wahidy | Public Domain | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sultan_Hassan_Mosque,_Cairo,_Egypt_12.jpg)                                                                                  |
| `works/cairo-02.jpg`       | Musta14494          | CC BY-SA 4.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Endless_Arcades_of_the_Ibn_Tulun_Mosque.jpg)                                                                            |
| `works/cairo-03.jpg`       | Hassan Hamdy wahidy | Public Domain | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gayer-Anderson_Museum,_Cairo_09.jpg)                                                                                        |
| `works/shobak-01.jpg`      | Bashar Tabbah       | CC BY-SA 4.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Qasr_Azraq.jpg)                                                                                                             |
| `works/shobak-02.jpg`      | Bashar Tabbah       | CC BY-SA 4.0  | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Qasr_Azraq_(Outer_View).jpg>)                                                                                              |
| `works/shobak-03.jpg`      | Daniel Case         | CC BY-SA 3.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Qasr_Kharana,_Jordan.jpg)                                                                                                   |
| `works/southbank-01.jpg`   | Austriantraveler    | CC BY-SA 3.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bregenz_KUB_interior.jpg)                                                                                                   |
| `works/southbank-02.jpg`   | Denkmaldoktor       | CC BY-SA 4.0  | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Treppe_im_Kolumba_von_Peter_Zumthor.jpg)                                                                                    |
| `works/southbank-03.jpg`   | seier+seier         | CC BY 2.0     | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Kolumba_museum,_peter_zumthor_1997-2007_(3457230236).jpg>)                                                                 |

---

## Need a Similar Build?

Need a production EN/AR RTL web app, fast Next.js or Astro rebuild, or custom SaaS dashboard?

- **Portfolio & Case Studies:** [hayder000.com](https://hayder000.com)
- **Direct Email:** [hello@hayder000.com](mailto:hello@hayder000.com)
- **Built by:** Hayder Abu AlHummos (`Hayder000`)
