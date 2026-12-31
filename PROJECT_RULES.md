# InfiniteSol Website — Project Rules & Design Standards

This document captures all agreed design, content, animation, SEO, and engineering rules for `c:\Project\infinitesol.co`. Follow these rules on every future edit and new page.

---

## 1. Brand Identity & Logo
- **Original logo only:** Always render `public/assets/infinitesol_logo.png` untouched (exact gray `infinite` + cyan symbol/`sol`). Never recolor, invert, re-tint, or apply CSS filters to it.
- **Instant paint:** Keep the logo preloaded in `src/app/layout.tsx` (`fetchPriority="high"`) and rendered with `loading="eager"` and `decoding="sync"`.

## 2. Typography
- **Original repo fonts:** Keep `Space Grotesk` (display, 300–700), `Plus Jakarta Sans` (body, 200–800), and `JetBrains Mono Variable` (eyebrows, HUD labels, telemetry, button text).
- **No italics:** Do not use `italic` or `<em>` styling anywhere on the homepage. Keep headings upright across all subpages for visual consistency.
- **Homepage headline scale:** Hero `<h1>` (`clamp(2.2rem,9.2vw,3.1rem)` mobile / `clamp(2.25rem,3.8vw,3.45rem)` desktop), chapters `<h2>` (`clamp(2.05rem,8.4vw,2.75rem)` mobile / `clamp(2rem,3.4vw,3rem)` desktop), body `16px` mobile / `15.5px` desktop, right tagline `clamp(1.35rem,2.05vw,1.9rem)`.

## 3. Color System & Dark-to-Light Structure
- **Dark orbital zone:** Charcoal-slate monochrome (`#0a0c10` / `#050608`), crisp silver-white (`#f2f4f8` / `#bfe8fa`), and InfiniteSol cyan accent (`#0097d9` / `#5cc8f5`).
- **Light sunlit orbital dock (`#light-dock`):** Continuous ice-white canvas (`#f3f6fa → #ffffff → #edf2f7`) with an 84px subtle telemetry grid, concentric rotating SVG orbital rings (`transform-box: view-box; transform-origin: 600px 450px` so rings rotate without wobble), pulsing cyan relay dots, dark `#0a0c10` / `slate-600` ink, and `#007eb5` / `#0097d9` accents.
  - **Homepage (`/`):** Light theme runs continuously from **AI-Native Software Delivery** → **AI-driven development** → **Engineering Capabilities** → **Enterprise Integrations** → **Start with the work** CTA right up until the dark lunar **Footer**.
  - **Subpages (`/careers`, `/industries`, `/services`, `/hire-developers`, `/about`, `/why-choose-infinitesol`, `/contact`, `/privacy-policy`, `/terms-conditions`):** Only the **top hero section** is dark; everything beneath it up until the dark **Footer** uses `#light-dock`.
- **Consistent eyebrow & heading accent tokens (strict rule):**
  - **Light dock (`#light-dock`):** Every section eyebrow must use `text-[#007eb5]` with a `h-[1px] w-8 bg-[#0097d9]` hairline rule. Every two-tone section heading must use lead text `text-[#0a0c10]` and accent tail phrase `not-italic text-[#0082bd]` — **never** muted gray (`text-slate-500` / `bg-slate-400`) or arbitrary blue shades (`#0b66e4`, `text-prism`). Single-tone catalog group headings (`HubPageTemplate`) stay solid `text-[#0a0c10]`.
  - **Dark zones (orbital hero, subpage heroes, modals, footer):** Eyebrows and cyan highlights use `text-[#5cc8f5]`; secondary hero headline lines use `text-[#bfe8fa]`.
  - **Brand text tint (titles only):** Tint `Sol` / `SOL` inside `InfiniteSol` / `INFINITESOL` in `#0097d9` **only** in the logo, hero wordmark, and page/section heading titles (`h1`, `h2`, `CipherText` titles, and `BrandText` inside headings) — **never** in body paragraphs, FAQs, buttons, card descriptions, nav links, or copyright text.
