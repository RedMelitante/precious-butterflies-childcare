# Precious Butterflies Child Care website

The production site for **Precious Butterflies Child Care** (2050 Woodbridge Ave., Edison, NJ 08817), built with [Astro](https://astro.build) from the approved Claude Design and deployed to a Cloudflare Worker named `precious-butterflies-childcare`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 22.23.4 or newer) |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Optimize images, then build the static pages and the Worker into `dist/` |
| `npm run preview` | Build, then run the real Worker locally with `wrangler dev` (http://localhost:8787) |
| `npm run deploy` | Build and deploy to Cloudflare (`wrangler login` first) |

## How it's organized

```
src/
  components/      One component per design artboard (Home, Program, Safety, Header, Footer, ...)
  pages/           Routes. Each wraps a component in the layout with its SEO data
  pages/api/forms.ts   Form endpoint: the only code that runs on the Worker
  layouts/BaseLayout.astro   <head>: title, meta description, canonical, Open Graph, ChildCare schema
  data/site.ts     Business details plus the title and description of every page
  styles/site.css  Design tokens and shared styles (from the design's site.css)
  assets/images/   Source photos. Converted to WebP in public/images/ at build time
  lib/dc.ts        Small base class so each artboard's original data logic runs at build time
public/files/      PDFs carried over from the old WordPress site
scripts/optimize-images.mjs   JPG/PNG -> WebP (max 1600px wide) and the favicons
docs/              The Claude Design handoff: CODEX_BRIEF.md, design/*.dc.html, site.css, image-list.csv
```

### Design fidelity

Each component was generated from its `docs/design/*.dc.html` artboard, keeping the markup, inline styles and copy exactly as they are. Each artboard's `renderVals()` data logic is kept in the component's frontmatter, so lists, cards and program content come from the same data the design uses. The interactive parts are small client scripts:

- Header: Programs dropdown (hover or arrow button, Esc to close) and the mobile menu
- Home: FAQ accordion
- Photos: album filter, "Load more" in steps of 24, and a lightbox (previous/next, arrow keys, Esc)
- Enroll: fields for a second and third child appear when 2 or 3 children are selected

All six program pages share `Program.astro`. Choose one with the `program` prop: `infants`, `toddlers`, `preschool`, `kindergarten`, `aftercare` or `dropin`.

## Forms

The Enrollment, Contact and Employment forms post to `/api/forms` on the Worker. The endpoint checks required fields, a honeypot field and a minimum fill time, plus Cloudflare Turnstile when it's configured. It then passes the lead to a **Google Apps Script** (`apps-script/Code.gs`), which:

- emails it to **preciousbutterflieschildcare@gmail.com** from the redmelitante@digitalservicesmaster.com Google account that runs the script, with the visitor's email as reply-to and any resume (PDF or Word, up to 5 MB) attached;
- adds a row to a "Precious Butterflies Website Leads" Google Sheet, so there's a record of every lead.

The visitor then lands on the matching thank-you page. Until the Apps Script is connected, the forms show a "temporarily unavailable, please call 732-339-0021" page, so no lead is silently lost.

The script is deployed from redmelitante@digitalservicesmaster.com. Its web app URL is set as `APPS_SCRIPT_URL` in `wrangler.jsonc` and is also built into `src/pages/api/forms.ts`, so the forms still work if that variable is deleted in the dashboard. The Worker needs one secret: `APPS_SCRIPT_SECRET`, the `FORM_SECRET` that the script's `setup()` printed. Set it in the Cloudflare dashboard under **Settings → Runtime variables and secrets**, with type **Secret**. Build variables don't reach the running site. You can also set it from the command line:

```bash
npx wrangler secret put APPS_SCRIPT_SECRET
npx wrangler secret put TURNSTILE_SECRET_KEY   # optional
```

To show the Turnstile widget, set `PUBLIC_TURNSTILE_SITE_KEY` at build time (see `.env.example`). For local testing, copy `.dev.vars.example` to `.dev.vars` and run `npm run preview`.

If a visitor sees the thank-you page but no email arrives, check the Worker's **Observability → Logs**. Each submission logs whether it was dropped as spam, accepted by the Apps Script, or rejected with an error.

## SEO and redirects

- Each page has its own title, meta description, canonical URL and Open Graph tags (`src/data/site.ts`). Thank-you pages and the 404 page are `noindex`.
- The `ChildCare` JSON-LD schema includes the name, address, phone, fax, geo coordinates, hours, Facebook and NAEYC membership.
- `sitemap-index.xml` is generated at build time, and `robots.txt` points to it.
- 301 redirects for old WordPress URLs are set in `astro.config.mjs` and built into `_redirects`. Query strings such as `gclid`, `utm_*` and `fbclid` are kept. See `docs/redirects.md`.

## Before launch

See `docs/launch-checklist.md`.
