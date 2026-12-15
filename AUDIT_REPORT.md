# Pre-Deployment Production Audit Report — STV Pile Foundation (`https://stvpile.in`)

**Audit Date:** 2026-12-15
**Backup Created:** `stv_pile/stv_redesign_final_backup`
**Deployment Status:** Prepared and verified locally; **not deployed** (`firebase deploy` not run).

---

## 1. Issues Found & Fixed During Audit

| Category | Finding | Fix Applied | Verification |
| --- | --- | --- | --- |
| **Security Headers & Local Testing** | `firebase.json` lacked CSP, HSTS, `X-Frame-Options`, `Permissions-Policy`, `COOP`, Asset `CORP`, `/sw.js` `no-cache`, and used glob patterns impacted by Windows `superstatic` normalization; `"**/.*"` would block `.well-known/security.txt`. | Added full security header suite using RE2 `regex` matchers; replaced `"**/.*"` with explicit hidden exclusions (`.git/**`, `.idea/**`, `.agents/**`, `.firebase/**`, etc.) so `.well-known/security.txt` deploys cleanly. | Verified via `firebase emulators:start --only hosting` across 22 routes and deploy glob audit (`56` deployable files). |
| **Inline Styles & Scripts (CSP)** | 7 HTML files contained inline `style="..."` attributes and `<head>` `no-js` scripts; external Google Fonts preconnects existed; `three.module.min.js` loaded from jsDelivr. | Extracted all inline `style="..."` into `style.css`; self-hosted `Inter` Latin `.woff2` (48 KB) and `three@0.160.0` (`assets/vendor/three.module.min.js`); hashed critical `<head>` preloader CSS & boot JS via exact SHA-256 CSP hashes. Zero `'unsafe-inline'`, zero `'unsafe-eval'`. | Zero CSP or JS console errors across all 7 pages in Chromium CDP audit. |
| **Error & Offline Experience** | `404.html` used basic centered box with inline styles and relative `./` links (failing on nested missing URLs `/a/b/c`); `offline.html` and Service Worker did not exist. | Rebuilt `404.html` with shared Apple Light navbar/footer, CSS/SVG pile-driving animation, root-absolute `/assets/...` links, `noindex, follow`; added `offline.html` and `/sw.js`; added capturing JS fallback for failed images (`.img-fallback` SVG placeholder). | Tested `/does-not-exist` and `/a/b/c` (HTTP `404`, styled cards); tested true offline mode after SW activation (served `offline.html` with `h1=You Are Offline`). |
| **PWA & Icon Completeness** | Missing `favicon.ico`, scalable SVG icon, and Android adaptive `maskable` icons; `site.webmanifest` used `./` and lacked `scope` and `shortcuts`. | Generated `favicon.ico` (16/32/48px), `icon.svg`, `icon-192-maskable.png`, `icon-512-maskable.png`; added `theme-color` (light/dark); updated `site.webmanifest` (`start_url: "/"`, `scope: "/"`, maskable icons, Quote/Contact shortcuts). | All icon/manifest assets verified HTTP `200`; `site.webmanifest` JSON validated. |
| **Contact Form & Link Safety** | Contact form lacked field length limits and visible validation errors; `target="_blank"` WhatsApp links missed `noreferrer`. | Added `maxlength` constraints (`80`, `24`, `120`, `1000`), validation with accessible `.is-error` / `role="alert"` / `aria-invalid`, zero `innerHTML`; added `rel="noopener noreferrer"` to all external links. | Verified error alert state on invalid submit and `maxlengths=80/1000` via CDP. |
| **Copyright Year** | Footer copyright displayed `© 2025`. | Updated all 7 HTML pages to `© 2026 STV Pile Foundation. All rights reserved.` | Verified across all 7 HTML files. |

---

## 2. Verification Results Observed (`firebase emulators:start` + Chrome CDP)

### Core Web Vitals & Viewport Overflow (Local Emulator, Chrome CDP)
| Page | Broken Imgs | FCP (ms) | LCP (ms) | CLS | Overflow (`360–1920px`) |
| --- | --- | --- | --- | --- | --- |
| `/` (`index.html`) | 0 | 64 | 64 | 0 | `False` across all 7 widths |
| `/about.html` | 0 | 48 | 48 | 0 | `False` across all 7 widths |
| `/service.html` | 0 | 36 | 72 | 0 | `False` across all 7 widths |
| `/project.html` | 0 | 64 | 64 | 0 | `False` across all 7 widths |
| `/contact.html` | 0 | 76 | 76 | 0 | `False` across all 7 widths |
| `/404.html` | 0 | 36 | 36 | 0 | `False` across all 7 widths |
| `/offline.html` | 0 | 36 | 36 | 0 | `False` across all 7 widths |