- **Sharp architectural style:** Use crisp `1px` hairline borders, `+` corner registration marks, and sharp-cornered primary/secondary buttons (`rounded-none`) inside `#light-dock`, closing CTAs, and the footer. Avoid bubbly rounded cards or fuzzy white blob glows.
- **Footer:** Compact Orbita-inspired dark monochrome layout with full-bleed `orbit-06-global.jpg` (`absolute inset-0`), strong vertical dark scrim (`0.92 → 0.78 → 0.48`), sharp dual CTAs, high-contrast links (`text-slate-100` / `text-slate-200`), and zero dead bottom gap.

## 4. Header / Navbar
- **Always transparent:** `<header>` must always be `bg-transparent` — never apply a background color, blur bar, or bottom border strip on any route or scroll position.
- **Adaptive pill polarity:** Keep floating controls (`Mail`, `Let's Talk`, `Menu`) legible by flipping polarity automatically (`dark` pills over `#light-dock`, `light` pills over dark orbital plates, heroes, and footer). Sync the switch threshold (`r.top < vh * 0.62`) with the daylight morph veil.
- **Stacking & close behavior:** Keep `<header>` at `z-[75]` (above menu overlay `z-[70]`, below `DetailDrawer` `z-[80]` and `BriefModal` `z-[85]`). Menu must always close via the `CLOSE` button, `Escape` key, navigation links, and `LET'S TALK`.

## 5. Custom Cursor
- **`MagneticCursor.tsx`** must adapt dynamically on both `pointermove` and `scroll`:
  - Over `#light-dock` (with no dark modal/drawer open): dark `#0a0c10` ring, dot, and label with cyan highlight.
  - Over dark sections, footer, and modals: white ring, dot, and label.
- Only trigger React state updates when visibility or surface polarity actually changes.

## 6. Imagery, Backgrounds & Ambient WebGL
- **Keep the 6 orbital plates (`orbit-01..06*.jpg`):** Do not replace them with drawn/wireframe scenes, `tech-*.jpg`, alien 3D geometry, or 3D rockets. Adapt text copy to fit the imagery instead.
- **Natural lighting only:** Plate 01 uses self-masked real-pixel halation bloom (`mix-blend-mode: screen` on overlaid copies). Do not use artificial cyan CSS cones, polygon light beams, or pasted sticker overlays.
- **Circular bokeh dust only:** `OrbitDustOverlay.tsx` renders smooth circular GLSL bokeh stardust motes (`discard` outside radius `0.5`). No square particles, floating rocks, or 3D models.
- **Dark-to-light transition:** Use the seamless **full-viewport Daylight Morph** (`SolarHorizonTransition.tsx`, fixed scroll-scrubbed opacity veil over transparent `#light-dock`). Do not reintroduce flat gradient strip transitions, SVG arcs, cartoon sparkles, or cut-out comet overlays.

## 7. Scroll, Animation & Anti-Flicker Standards
- **Always load from top on refresh:** Use `ScrollToTopOnLoad.tsx` (`history.scrollRestoration = 'manual'`) plus `Lenis` + `scrollTelemetry` reset when there is no URL hash (preserve explicit hash links like `/#integrations` and `#open-roles`).
- **No top progress bar:** Keep the fixed top horizontal scroll progress bar removed.
- **Anti-flicker invariants:**
  - All 6 orbital plates stay `loading="eager"`, `decoding="sync"`, permanently GPU-resident (`opacity` only, no `visibility: hidden` texture teardown), with monotonic stacking (`zIndex: i + 1`) — never swap `z-index` mid-crossfade.
  - Match scroll lerp damping (`0.14`) between `LusionStageHUD.tsx` and `OrbitScrollWorldHost.tsx`.
  - Never combine `preserve-3d` + dynamic `rotateX`/`rotateY` + toggling `filter: blur()` over `backdrop-blur` buttons.
  - Use flat GPU `translate3d` (no fractional `scale` shimmer on text), `text-shadow` instead of `filter: drop-shadow` on moving HUD text, non-overlapping chapter fade windows (`0.44`), and solid/semi-opaque pills inside animated stage layers.
  - Use hysteresis (`Math.abs(smoothScaled - lastActive) > 0.58`) for `activeWorld` switching so chapter seams never bounce `CipherText`.
