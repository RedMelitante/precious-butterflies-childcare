# Launch checklist

## Done in this build
- [x] All 22 pages from the design (desktop and mobile layouts from the same markup)
- [x] Titles, meta descriptions, canonical and Open Graph tags on every page
- [x] `ChildCare` schema, sitemap, robots.txt
- [x] 301s for the old URLs found so far, keeping query strings (see `redirects.md`)
- [x] The 9 Parent Info PDFs copied from the old site into `/files/`
- [x] Real forms with honeypot, timing check and optional Turnstile, emailed by Google Apps Script
- [x] Form submissions go to preciousbutterflieschildcare@gmail.com (sent from redmelitante@digitalservicesmaster.com) and are logged to a Google Sheet
- [x] Images converted to WebP, lazy-loaded below the fold, with width and height set

## Needs the center or the account owner
- [x] Apps Script deployed from redmelitante@digitalservicesmaster.com; URL set in `wrangler.jsonc`
- [ ] Set the `APPS_SCRIPT_SECRET` Worker secret (the `FORM_SECRET` from the script's `setup()` log)
- [ ] Optional: Turnstile site key (`PUBLIC_TURNSTILE_SITE_KEY`) and secret (`TURNSTILE_SECRET_KEY`)
- [ ] Review the Privacy Policy text (it's a template)
- [ ] Full weekly opening hours. The schema in `BaseLayout.astro` uses Mon–Fri 7am–6pm, taken from the drop-in hours
- [ ] Check the geo coordinates in `src/data/site.ts`
- [ ] Original logo file and full-size photos, if available (replace them in `src/assets/images/`)
- [ ] GA4, Search Console verification and any ad pixels: confirm what the old site used
- [ ] Full old-URL list (see `redirects.md`)

## Deploy
- [ ] `npx wrangler login`, then `npm run deploy`
- [ ] Test everything on the workers.dev URL: every form end to end (the lead arrives), mobile, PageSpeed
- [ ] Before moving DNS: copy every existing record (MX, SPF/DKIM TXT, any subdomains)
- [ ] Attach the domain to the Worker, confirm email still works, then submit the sitemap in Search Console
- [ ] Watch 404s, indexing and rankings for 4 weeks