*(Viewports tested on every page: `360x800`, `390x844`, `412x915`, `768x1024`, `1366x768`, `1440x900`, `1920x1080`. Slow 3G emulated check on `/` completed ready state cleanly with zero console errors or failed asset requests.)*

### Preloader, Accessibility & Resilience Checks
- **First-Visit Session Preloader:** Verified `#stv-preloader` displays (`display: flex; opacity: 1`) on fresh session load, fades and removes itself cleanly from DOM within `< 1.3s`, and does **not** render (`show-preloader = False`) on subsequent page navigations, with `prefers-reduced-motion: reduce`, or with JavaScript disabled (`html.no-js`, `#stv-preloader display: none`, `h1 opacity: 1`).
- **Offline & Service Worker (`/sw.js`):** Registered on HTTPS/localhost after `window.load`; confirmed `/offline.html` cached in `stv-pile-v12`; confirmed navigating to an uncached URL while offline cleanly renders `Offline | STV Pile Foundation`.
- **Visible Text Diff vs Backup:** Exact match (`True`) across `index.html`, `about.html`, `service.html`, `project.html`, `contact.html`, with the sole intended change `© 2025` -> `© 2026`.
- **SEO & Metadata:** Verified valid JSON-LD (`LocalBusiness`, `FAQPage`, `Service`, `BreadcrumbList`) on all pages, valid `sitemap.xml` (`lastmod: 2026-12-15`, excluding `404.html` & `offline.html`), valid `robots.txt`, unique IDs, `alt` attributes on all images, and `noindex, follow` on `404.html` and `offline.html`.

### Lighthouse Note
`lighthouse` CLI is not installed globally in this local Windows environment (only `firebase-tools@15.26.0` is installed). Local Chrome CDP metrics confirm `CLS = 0`, fast local `FCP`/`LCP <= 76ms`, zero console/CSP errors, zero failed network requests, zero duplicate IDs, and semantic landmark structure. Run formal mobile/desktop Lighthouse scoring right after preview deployment via:
```powershell
npx lighthouse https://stvpile.in/ --view
```
or via Chrome DevTools -> Lighthouse / PageSpeed Insights on the Firebase Hosting preview channel URL.

---

## 3. Privacy & Storage Disclosure
- **Cookies:** None set by the application.
- **Browser Storage (`sessionStorage`):** Stores one key (`stv_visited = "1"`) wrapped in `try/catch` strictly to limit the loading screen to once per browser session. No PII, tracking IDs, or cross-site identifiers are stored.
- **Service Worker Cache (`CacheStorage`):** Stores static shell HTML and `/assets/**` locally under `stv-pile-v12` for offline fallback.

### Optional Future Analytics (GA4) Note
No analytics scripts are currently loaded. If you decide to add Google Analytics 4 later, note that:
1. You will need to update `Content-Security-Policy` in `firebase.json` to allow `https://www.googletagmanager.com` (`script-src`) and `https://www.google-analytics.com` (`connect-src`, `img-src`), and load GA4 asynchronously after user consent if GDPR/DPDP compliance is required:
   ```html
   <!-- Optional GA4 Placeholder (requires CSP update + cookie consent banner if enabled)
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   -->
   ```

---

## 4. Items Ready for User Review / Decision
1. **Preview Screenshots:** Inspect `/qa-screenshots/final/` (`preloader-desktop.png`, `preloader-mobile.png`, `404-desktop.png`, `404-mobile.png`, `offline-desktop.png`, `offline-mobile.png`). *(Note: locally in headless Chrome `preloader-desktop.png` completes load and fades quickly over the hero stage, while `preloader-mobile.png` captures the solid preloader overlay directly.)*
2. **Custom Domain & Preview Deploy:** Follow `DEPLOY_CHECKLIST.md` to test on `firebase hosting:channel:deploy preview` and confirm `www.stvpile.in` -> `stvpile.in` 301 redirect in Firebase Console.
