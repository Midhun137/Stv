# Security Hardening Report — STV Pile Foundation (`https://stvpile.in`)

## 1. HTTP Security & Caching Headers (`firebase.json`)
Verified locally against the Firebase Hosting Emulator (`http://127.0.0.1:5000`):

| Scope | Header | Value |
| --- | --- | --- |
| All routes (`regex: ".*"`) | `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'sha256-BYYWaWYXDQtUo5jB+wu5396DnfIto34pxg1rDg8OjrE='; style-src 'self' 'sha256-JdmZHRwPpQayGPHuvF5euvBeloz5EIbEX5pZBK9Dz7w='; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' https://wa.me https://api.whatsapp.com; frame-ancestors 'none'; upgrade-insecure-requests` |
| All routes | `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| All routes | `X-Content-Type-Options` | `nosniff` |
| All routes | `X-Frame-Options` | `DENY` |
| All routes | `Referrer-Policy` | `strict-origin-when-cross-origin` |
| All routes | `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()` |
| All routes | `Cross-Origin-Opener-Policy` | `same-origin` |
| `/assets/**` | `Cache-Control` | `public, max-age=31536000, immutable` |
| `/assets/**` | `Cross-Origin-Resource-Policy` | `same-origin` |
| HTML & `/` | `Cache-Control` | `public, max-age=3600, must-revalidate` |
| `/sw.js` | `Cache-Control` | `no-cache, no-store, must-revalidate` |
| `/.well-known/security.txt` | `Content-Type` / `Cache-Control` | `text/plain; charset=utf-8` / `public, max-age=3600` |

> **Implementation note on RE2 `regex` header matchers in `firebase.json`:** Firebase Hosting supports `source`, `glob`, and `regex`. Using RE2 `regex` rules ensures identical header evaluation on both Linux Firebase Hosting CDN nodes (`/`) and Windows local Firebase Emulator (`superstatic` path normalization).

## 2. Content-Security-Policy (CSP) Architecture & Self-Hosting
- **Zero `'unsafe-inline'` and Zero `'unsafe-eval'`:**
  - All HTML `style="..."` attributes across `index.html`, `about.html`, `service.html`, `project.html`, `contact.html`, `404.html`, and `offline.html` were extracted into `assets/css/style.css` (`style.min.css?v=12`).
  - Only two exact, identical critical blocks remain inline in `<head>` across all pages so the first-visit preloader paints immediately:
    - Inline preloader `<style>` -> `'sha256-JdmZHRwPpQayGPHuvF5euvBeloz5EIbEX5pZBK9Dz7w='`
    - Inline boot `<script>` -> `'sha256-BYYWaWYXDQtUo5jB+wu5396DnfIto34pxg1rDg8OjrE='`
  - JSON-LD (`<script type="application/ld+json">`) is non-executable metadata and does not require `script-src` execution allowances.
- **Zero Runtime Third-Party CDN Scripts or Fonts:**
  - Self-hosted `three@0.160.0` ES module (`assets/vendor/three.module.min.js`), verified to contain zero external imports.
  - Self-hosted variable `Inter` Latin webfont (`assets/fonts/inter-var-latin.woff2`, 48 KB) via `@font-face` and `<link rel="preload" as="font">`; removed external `fonts.googleapis.com` / `fonts.gstatic.com` preconnects.
  - Inline local SVG used for WhatsApp icon (no external `wikimedia.org` image requests).

## 3. Links, Form Handling & Client-Side Security
- **External Links (`target="_blank"`):** Audited all 7 HTML files and `script.js`; added `rel="noopener noreferrer"` to every `target="_blank"` link (including dynamically created mobile menu links). Zero `http://` subresource links exist.
- **Contact Form Hardening (`contact.html` + `assets/js/script.js`):**
  - Added HTML length limits (`name`: `maxlength="80"`, `phone`: `maxlength="24"`, `email`: `maxlength="120"`, `message`: `maxlength="1000"`) and matching server-free JS slicing.
  - Added accessible validation (`name >= 2 chars`, `phone` `7–15` digits, valid optional email format, service required, `message >= 5 chars`) with `.is-error` / `aria-invalid="true"` / `role="alert"` focus management.
  - Zero `innerHTML` writes from form inputs (`textContent` only); WhatsApp URL assembled strictly with `encodeURIComponent`.
  - *(Honeypot Note: Since the form opens WhatsApp client-side and submits to no backend endpoint, a honeypot field is omitted cleanly; add a hidden visually off-screen honeypot input and server-side check before connecting any email/webhook backend in the future.)*
- **Error Resilience:** Added global capturing `error` listener for failed `<img>` elements to swap cleanly to an inline SVG placeholder (`.img-fallback`) without layout shift.
- **Dependencies & Secrets:** Zero `package.json` runtime dependencies in `stv_redesign` (static assets only); no `console.log` statements, source maps, API keys, or secrets present.

## 4. Excluded Files (`ignore`) & Security Disclosure (`security.txt`)
- Verified `firebase.json` `"ignore"` excludes: `.git/**`, `.idea/**`, `.agents/**`, `.firebase/**`, `.firebaserc`, `.gitignore`, `.env*`, `**/.DS_Store`, `**/node_modules/**`, `assets_backup/**`, `qa-screenshots/**`, `scripts/**`, `*.md`, `*.map`, `package*.json`, and `firebase.json`.
- Replaced wildcard `"**/.*"` with explicit dot-exclusions so `/.well-known/security.txt` IS deployed (`56` deployable files verified; `/.well-known/security.txt` confirmed included, while `.git/HEAD`, `CHANGELOG.md`, `firebase.json`, `scripts/optimize-images.mjs`, etc. are excluded).
- Created `/.well-known/security.txt` (`Expires: 2027-12-15T00:00:00.000Z`, `Contact: mailto:venateshe24@gmail.com`, `Canonical: https://stvpile.in/.well-known/security.txt`).

## 5. URL Structure & Redirect Decision
- **`.html` URLs retained (`"cleanUrls": false`, `"trailingSlash": false`):** Preserves 100% compatibility with existing indexed canonicals, `sitemap.xml`, internal links, local previews, and GitHub Pages subpath hosting without causing redirect/canonical churn.
- **`www.stvpile.in` -> `stvpile.in`:** Configure 301 custom-domain redirect inside Firebase Console -> Hosting -> Custom domains once `www` is attached.

## 6. Post-Deploy Security Recommendations
1. Submit `stvpile.in` to [hstspreload.org](https://hstspreload.org/) after confirming HTTPS & `www` 301 redirect work cleanly across subdomains.
2. Enable hardware key / TOTP **2-Factor Authentication (2FA)** on all Google/Firebase Console accounts and GitHub (`Midhun137/Stv`) with deploy access.
3. Enable **Registrar Transfer Lock** and DNSSEC (if supported by registrar) on `stvpile.in`.
4. Add a **DNS `CAA` record** restricting certificate issuance for `stvpile.in` to Firebase Hosting's Certificate Authorities (`0 issue "pki.goog"` and `0 issue "letsencrypt.org"`).
5. Scan `https://stvpile.in` at [securityheaders.com](https://securityheaders.com) after deployment (all required headers CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` are configured for Grade A / A+).
