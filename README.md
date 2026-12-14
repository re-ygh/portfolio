# Reza Yaghoubi — Engineering Portfolio

[English](https://rezayaghoubi.site/) · [فارسی](https://rezayaghoubi.site/fa) · [English résumé](https://rezayaghoubi.site/reza-yaghoubi-resume.pdf)

A bilingual personal portfolio for software engineering roles. It presents selected products, academic work, engineering decisions, teaching experience and ways to get in touch. Next.js 15 App Router, React 19 and strict TypeScript generate static pages. There is no application database, analytics script or required secret.

## Run locally

Use Node.js 22 and npm. Commit lockfile changes alongside dependency changes.

```sh
npm ci
npm run dev
```

Open http://localhost:3000/ or http://localhost:3000/fa. Stop the dev server before a production build in the same checkout.

```sh
npm run lint
npm run build
npx tsc --noEmit
npm audit
npx playwright install chromium
npm run test:e2e
```

Playwright runs the production build on 127.0.0.1:3226. To use installed Chrome on Windows, set `$env:PW_CHANNEL = "chrome"` in PowerShell. For a manual production check, use `npm run start`. The PostCSS override in `package.json` replaces Next's pinned version. Recheck the dependency tree and CSS output before removing it.

## Content and routes

- `app/(en)` serves English at `/`. `app/fa` serves Persian at `/fa`. Both use `app/document.tsx` for the HTML language, direction and local variable fonts (Space Grotesk and Vazirmatn). The URL determines the language, including on reload. Switching languages opens the corresponding section when possible.
- `app/portfolio.tsx` composes sections. Edit general text in `app/copy.ts`, profile links in `app/site.ts`, and project facts, links and localized summaries in `app/projects.ts`. Education links to LinkedIn for courses and certificates.
- `app/case-study.tsx` loads on demand. Each featured and academic project has an English and a Persian study. Keep role and outcome claims consistent with the actual work. A null repository shows private-source feedback. Add a live URL only for a public product.
- Featured galleries use up to six WebP files per project under `public/projects/<id>/`. Keep the order and localized captions in `app/project-gallery.tsx`. All slides load together near the viewport for immediate rotation. Use new filenames for revised images to avoid stale caches. Review every image at full resolution for private records. Life HQ has no public dashboard or source link.
- Keep the one-page English PDF in `public/reza-yaghoubi-resume.pdf` in sync with the site. Check its links and text before publishing. Keep private CVs, original captures and credentials outside the repository.

## Interaction and accessibility

The dark theme is the default. `app/theme-cord.tsx` changes the theme only when the cord is pulled downward with a pointer or touch; clicking the handle does nothing. The theme is saved in local storage. Motion and glass styles live in `app/styles/` and are imported in order by `app/globals.css`.

- `pointer-motion.ts` batches nearby magnetic controls, bird tracking and the glow. `scroll-motion.ts` handles one-time entrances and pausing. The bird's normal orbit takes six seconds.
- `orbital-hero.ts` draws city lights and tracks independent card drags. Hold briefly on touch to drag a card. A returning card can be grabbed immediately. A normal swipe still scrolls.
- `hologram-portrait.tsx` prepares particles near the viewport and renders only while visible. Both canvases respect page visibility and reduced motion. Keep pointer samples and render loops separate.
- Check keyboard focus, the mobile menu, theme, ticker pause, gallery arrows, zoom, nested dialogs and Escape in both languages. Include narrow and landscape viewports, both themes and reduced motion.

## Search and deployment

`app/seo.ts` and `app/site.ts` define localized metadata, self-canonical URLs, reciprocal language alternates, English as x-default, and Person, WebSite and ProfilePage JSON-LD. `/opengraph-image` is a static 1200 × 630 PNG generated with Next ImageResponse. `app/sitemap.ts` lists the two public pages. `public/robots.txt` references the canonical sitemap.

GitHub Actions runs install, lint, production build and browser tests for pull requests and pushes to main. Vercel builds from GitHub. Verify both checks against the pushed SHA. Preview builds with `VERCEL_ENV=preview` receive noindex directives. No local environment file is needed.

Cloudflare handles public DNS, HTTPS and proxying. Vercel serves the application. Avoid changing either provider's domain settings during ordinary releases. After deployment, check HTTP and HTTPS on both hosts, the apex and Persian pages, canonical tags, social image, PDF, icon, robots and sitemap. Check that the apex remains indexable and www redirects permanently without losing the path.

In Google Search Console, use the verified production property and submit `https://rezayaghoubi.site/sitemap.xml`. Inspect both page URLs after significant releases. Verification and indexing are separate from a successful build.
