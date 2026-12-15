# STV Pile Foundation — Production Finalization & Security Changelog (`v12`, `2026-12-15`)

## Backup
- Backed up pre-finalization site to `stv_pile/stv_redesign_final_backup`.

## Part 1: Error Pages & Asset Fallback
- **`404.html`**: Redesigned using the shared Apple Light navbar/footer, CSS/SVG pile-driving illustration, root-absolute paths (`/assets/...`, `/`, `/about.html`, `/service.html`, `/project.html`, `/contact.html`) for arbitrary missing URL depths (`/a/b/c`), action buttons, tel & WhatsApp links, and `<meta name="robots" content="noindex, follow">`.
- **`offline.html`**: Created friendly Apple Light offline fallback page (`noindex, follow`) with retry button wired in `script.js` and direct phone link (`+91 98844 43705`).
- **Global JS Asset Fallback (`assets/js/script.js` -> `script.min.js?v=12`)**: Added capturing `error` handler for broken `<img>` loads to display a zero-CLS inline SVG placeholder (`.img-fallback`).

## Part 2: First-Visit Session Preloader & Page Progress Bar
- Added critical inline CSS & ~18-line boot script in `<head>` across all 7 HTML files (`html.js.show-preloader`) + `<div id="stv-preloader" aria-hidden="true">` showing STV logo + thin amber progress bar.
- Runs only once per session (`sessionStorage` with `try/catch`), skipped on internal navigation, `prefers-reduced-motion`, and JS-disabled (`html.no-js`). Hides at `<= 700ms` after ready with a `2.5s` hard timeout and removes itself from DOM cleanly. Added lightweight `#stv-top-progress` bar on internal navigation clicks.

