# bitcoinbarbell.com — Sound Health

Static site for Sound Health: the El Salvador wellness villas, Bitcoin Barbell,
and the Bitcoin's Gym family (sister site: [bitcoinsgym.com](https://bitcoinsgym.com)).

## Stack

Pure static — no framework, no webfonts, no build step beyond image conversion.

- `index.html` — the whole site, server-rendered head/SEO included
- `assets/css/main.css` — same design tokens as the sister site, light (bone) default
- `assets/js/main.js` — deferred enhancement layer (reveals, marquee, video facade, mobile nav)
- `assets/img/` — AVIF + WebP srcsets at 800/1400/2000w with JPG fallbacks
- `_headers` — Cloudflare Pages headers (immutable image caching, nosniff, referrer/permissions policies, CSP, X-Frame-Options, HSTS)
- `.htaccess` — equivalent headers for Apache/Hostinger hosting (no SPA rewrite)

Deploy: serve the repo root as-is (Cloudflare Pages: no build command, output `/`).

## Image regeneration

Sources lived in `public/images/` (full-resolution camera JPGs, removed in the
makeover — recover from git history at tag/commit `8e0d0da`). Encoded with
ImageMagick: AVIF q45 (q34 for the noisy incentive photo), WebP q70, JPG q72
progressive, widths 800/1400/2000.

## Post-deploy ops notes (owner action needed)

1. **Cloudflare 301 — remove BEFORE (or immediately when) this site goes live.**
   `https://bitcoinsgym.com/` currently 301-redirects to
   `https://bitcoinbarbell.com/` (verified 2026-07-02). Until it is removed, all
   four Bitcoin's Gym links on this page (nav, offer rail, "Visit
   bitcoinsgym.com" button, footer) are circular: they land the visitor right
   back on this page. The sister repo's PUBLISH_PROMPT.md runbook removes the
   redirect — do not deploy this makeover to production without scheduling that
   step in the same window.
2. **Email**: provision `info@bitcoinbarbell.com`. Until then all mailto links
   here intentionally use the family inbox `info@bitcoinsgym.com`.
   The old placeholders (`info@soundhealth.com`, `+1 (555) 123-4567`) must never ship.

## License

AGPL-3.0 — see [LICENSE](LICENSE).
