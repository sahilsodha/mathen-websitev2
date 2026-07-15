# Mathen — Flagship Website (V6)

Multi-page marketing site for [mathen.earth](https://mathen.earth) — traceable carbon removal with embedded biodiversity.

## Structure

- `index.html` — home (brand reveal, product preview, portals)
- `platform.html` — the Mathen console walkthrough
- `how-it-works.html` — thread timeline, comparison, credit journey
- `carbon-removal.html` — pinned problem scene, portfolio, net-positive model
- `biodiversity.html` — parcel explorer, certificate, reporting
- `technology.html` — calculation, scopes, Green Engine, verification
- `customers.html` — use cases, journey, deliverables, FAQ
- `resources.html` / `about.html` / `contact.html`
- `assets/style.css` — shared design system
- `assets/app.js` — shared behaviors + floral logo artwork

No build step — static HTML/CSS/JS. Deploy by serving the folder as-is
(GitHub Pages, Netlify, Vercel).

## Notes

- Contact form is front-end only; wire `handleSubmit` in `assets/app.js` to a backend before production.
- Fonts load from Google Fonts (Inter, Playfair Display).

## Deploy on Vercel

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com): **Add New → Project → Import** this repository.
3. Framework preset: **Other** · Build command: *none* · Output directory: *root* (defaults are fine).
4. Deploy — Vercel assigns a temporary domain like `mathen-website-v2.vercel.app`.

`cleanUrls` is enabled, so pages resolve at `/platform`, `/biodiversity`, etc.
# mathen-websitev2
