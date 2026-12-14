# Image Optimization Audit — STV Pile Foundation

**Summary:** Total `assets/images/` folder weight reduced from **9.31 MB (9534.3 KB across 50 files)** to **1.22 MB (1245.7 KB across 33 files: 10 single-file WebP photos, `stv-logo.webp`, `og-share.jpg`, 4 icons in `icons/`, and 17 client logos in `clients/`)**; single-page mobile image transfer is **13 KB–627 KB** per page. All removed duplicates, unused files, and multi-size variants were moved to `assets_backup/removed/`.

## Duplicate Pairs Resolved (SHA-256 & Perceptual)
- **Exact SHA-256 Duplicates:**
  - `site_mangaluru1.jpg` == `site_piling3.jpg` (and `.webp`) -> Kept as `commercial-port-foundation-mangaluru-*`; `site_piling3.*` moved to `assets_backup/removed/`.
  - `site_mangaluru3.jpg` == `site_piling4.jpg` (and `.webp`) -> Kept as `matsya-gandhi-commercial-piling-kochi-*`; `site_piling4.*` moved to `assets_backup/removed/`.
- **Perceptual Near-Duplicates:**
  - `about_image.png` == `img3.jpg` / `img3.webp` (`768x432`) -> Kept as `engineering-piling-site-sunset-*`; `img3.*` moved to `assets_backup/removed/`.

## Moved (Unused & Raw Originals -> `assets_backup/removed/`)
- Unused assets: `crane.png` (485.1 KB), `crane.webp` (31.5 KB), `img1.jpg` (81.6 KB), `img1.webp` (43.7 KB), `img3.jpg` (23.8 KB), `img3.webp` (16.8 KB), `imgg3.jpeg` (9.3 KB), `imgg3.webp` (10.2 KB), `photo1.webp` (78.5 KB), `site_piling3.jpg` (329.4 KB), `site_piling3.webp` (74.7 KB), `site_piling4.jpg` (304.7 KB), `site_piling4.webp` (64.9 KB).
- Raw unoptimized originals archived after conversion: `about_image.png`, `img2.jpg`, `imgg1.jpg`, `logo.png`, `piling_hero.jpg`, `site_harbor_piling.jpg`, `site_mangaluru1.jpg`, `site_mangaluru2.png`, `site_mangaluru3.jpg`, `site_piling1.jpg`, `site_piling2.jpg` (plus pre-v8 intermediate WebP/SVG files).

## Before Audit (Original `assets/images` Inventory)
| File | Format | Dimensions | Size (KB) | References |
|------|--------|------------|-----------|------------|
| `about_image.png` | PNG | 768x432 | 302.2 | unused |
| `about_image.webp` | WEBP | 768x432 | 16.8 | about.html:L84, about.html:L108 |
| `crane.png` | PNG | 469x750 | 485.1 | unused |
| `crane.webp` | WEBP | 469x750 | 31.5 | unused |
| `img1.jpg` | JPG | 800x600 | 81.6 | unused |
| `img1.webp` | WEBP | 800x600 | 43.7 | unused |
| `img2-960.webp` | WEBP | 960x540 | 46.9 | index.html:L36, index.html:L142 |
| `img2.jpg` | JPG | 3840x2160 | 815.8 | unused |
| `img2.webp` | WEBP | 1920x1080 | 136.2 | index.html:L36, index.html:L142, index.html:L143 |
| `img3.jpg` | JPG | 768x432 | 23.8 | unused |
| `img3.webp` | WEBP | 768x432 | 16.8 | unused |
| `imgg1.jpg` | JPG | 1600x1065 | 2245.1 | unused |
| `imgg1.webp` | WEBP | 960x639 | 146.8 | project.html:L149 |
| `imgg3.jpeg` | JPEG | 225x225 | 9.3 | unused |
| `imgg3.webp` | WEBP | 225x225 | 10.2 | unused |
| `logo.png` | PNG | 486x570 | 189.2 | 404.html:L10, 404.html:L11, about.html:L15 (+22 more) |
| `logo.webp` | WEBP | 200x235 | 7.1 | 404.html:L20, about.html:L59, about.html:L417 (+8 more) |
| `photo1.webp` | WEBP | 800x527 | 78.5 | unused |
| `piling_hero.jpg` | JPG | 1024x1024 | 944.0 | unused |
| `piling_hero.webp` | WEBP | 1024x1024 | 132.1 | service.html:L95 |
| `site_harbor_piling.jpg` | JPG | 768x1024 | 354.0 | unused |
| `site_harbor_piling.webp` | WEBP | 768x1024 | 83.1 | project.html:L129 |
| `site_mangaluru1.jpg` | JPG | 1024x768 | 329.4 | unused |
| `site_mangaluru1.webp` | WEBP | 1024x768 | 74.7 | index.html:L465, project.html:L120 |
| `site_mangaluru2.png` | PNG | 1024x592 | 1023.7 | unused |
| `site_mangaluru2.webp` | WEBP | 1024x592 | 80.3 | project.html:L89 |
| `site_mangaluru3.jpg` | JPG | 1024x768 | 304.7 | unused |
| `site_mangaluru3.webp` | WEBP | 1024x768 | 64.9 | project.html:L140 |
| `site_piling1.jpg` | JPG | 1024x768 | 223.9 | unused |
| `site_piling1.webp` | WEBP | 1024x768 | 102.2 | contact.html:L84, project.html:L170 |
| `site_piling2.jpg` | JPG | 1024x768 | 208.7 | unused |
| `site_piling2.webp` | WEBP | 1024x768 | 95.9 | project.html:L159 |
| `site_piling3.jpg` | JPG | 1024x768 | 329.4 | unused |
| `site_piling3.webp` | WEBP | 1024x768 | 74.7 | unused |
| `site_piling4.jpg` | JPG | 1024x768 | 304.7 | unused |
| `site_piling4.webp` | WEBP | 1024x768 | 64.9 | unused |
| `clients/amudha-constructions.webp` | WEBP | 120x44 | 3.3 | about.html:L326, index.html:L314, project.html:L293 |
| `clients/arun-excello.webp` | WEBP | 50x44 | 1.9 | about.html:L335, index.html:L323, project.html:L302 |
| `clients/ascent-engineers.webp` | WEBP | 52x44 | 2.4 | about.html:L344, index.html:L332, project.html:L311 |
| `clients/asv-builders.webp` | WEBP | 119x44 | 2.5 | about.html:L353, index.html:L341, project.html:L320 |
| `clients/baashyaam.webp` | WEBP | 150x25 | 4.3 | about.html:L362, index.html:L350, project.html:L329 |
| `clients/builtec-engineers.webp` | WEBP | 76x44 | 2.3 | about.html:L389, index.html:L377, project.html:L356 |
| `clients/casagrand.webp` | WEBP | 150x35 | 4.3 | about.html:L298, index.html:L286, project.html:L265 |
| `clients/chettinad.webp` | WEBP | 132x44 | 5.5 | about.html:L398, index.html:L386, project.html:L365 |
| `clients/geo-foundation.webp` | WEBP | 150x20 | 1.9 | about.html:L250, index.html:L238, project.html:L217 |
| `clients/gms-constructions.webp` | WEBP | 121x44 | 3.0 | about.html:L307, index.html:L295, project.html:L274 |
| `clients/jb-engg.webp` | WEBP | 150x22 | 3.6 | about.html:L283, index.html:L271, project.html:L250 |
| `clients/jpr-university.webp` | WEBP | 126x44 | 4.4 | about.html:L259, index.html:L247, project.html:L226 |
| `clients/relcon-foundation.webp` | WEBP | 73x44 | 3.6 | about.html:L274, index.html:L262, project.html:L241 |
| `clients/srm-university.webp` | WEBP | 280x96 | 9.4 | about.html:L229, index.html:L217, project.html:L196 |

