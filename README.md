# bitcoinbarbell.com — Sound Health

Static site for Sound Health: the El Salvador wellness villas, Bitcoin Barbell,
and the Bitcoin's Gym family (sister site: [bitcoinsgym.com](https://bitcoinsgym.com)).

## Stack

Pure static — no framework, no webfonts, no build step beyond image conversion.

- `index.html` — the whole site, server-rendered head/SEO included
- `assets/css/main.css` — same design tokens as the sister site, light (bone) default
- `assets/js/main.js` — deferred enhancement layer (reveals, marquee, video facade, mobile nav)
- `assets/img/` — AVIF + WebP srcsets at 800/1400/2000w with JPG fallbacks
- `_headers` — Cloudflare Pages headers (immutable image caching, nosniff, referrer/permissions policies)
- `.htaccess` — equivalent headers for Apache/Hostinger hosting (no SPA rewrite)

Deploy: serve the repo root as-is (Cloudflare Pages: no build command, output `/`).

## Image regeneration

Sources lived in `public/images/` (full-resolution camera JPGs, removed in the
makeover — recover from git history at tag/commit `8e0d0da`). Encoded with
ImageMagick: AVIF q45 (q34 for the noisy incentive photo), WebP q70, JPG q72
progressive, widths 800/1400/2000.

## Post-deploy ops notes (owner action needed)

1. **Cloudflare 301**: `https://bitcoinsgym.com/` currently 301-redirects to
   `https://bitcoinbarbell.com/`. Remove that redirect so bitcoinsgym.com serves
   its own site — this site links to it in the nav, offer rail, and footer.
2. **Email**: provision `info@bitcoinbarbell.com`. Until then all mailto links
   here intentionally use the family inbox `info@bitcoinsgym.com`.
   The old placeholders (`info@soundhealth.com`, `+1 (555) 123-4567`) must never ship.

## License

AGPL-3.0 — see [LICENSE](LICENSE).
