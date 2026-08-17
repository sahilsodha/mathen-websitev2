# How We Work — Mathen Website

Permanent working instructions for Claude Code on this project.

## The project

The Mathen marketing site — **plain static HTML, CSS and JavaScript**.
No framework, no build step, no dependencies, no backend, no environment variables.

- **Live site:** https://mathen-websitev2.vercel.app
- **Repo:** `sahilsodha/mathen-websitev2` · production branch `main`
- **Hosting:** Vercel, auto-deploys on push to `main`
- `vercel.json` sets `cleanUrls` — that's why `/platform` works instead of `platform.html`

### Structure

| Path | What it is |
|---|---|
| `index.html` | Home |
| `platform.html` `carbon-removal.html` `biodiversity.html` `customers.html` `about.html` `resources.html` `contact.html` | The other 7 pages |
| `assets/style.css` | The entire design system and all styling |
| `assets/app.js` | All animations, interactions, plus the nav and footer |

`how-it-works.html` and `technology.html` were removed (team feedback, Aug 2026).
Their content moved to `platform.html`; `vercel.json` holds 301 redirects for both.

There is **one image file**: `assets/mathen-logo.webp`, the real Mathen logo artwork
(supplied by Sahil, background keyed out, 1400px wide, WebP q85, ~96KB). Every other
visual is CSS gradients, `<canvas>`, or hand-built inline SVG.
The logo is injected by `app.js` as the `FLORA` constant and mounted in five places —
hero, page-open veil, About break, Contact watermark, footer watermark, mobile menu.
Change the one constant and all of them follow. There is no vector fallback: the
hand-drawn version it replaced is in git history at `4238073` if ever needed.
The favicon stays hand-drawn SVG — the wordmark is illegible at 32px, so the tab icon
is the bird-of-paradise alone.
The four Carbon Removal portfolio panels have a `data-photo` slot: set it to an
approved image path and `app.js` swaps the drawn artwork for a photo. Only use
Mathen-owned, customer-permitted or properly licensed imagery.

The site uses **one typeface: Geist** — headings, body, UI and numerals alike.
There is no serif. Hierarchy comes from size, weight and tracking; don't reintroduce
a display serif. `--serif` still exists in `:root` as the name of the display slot,
but it resolves to `--sans`, so both point at Geist.
Weight range is 100–900, and numerals are tabular wherever they're data.
Tracking is deliberate: a `-.02em` base on `h1,h2,h3`, tightening to about `-.033em`
on hero-scale type and `-.035em` on the giant numerals. Anything under ~1.8rem keeps
the base and body text stays at 0 — so if you add a display-size heading, give it its
own tighter `letter-spacing` rather than leaning on the base.
Loaded from Google Fonts in every page `<head>`. Add it to any new page.

## Before changing anything

1. **Inspect first.** Read how the thing is currently built before proposing a change. Never assume.
2. **Explain before editing.** Say in plain English what will change and which files, then wait for approval.
3. **Smallest possible edit.** Never rebuild a working section when a small change will do.

## Protecting the design

4. The `:root` block at the top of `assets/style.css` holds the **locked brand palette and fonts**. Do not change those values unless explicitly asked — one edit there changes all 10 pages at once.
5. Use the existing CSS variables (`--primary`, `--primary-deep`, `--radius`, `--serif`, `--sans`) rather than hard-coded colours or new fonts.
6. Edit the existing code-drawn artwork rather than replacing it with image files, unless asked. The logo is the one exception — it is the real brand asset and must not be redrawn in code.
7. **Nav and footer live in `assets/app.js`** (`buildNav` / `buildFooter`), not in the HTML pages. Change them in one place.
8. Adding a page means creating the `.html` file **and** adding it to `NAV_LINKS` in `assets/app.js`.
9. Watch for descendant-selector overreach in CSS (e.g. `.stat span` also hitting a span nested inside a `<b>`). Prefer `>` when a rule should only apply to a direct child.

## Care

10. The site respects `prefers-reduced-motion`. Don't break that.
11. Check **mobile (375px), tablet (768px) and desktop (1280px)** after any layout or type change. Breakpoints in use: `1020px`, `768px`, `560px`.
12. Touch only what was asked. No unrelated tidying, reformatting or refactoring.
13. Flag anything that could break existing functionality — before doing it.

## Shipping

14. **Never work directly on `main`.** Always a feature branch.
15. Preview locally (`python3 -m http.server 8000`) and confirm before committing. There is no build command to run — the checks are: page loads, no console errors, layout correct at all three widths.
16. **Never commit or push without Sahil's explicit approval.**
17. Push the feature branch → Vercel builds a preview URL → Sahil reviews → only then merge to `main`.
18. After every change, state exactly which files changed and what changed, in plain language.

## The contact form

Enquiries are relayed by **Web3Forms** — the site is static, so there is no
backend here to send mail from. `handleSubmit` in `assets/app.js` POSTs to
their API; `FORM_KEY` at the top of that block is the public access key, which
is meant to sit in client-side code.

The **destination address lives in the Web3Forms account, not in this repo**,
so it never appears in the page source and cannot be scraped. It currently
goes to sahil.sodha@mathen.earth; switching it to info@mathen.earth once that
mailbox is live is a change on the Web3Forms side, not a code change.

Do not put a personal email or phone number anywhere in the markup — that was
a deliberate decision (Aug 2026), not an oversight.

If you touch this handler: it must never report success it has not confirmed.
The version before `602445d` printed "Message Sent ✓" and cleared the fields
without sending anything, and every enquiry was lost.

## Known issues (not yet fixed)

- No `robots.txt` or `sitemap.xml`.
- The favicon is injected by JavaScript, so it may not appear in search results or link previews.