## Part 3: Security Hardening & Self-Hosting (`firebase.json`, `contact.html`, `.well-known/security.txt`)
- Self-hosted `three@0.160.0` (`assets/vendor/three.module.min.js`) and variable `Inter` Latin `.woff2` (`assets/fonts/inter-var-latin.woff2`); removed external Google Fonts and jsDelivr runtime dependencies.
- Removed all inline `style="..."` attributes across all HTML files and enforced strict SHA-256 CSP in `firebase.json` (zero `'unsafe-inline'`, zero `'unsafe-eval'`), HSTS preload (`63072000`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, and `CORP: same-origin` on `/assets/**`.
- Added `rel="noopener noreferrer"` on all `target="_blank"` links and hardened `#contactForm` (`maxlength` caps `80/24/120/1000`, validation with accessible error alert, `textContent` only).
- Updated `firebase.json` `ignore` rules to exclude dev/backup/markdown/report files while preserving `/.well-known/security.txt` (`Expires: 2027-12-15T00:00:00.000Z`).

## Part 4 & 5: PWA, Icons, `sitemap.xml` & Copyright Update
- Generated `favicon.ico`, `assets/images/icons/icon.svg`, `icon-192-maskable.png`, `icon-512-maskable.png`; added light/dark `<meta name="theme-color">`; updated `site.webmanifest` (`start_url: "/"`, `scope: "/"`, maskable icons, shortcuts).
- Added `/sw.js` (`stv-pile-v12`, `Cache-Control: no-cache, no-store, must-revalidate`, network-first HTML with `/offline.html` fallback, stale-while-revalidate `/assets/**`, HTTPS/localhost `window.load` registration).
- Updated `sitemap.xml` `<lastmod>` to `2026-12-15` and updated footer copyright year to `© 2026` on all 7 HTML pages.

## Deliverables Added
- `DEPLOY_CHECKLIST.md`, `SECURITY_REPORT.md`, `AUDIT_REPORT.md`, `/qa-screenshots/final/` (`preloader-*`, `404-*`, `offline-*`).

---

# STV Pile Foundation — v6 Unified Responsive Layout Changelog

## Shared Layout System (`assets/css/style.css` & `assets/css/style.min.css?v=6`)
- **Backup**: Previous v5 folder backed up to `stv_redesign_v5_backup`.
- **Unified Container**:
  - `.container { width: min(100% - 2 * var(--gutter), var(--container-max)); margin-inline: auto; }` with `--container-max: 1240px`, `--gutter: clamp(16px, 4vw, 40px)`, and `env(safe-area-inset-left/right)` support.
  - Image-heavy Portfolio grid (`.projects-section-wide`) expands to `--container-wide: 1320px` and the Home Hero stage expands to `--container-hero: 1360px` at `>= 1440px`.
  - Added `scrollbar-gutter: stable;` on `html` so Windows scrollbars never cause layout shift.
  - Added a subtle radial wash + `48px` architectural grid pattern on `.section-alt` / `.section-dark` so `1920px` and `2560px` wide monitors look intentionally composed rather than blank.
- **Spacing & Calm Type Scale**:
  - `--section-pad-y: clamp(56px, 8vw, 120px)`, `--grid-gap: clamp(16px, 2vw, 32px)`, `--card-pad: clamp(16px, 2vw, 28px)`.
  - `--fs-h1: clamp(2rem, 3vw + 1rem, 3rem)`, `--fs-h2: clamp(1.75rem, 2.2vw + 1rem, 2.5rem)`, `--fs-h3: clamp(1.125rem, 0.5vw + 1rem, 1.375rem)`, `--fs-body: clamp(1rem, 0.25vw + 0.95rem, 1.125rem)` with `text-wrap: balance` on headings.
- **Interaction & Touch Polish**:
  - Scoped hover transforms/elevation inside `@media (hover: hover) and (pointer: fine)` with `:active` tap feedback on touch devices.
  - All buttons, nav links, filter tabs, and footer links meet `>= 44px` tap targets; floating Call Now & WhatsApp controls use `48x48px` circles on mobile (`<= 768px`) with safe-area offsets.

## Project Page & Cross-Page Fixes
- **`project.html`**:
  - `.projects-grid` flows cleanly: `1` column `< 640px`, `2` columns `>= 640px`, `3` columns `>= 1024px`, equal card heights, `aspect-ratio: 4 / 3` `object-fit: cover` images, left-aligned body with 3-line description clamp (full text preserved in HTML), and bottom-aligned location tags.
  - Centered `.project-filters` (`>= 44px` pill buttons) under the centered Portfolio heading.
  - `.region-grid` uses centered wrapping flex on tablet/small desktop and `5` equal columns (`repeat(5, minmax(0, 1fr))`) at `>= 1280px` so all 5 South Indian states sit in one balanced row.
- **Stats Row (`index.html`, `about.html`, `contact.html`)**: `2x2` grid on mobile (`< 768px`), single row of `4` on desktop (`>= 768px`).
- **All Pages (`index.html`, `about.html`, `service.html`, `project.html`, `contact.html`, `404.html`)**: Updated to `style.min.css?v=6` and `script.min.js?v=6` with identical navbar, banner, section, and footer alignment.

## QA Verification (`/qa-screenshots/layout/`)
- **Viewports Tested via CDP**: `320px`, `360px`, `390px`, `768px`, `1024px`, `1366px`, `1440px`, `1920px`, and `2560px` across all 6 pages (54 viewport checks + scrolled project grid views saved in `qa-screenshots/layout/`).
- **Results**:
  - `overflow=False` (`scrollWidth <= innerWidth`) across all 54 checks.
  - `navLeft == footLeft` exact pixel match across every page and breakpoint (`16px` mobile, `30px` at `768px`, `40px` at `1024px`, `56px` at `1366px`, `93px` at `1440px`, `333px` at `1920px`, `653px` at `2560px`).
  - `brokenImgs=0` across all 54 checks; `body >= 16px` on mobile; `h1` `32px–48px`.
  - **Visible Text Diff**: `text_match=True` across all 6 pages vs `stv_redesign_backup`.
- *(Note: Lighthouse CLI is not installed locally; run `npx lighthouse http://localhost:3000 --preset=perf` alongside `npx serve .` locally to capture live Lighthouse mobile & desktop scores.)*

## Local Preview & Deployment
- **Preview locally**:
  ```powershell
  cd "stv_pile\stv_redesign"
  npx serve .
  ```
- **Deploy later** (not run):
  ```powershell
  firebase deploy
  ```


---

## v7 — "Our Clients" Two-Row Apple-Level Logo Wall (`index.html`, `about.html`, `project.html`)
- **Backup**: Previous v6 folder backed up to `stv_redesign_v6_backup`.
- **Shared Component (`assets/css/style.css` / `style.min.css?v=7`, `assets/js/script.js` / `script.min.js?v=7`)**:
  - Replaced the single-row client strip with a full-bleed two-row counter-scrolling marquee (`Row 1` moving left at `52s`, `Row 2` moving right at `56s` staggered with `-18s` delay; `68s` / `72s` on mobile) over a soft `#ffffff` to `#f5f5f7` gradient with a subtle amber radial glow behind `"Our Clients"`.
  - Split the 22 clients evenly in exact original order (`1–11` in Row 1, `12–22` in Row 2) using semantic `<section aria-labelledby="clients-heading">`, `<ul>`, and `<li>` elements.
  - Normalized every tile to identical dimensions (`220x120px` desktop, `170x104px` mobile, `20px` radius, `1px` hairline border, soft layered shadow) with a `140x48px` (`120x42px` mobile) centered logo area (`object-fit: contain`), default grayscale (`opacity: 0.75`), full-color hover/focus reveal, `-6px` lift, amber top border glow, and `perspective(800px)` 3D cursor tilt (`max 5deg`) on fine-pointer devices.
  - Converted `srm-university.svg` (`172 KB`) to `assets/images/clients/srm-university.webp` (`9.4 KB`) so all 14 official client logo files are under `15 KB`.
  - Styled the 8 clients without a downloadable official logo as clean typographic wordmark tiles showing the client name once in the logo slot above its location.
  - **Accessibility & Fallbacks**: Clones marquee items via JS with `aria-hidden="true"`, `tabindex="-1"`, and `role="presentation"`; pauses animation on `:hover` and `:focus-within`; renders a clean 22-tile static responsive grid (`auto-fill, minmax(160px, 1fr)`) when `prefers-reduced-motion: reduce` is enabled or JavaScript is disabled.
- **QA (`qa-screenshots/clients/`)**:
  - Verified identical rendering across `index.html`, `about.html`, and `project.html` at `360px`, `768px`, `1024px`, `1440px`, and `1920px` (`ovf=False`, `tiles=22`, `sizes=['170x104']` mobile / `['220x120']` desktop, `brk=0`), plus `text_match=True` vs `stv_redesign_backup`.


---

## v8 — Full Image Optimization, Client Logos Integration & Asset Cleanup
- **Backup**: Full original `assets/images/` backed up to `assets_backup/images_original/`; removed duplicates and unused files archived in `assets_backup/removed/` (both excluded from deployment in `firebase.json`).
- **Uploaded Client Logos Integrated (`assets/images/clients/`)**:
  - Added `vasantham-residential.webp` (`122x96`, `7.8 KB`), `abirami-engg.webp` (`81x96`, `5.9 KB`), and `bgr-energy.webp` (`84x96`, `6.9 KB`) on `index.html`, `about.html`, and `project.html`. Updated `CLIENT_LOGOS_SOURCES.md` and `MISSING_LOGOS.md`.
- **Responsive AVIF + WebP & Duplicate Cleanup (`IMAGE_AUDIT.md`, `scripts/optimize-images.mjs`)**:
  - Removed exact SHA-256 duplicates (`site_piling3.*`, `site_piling4.*`), perceptual near-duplicate (`img3.*`), and unused assets (`crane.*`, `img1.*`, `imgg3.*`, `photo1.webp`).
  - Renamed kept photos to SEO-friendly lowercase hyphenated slugs and generated responsive `480`, `768`, `1024/1200`, and `1920` (hero) AVIF + WebP variants wrapped in `<picture>` with explicit `width`/`height`, `sizes`, `decoding="async"`, `loading="lazy"` below the fold, and `fetchpriority="high"` + `<link rel="preload">` on the LCP hero image.
  - Replaced `logo.png` with `stv-logo.webp` (`360x422`, `12.7 KB`), generated `favicon-32x32.png` (`1.7 KB`), `apple-touch-icon.png` (`20.9 KB`), `icon-192.png` (`23.2 KB`), `icon-512.png` (`124.0 KB`), and `og-share.jpg` (`1200x630`, `100.2 KB`), and updated `site.webmanifest` and `<head>` meta tags.
- **Verification (`qa-screenshots/images/`)**:
  - Crawled all 6 pages and `site.webmanifest`: `83` unique local assets verified, `0` 404s, `text_match=True` across all 6 pages vs `stv_redesign_backup`, `ovf=False`, `brk=0`.
  - Mobile (`360px`) total image transfer weights: `index.html` **103 KB**, `about.html` **90 KB**, `service.html` **41 KB**, `project.html` **221 KB**, `contact.html` **20 KB**.