## After Optimization (Responsive Photos, Icons & Logos)
| Asset Group | Source | Responsive Variants / Sizes | Largest WebP | Largest AVIF |
|-------------|--------|-----------------------------|--------------|--------------|
| `hydraulic-rotary-piling-rig-hero` | `img2.jpg` (3840x2160) | 480px, 768px, 1200px, 1920px | 136.2 KB | 77.7 KB |
| `engineering-piling-site-sunset` | `about_image.png` (768x432) | 480px, 768px | 15.5 KB | 8.8 KB |
| `hydraulic-rotary-piling-services` | `piling_hero.jpg` (1024x1024) | 480px, 768px, 1024px | 128.2 KB | 90.6 KB |
| `deep-foundation-infrastructure-mangaluru` | `site_mangaluru2.png` (1024x592) | 480px, 768px, 1024px | 73.2 KB | 48.3 KB |
| `commercial-port-foundation-mangaluru` | `site_mangaluru1.jpg` (1024x768) | 480px, 768px, 1024px | 68.5 KB | 45.1 KB |
| `harbor-marine-deck-piling` | `site_harbor_piling.jpg` (768x1024) | 480px, 768px | 75.1 KB | 48.3 KB |
| `matsya-gandhi-commercial-piling-kochi` | `site_mangaluru3.jpg` (1024x768) | 480px, 768px, 1024px | 60.2 KB | 39.4 KB |
| `bored-pile-cage-residential-chennai` | `imgg1.jpg` (1600x1065) | 480px, 768px, 1200px | 216.9 KB | 199.2 KB |
| `pile-load-testing-coimbatore` | `site_piling2.jpg` (1024x768) | 480px, 768px, 1024px | 88.8 KB | 62.7 KB |
| `bridge-abutment-bored-piling-trichy` | `site_piling1.jpg` (1024x768) | 480px, 768px, 1024px | 94.6 KB | 65.9 KB |

## Brand Logos, Favicons & Share Image
| File | Dimensions | Size (KB) | Purpose |
|------|------------|-----------|---------|
| `assets/images/stv-logo.webp` | 360x422 | 12.7 | Brand logo / favicon / manifest / OG share |
| `assets/images/favicon-32x32.png` | 32x32 | 1.7 | Brand logo / favicon / manifest / OG share |
| `assets/images/apple-touch-icon.png` | 180x180 | 20.9 | Brand logo / favicon / manifest / OG share |
| `assets/images/icon-192.png` | 192x192 | 23.2 | Brand logo / favicon / manifest / OG share |
| `assets/images/icon-512.png` | 512x512 | 124.0 | Brand logo / favicon / manifest / OG share |
| `assets/images/og-share.jpg` | 1200x630 | 100.2 | Brand logo / favicon / manifest / OG share |
