# Pre-makeover archive — bitcoinbarbell.com (captured 2026-07-01)

Snapshot of the live production site immediately before the Sound Health static rebuild.

## What was live

- `wget --mirror` of https://bitcoinbarbell.com/ — a Hostinger Horizons React/Vite SPA:
  - `bitcoinbarbell.com/index.html` — served `<title>Hostinger Horizons</title>` (SEO-visible; React Helmet swapped it client-side only).
  - `bitcoinbarbell.com/assets/index-0376c630.js` + `index-2c50f882.css` — the entire site as one JS bundle.
  - `bitcoinbarbell.com/vite.svg.html` — the `/vite.svg` favicon reference 404'd into an error page.
- Response headers (see `headers-root.txt`): `platform: hostinger`, `panel: hpanel`,
  `x-powered-by: Hostinger Horizons`, `server: cloudflare`,
  `cache-control: public, s-maxage=604800, max-age=0`, `last-modified: Sun, 18 Jan 2026`.

## Notable findings at capture time

- The deployed bundle was OLDER than the repo's committed `dist/`: the live JS hotlinked
  all photography from `images.unsplash.com` (13 photo IDs) and referenced
  `https://www.youtube.com/embed/`, while the repo bundle used local `/images/*.jpg`.
  The repo's 12 local JPGs were therefore never live; `https://bitcoinbarbell.com/images/hero-image.jpg`
  returned an "Invalid source image" error body.
- Because images were hotlinked third-party assets, no image files exist in this mirror.
- `https://bitcoinsgym.com/` 301-redirected to `https://bitcoinbarbell.com/` at Cloudflare
  (the sister site was unreachable at its own domain).
- Contact page shipped a non-functional form persisting to `localStorage`
  (key `soundHealthSubmissions`), plus placeholder contacts `info@soundhealth.com`
  and `+1 (555) 123-4567`.
