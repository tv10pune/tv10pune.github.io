# TV10 Live Pune — Website (Phase 1)

Single-page public site for TV10 Live Pune, built for GitHub Pages. No build step — plain HTML/CSS/JS.

## What's in here

```
index.html          the whole site (one page: hero, about, coverage, videos, contact)
css/style.css        all styling
js/main.js            pulls latest uploads from the YouTube RSS feed
assets/logo.png        trimmed brand mark
assets/favicon.png     browser tab icon
assets/hero-banner.jpg  skyline banner (tagline row removed — see note below)
```

## Before you publish — 2 things to fill in

1. **YouTube channel ID** — open `js/main.js`, line 10:
   ```js
   const YOUTUBE_CHANNEL_ID = "UCXXXXXXXXXXXXXXXXXXXXXX"; // <-- replace me
   ```
   Get the real ID from any video → click channel name → the `UC...` string in the URL. Until this is set, the site quietly shows "see latest uploads on YouTube" instead of a broken video grid.

2. **WhatsApp number** — open `index.html`, search for `wa.me/91XXXXXXXXXX` and replace with the real number (same one from the complaint intake system).

Optional: `contact@tv10livepune.in` in the contact section is a placeholder — swap for the real inbox once one exists.

## Deploying to GitHub Pages

1. Create a repo named exactly `tv10livepune.github.io` under the relevant GitHub account/org (this exact naming pattern is what makes GitHub serve it at the root domain).
2. Push everything in this folder to the `main` branch, root of the repo.
3. In the repo → **Settings → Pages** → Source: `Deploy from branch` → Branch: `main`, folder `/root`.
4. Site goes live at `https://tv10livepune.github.io` within a few minutes.

## Notes on the build

- **Branding**: built from the logo and banner you supplied. The banner's original "LOCAL NEWS · MEDIA · MARKETING" tagline row was cropped out of `hero-banner.jpg` — this site is TV10 **News** only, kept separate from the Marketing Agency per the editorial firewall. If you want the agency to have its own page later, it should live on a separate domain/repo, not a tab on this one.
- **Video feed**: since GitHub Pages is static, the "Latest Videos" section fetches the channel's public RSS feed client-side through a free CORS relay (`allorigins.win`). This works with zero setup but depends on that third-party relay staying up — it's a fine Phase 1 solution. Phase 2 (per your roadmap) can replace it with a GitHub Action that snapshots the feed into the repo on a schedule, which is more reliable and is also the natural place to plug in the Make.com automation later.
- **Language**: Marathi primary, English secondary throughout, per your call.
- **No custom domain, no article/text layer, no Google News prep** — intentionally out of scope for Phase 1, per your split.
