# Firebase Hosting Deployment Checklist — STV Pile Foundation (`https://stvpile.in`)

> **Important:** Deployment commands below are for you to execute after reviewing `AUDIT_REPORT.md`, `SECURITY_REPORT.md`, and `/qa-screenshots/final/`. None of the deploy commands have been run automatically.

## 1. Pre-Deployment Verification
- Confirm you are inside the deployment directory:
  ```powershell
  cd "c:\Users\midhu\Desktop\stv_pile (2)\stv_pile\stv_redesign"
  ```
- Review modified files and confirm `stv_redesign_final_backup` exists outside `stv_redesign` (as `stv_pile/stv_redesign_final_backup`).
- Optional local preview using Firebase Hosting emulator:
  ```powershell
  firebase emulators:start --only hosting --project stv-pile-foundation
  ```
  Verify `http://127.0.0.1:5000/`, `/does-not-exist`, `/offline.html`, and `/.well-known/security.txt`.

## 2. Authentication & Project Selection
```powershell
firebase login
firebase use stv-pile-foundation
```
*(Or replace `<project-id>` if using another project: `firebase use <project-id>`.)*

## 3. Deploy to Temporary Preview Channel First
```powershell
firebase hosting:channel:deploy preview
```
On the generated `https://stv-pile-foundation--preview-*.web.app` URL:
1. Inspect headers (`curl -I https://<preview-url>/` and `curl -I https://<preview-url>/assets/css/style.min.css?v=12`).
2. Test `/`, `/about.html`, `/service.html`, `/project.html`, `/contact.html`, `/offline.html`, and a non-existent path like `/a/b/c` (must return HTTP `404` and styled `404.html`).
3. Confirm `/.well-known/security.txt` returns HTTP `200`, while `/CHANGELOG.md`, `/SECURITY_REPORT.md`, `/AUDIT_REPORT.md`, `/DEPLOY_CHECKLIST.md`, `/scripts/optimize-images.mjs`, and `/assets_backup/` return HTTP `404`.
4. Test Lighthouse / PageSpeed Insights (Mobile & Desktop) against the preview URL and verify Service Worker registration (`sw.js`) and offline fallback when DevTools is switched to Offline.

## 4. Production Deployment
Once satisfied with the preview channel:
```powershell
firebase deploy --only hosting
```

## 5. Custom Domain & Post-Deploy Checks
1. **Apex / `www` Redirect (Firebase Console):**
   - Open Firebase Console -> **Hosting** -> **Custom domains**.
   - Ensure `stvpile.in` is the primary domain and `www.stvpile.in` is configured to **301 redirect** to `https://stvpile.in`.
   *(Firebase Hosting handles host-level `www` -> apex redirects at the console/edge level rather than in `firebase.json`.)*
2. **Post-Deploy Live Verification:**
   ```powershell
   curl -I https://stvpile.in/
   curl -I https://stvpile.in/assets/css/style.min.css?v=12
   curl -I https://stvpile.in/sw.js
   curl -I https://stvpile.in/.well-known/security.txt
   curl -I https://stvpile.in/does-not-exist
   ```
   - Confirm status codes (`200` on valid routes, `200` on `/.well-known/security.txt`, `404` on `/does-not-exist`).
   - Run [securityheaders.com](https://securityheaders.com) on `https://stvpile.in` to confirm Grade **A / A+**.
   - Run [PageSpeed Insights](https://pagespeed.web.dev/) on `https://stvpile.in/` (Mobile & Desktop) and confirm zero CSP/console errors.
   - Submit `https://stvpile.in/sitemap.xml` in Google Search Console if desired.

## 6. Rollback Procedure (If Ever Needed)
1. Open the [Firebase Console](https://console.firebase.google.com/) and select project **`stv-pile-foundation`**.
2. Navigate to **Build -> Hosting**.
3. Open the **Release history** table for `stvpile.in`.
4. Locate the previous healthy release, click the overflow menu (**⋮**) on that row, and select **Rollback** -> confirm.
5. Note: If rolling back a deployment that modified `/sw.js`, remember `/sw.js` is served with `Cache-Control: no-cache, no-store, must-revalidate` so browsers pick up the reverted service worker cleanly.