- **`CipherText` layout stability:** Always lock the final text box using an invisible spacer (`aria-hidden`) with an `absolute inset-0` overlay, width-balanced glyph pool, and explicit stacked `block` headline lines so proportional fonts never re-wrap or bounce vertically during decode.

## 8. Preloader
- **Spacecraft boot UI (`INFINITESOL // FLIGHT-OS 2.6`):** Keep it snappy at **`1.8s` duration + `0.22s` hold (`~2.0s` total)** with `Skip Boot →`, `prefers-reduced-motion` bypass, and timer cleanup on unmount.
- **Synced hero reveal:**
  - `.hero-entry-bloom` delay (`2.05s`) fires right as the split-airlock shutter opens.
  - Pass `active={activeWorld === idx && preloaderDone}` (via `useSceneStore`) so hero `CipherText` decryption starts when the preloader opens instead of finishing behind the shutter.

## 9. Content Truthfulness & Tooling Cost
- **Real InfiniteSol facts only:** Pull all copy strictly from `E:\InfiniteSol\infinitesol.co` / `src/data/extracted-pages.json` plus user-confirmed updates: founded 2015; Founders **Maharaja Vignesh** (CEO and Co-Founder) and **Saranraj** (CTO and Co-Founder); **ONLY 3 offices**: India — Coimbatore (`No. 5, Arumuga Goundanur, Coimbatore – 641010, Tamil Nadu`, `+91 88071 86799`) & Bangalore (`10th floor, Raheja Towers, MG Road, Bangalore 560001 Karnataka`, `+91 9606017002`), and UAE — Abu Dhabi (`Al Yasat Tower, Abu Dhabi, UAE`, `+971 56 907 1180`); `info@infinitesol.co`; LinkedIn `company/infinitesol`; Facebook `infinitesolindia`; 4 open roles. Never fabricate client logos, metrics, testimonials, operating hours, or salaries.
- **Clean extracted strings:** Pass reference content through `cleanCopy()` in `src/lib/pages.ts` to fix merged HTML-extract spacing issues (`Around your project`, `Chapter 01Share`, `devOps`, etc.).
- **Free (\$0) solutions only:** Do not require paid third-party CLI services (e.g. Monid, Higgsfield) unless explicitly requested.

## 10. SEO, GEO, AEO & Multi-Page Architecture
- **Pre-production toggle (`NEXT_PUBLIC_ALLOW_INDEXING`):** SEO, GEO, and AEO indexing signals stay **disabled by default** (`IS_SEO_ENABLED = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'` in `src/lib/utils.ts`, `.env.local` set to `false`): `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex`, `robots.txt` disallows `*` and AI crawlers, `sitemap.xml` returns `[]`, `/llms.txt` & `/llms-full.txt` return `404`, and GEO meta tags / alternate links / JSON-LD scripts are suppressed. **When moving to production, set `NEXT_PUBLIC_ALLOW_INDEXING=true`** to re-enable everything cleanly in one switch.
- **59 static routes:**
  - `/` (homepage)
  - `/industries` + `/industries/[slug]` (6 sectors)
  - `/services` + `/services/[slug]` (16 core services + 23 `hire-*` specialist pages + 5 Modern AI Engineering pages)
  - `/hire-developers` (specialist hub)
  - `/about`, `/why-choose-infinitesol`, `/careers`, `/contact`, `/privacy-policy`, `/terms-conditions`
- **SEO & social parity:** Every route must define unique `<title>`, meta description, canonical URL, OpenGraph, Twitter card, inclusion in `src/app/sitemap.ts`, and `WebPage` / `CollectionPage` + `BreadcrumbList` JSON-LD (plus `ItemList` on hubs and `Service` on service/industry pages). Keep visible breadcrumbs hidden on subpages while retaining `BreadcrumbList` JSON-LD.
- **GEO (Generative Engine + Geographic Signals):**
  - Keep `src/app/llms.txt/route.ts` and `src/app/llms-full.txt/route.ts` (`force-static`) auto-generated from real data and linked via `<link rel="alternate" type="text/plain">` in `layout.tsx`.
  - Explicitly permit AI search/retrieval crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Amazonbot`, `Meta-ExternalAgent`) in `src/app/robots.ts` when `NEXT_PUBLIC_ALLOW_INDEXING !== 'false'`.
  - Maintain entity-linked `@id` schema in `JsonLd.tsx`: `Organization` (`knowsAbout`, `areaServed`, `contactPoint`, `hasOfferCatalog`, `founder`), `#office-coimbatore`, `#office-bangalore`, & `#office-abu-dhabi` `ProfessionalService` records (exact addresses, no fabricated coordinates/hours/ratings), and `WebSite`.
  - Keep truthful `geo.region` (`AE-DU; IN-TN`) and `geo.placename` meta tags plus `src/app/manifest.ts`.
- **AEO (Answer Engine Optimization):**
  - **Single source of truth for FAQs:** Never emit duplicate/boilerplate `FAQPage` schema sitewide or schema-only hidden answers. Homepage `FAQPage` JSON-LD in `src/app/page.tsx` and the visible `#faq` accordion in `StackCTASection.tsx` both read from `HOME_FAQS`. Subpages emit `FAQPage` only from their own visible Q&A sections.
  - Include `inLanguage: 'en'` and `SpeakableSpecification` (`speakable`) pointing to real hero/summary/question selectors on `WebPage` / `CollectionPage` schemas.
- **Mandatory checklist whenever a new page is created:**
  1. **SEO metadata:** Define unique `title`, concise `description`, `alternates.canonical`, `openGraph`, and `twitter` (`summary_large_image`) in the route's `page.tsx`.
  2. **Structured data (JSON-LD):** Emit `WebPage` (or `CollectionPage` with `ItemList`), `inLanguage: 'en'`, `speakable`, `BreadcrumbList`, and `Service` (when service/industry-related) via `EditorialPageTemplate` / `HubPageTemplate` or directly in the route. Keep visible breadcrumbs hidden.
  3. **GEO content & discovery:** Register the route in `src/app/sitemap.ts`, include it in `src/app/llms.txt/route.ts` and `src/app/llms-full.txt/route.ts` (automatically included if placed in `AI_SERVICE_PAGES` / `extracted-pages.json`, otherwise add explicitly), and keep `JsonLd.tsx` (`hasOfferCatalog` / `knowsAbout`) updated for new flagship capabilities.
  4. **AEO content:** Write concise, direct-answer opening copy (`h1` + hero lead paragraph) and visible Q&A entries whenever adding a new page so `FAQPage` JSON-LD strictly matches visible text — zero hidden or fabricated claims.
  5. **Media & brand rules:** Use a matching bespoke/assigned space hero plate with descriptive `alt` text on non-decorative images, follow light-dock cyan tokens (`#007eb5` / `#0097d9` / `#0082bd`), tint `Sol`/`SOL` cyan via `BrandText` **only in heading titles** (not body copy, FAQs, buttons, or nav links), and link the page from relevant hubs/menu/footer.
- **Homepage scope:** Keep Careers and long-form service/industry details on their dedicated SEO pages rather than crowding the homepage.

## 11. Local Dev, LAN Access & Verification
- **Wi-Fi / mobile testing:** Include your real Wi-Fi IPv4 (`192.168.1.8`) in `next.config.ts` `allowedDevOrigins` (not the WSL virtual adapter `172.29.128.1`). Run `npm run dev -- -H 0.0.0.0` when testing from another device on the same Wi-Fi.
- **Do not kill/restart port `3000`:** Never stop or restart the user's running server on port `3000` without asking.
- **Safe verification while `dev` is running:** Run `tsc --noEmit` instead of `next build` while `next dev` is live (running `next build` overwrites `.next` and can leave `dev` serving stale chunks / frozen preloader at `000%`). Run `npm run build` after stopping `dev` to verify full static generation.
