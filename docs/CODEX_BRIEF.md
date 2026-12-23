# Precious Butterflies Child Care: website build brief

Rebuild of preciousbutterflieschildcare.com in **Astro** on the **Elementary** theme, from the approved Claude Design.

- Business name (always exact): **Precious Butterflies Child Care**
- Address: 2050 Woodbridge Ave., Edison, NJ 08817
- Phone: 732-339-0021 · Fax: 848-202-1333 · Email: preciousbutterflieschildcare@gmail.com
- Facebook: https://www.facebook.com/PreciousButterflies
- Say "member of NAEYC". Never say "NAEYC accredited".
- Live design: https://claude.ai/artifact/Ub4TKwrKrPBx6BP5KMFB7U

## What's in this zip

| Folder | What it holds |
|---|---|
| `design/` | One `.dc.html` file per page or component, plus `canvas.json` (the board layout). All copy, layout and links live here. Image and CSS paths point to `../assets/`. |
| `assets/site.css` | Shared styles: colors, type, grids, buttons, cards and the mobile breakpoints. |
| `assets/images/` | All 79 images used in the design. `image-list.csv` shows where each one came from and which pages use it. |

The `.dc.html` files are Claude Design artboards. Use them as the source for markup, copy and styles; rebuild them as Astro components and pages.
Files ending in `Mobile.dc.html` only show the matching page at 390 px wide, so they need no page of their own. Use them to check the mobile layout.

## Design system

- Colors: Sunshine `#fef08a` · Butter `#fefce8` · Cream `#fffdf5` (page background) · Monarch `#c2501f` (buttons, links) · Lilac `#6d4fc2` (butterfly motif, accents) · Ink `#2d2640` (text, footer)
- Type: **Fredoka 600** for headings, **Nunito** for body text (Google Fonts)
- Breakpoints: 1000 px (tablet) and 760 px (mobile); see `site.css`

- Hero background: `hero-butterflies.jpg` sits behind the first (hero) section of every page at 40% opacity, covering the section and anchored to the bottom of the picture (object-position: center bottom) so the grass and daisies show, with a gradient that fades into the cream page colour over the last 18%. Build it as one shared hero background in the layout.

## Pages and URLs

Match the old site's URLs wherever possible. Before launch, check every old URL and add a 301 for any that change (see the redirect map below).

| Page | Design file | Suggested URL |
|---|---|---|
| Home | Home | `/` |
| Programs overview | Programs | `/programs/` |
| Infants | Program (program="infants") | `/programs/infants/` |
| Toddlers | ProgramToddlers | `/programs/toddlers/` |
| Preschool | ProgramPreschool | `/programs/preschool/` |
| Kindergarten | ProgramKindergarten | `/programs/kindergarten/` |
| After Care | ProgramAfterCare | `/programs/after-care/` |
| Drop in Program | ProgramDropIn | `/programs/drop-in/` |
| Summer Camp | SummerCamp | `/programs/summer-camp/` |
| Safety | Safety | `/safety/` |
| About Us (philosophy and testimonials) | About | `/about/` |
| Parent Info | ParentInfo | `/parent-info/` |
| News and Updates | News | `/news/` |
| Our Photos | Photos (lightbox: PhotosLightbox) | `/photos/` |
| Enrollment / Schedule a Tour | Enroll | `/enroll/` |
| Contact & Location | Contact | `/contact/` |
| Employment | Employment | `/employment/` |
| Thank you (tour/enrollment) | ThankYou | `/thank-you/` |
| Thank you (contact) | ThankYouContact | `/thank-you-contact/` |
| Thank you (job application) | ThankYouJob | `/thank-you-application/` |
| Privacy Policy | Privacy | `/privacy-policy/` |
| 404 | NotFound | `404.astro` |

All six program pages share one template (`Program.dc.html`, switched by its `program` prop). Build it as one Astro layout fed by content data.

## Shared components

- **Header** (`Header.dc.html`)
  - Top bar: address, "Now Enrolling Infant – Kindergarten!", News & Updates link, phone, Facebook.
  - Main nav: logo, Programs dropdown (opens on hover or the arrow button), Safety, Parent Info, About, Photos, Contact, and a "Schedule a Tour" button.
  - On mobile: logo, a call button and a menu button that opens the full menu (`MobileMenu.dc.html`).
- **Footer** (`Footer.dc.html`)
  - Logo, tagline and the NAEYC member badge.
  - Visit / phone / fax / email (mailto link), quick links, a "Come visit" call to action and Facebook.
  - Bottom row: `© 2026 by Digital Services Master` (link to https://digitalservicesmaster.com/, new tab), a Privacy Policy link, and the business name and address.
- **Mobile sticky bar:** "Call" plus "Schedule a Tour", fixed to the bottom of every page on mobile.

## Interactive parts

- Home FAQ accordion.
- Photos page:
  - Album filter buttons.
  - Load more, 24 photos at a time.
  - Lightbox with previous/next.
  - Tiles show each photo whole, in a 4-column layout that drops to 2 on mobile, with no cropping.
- Programs dropdown and the mobile menu.

## Forms (the design only links to the thank-you pages, so wire these for real)

Send submissions to preciousbutterflieschildcare@gmail.com (the center's email on the current site); confirm with the center.

| Form | Fields | On success |
|---|---|---|
| Enrollment / tour (`Enroll`) | Number of children enrolling; per child: name\*, date of birth, age, girl/boy; parent name\*, street address, city, state, zip, email\*, home phone, work phone; second contact name and email; comments; "I would also like to schedule a tour" checkbox | `/thank-you/` |
| Contact (`Contact`) | Name\*, phone\*, email\*, message | `/thank-you-contact/` |
| Employment (`Employment`) | Full name\*, email\*, phone\*, position of interest, availability, experience and certifications, resume upload (PDF or Word) | `/thank-you-application/` |

Add spam protection (Cloudflare Turnstile or a honeypot) to all three forms.

## Files to carry over

The Parent Info page links to 5 PDFs that are currently stored on the old WordPress site. Copy them into `public/files/` and update the links, or they will break when the domain moves:

- `/wp-content/uploads/2016/02/2015-2016-Calendar.pdf`
- `/wp-content/uploads/2013/01/February-Calendar-2016.pdf`
- `/wp-content/uploads/2013/01/March-Calendar-2016.pdf`
- `/wp-content/uploads/2016/02/NJHealthDept_Preschool_ImmunizationReqs_Appendix4_InfoPkg2016.pdf`
- `/wp-content/uploads/2016/02/UniversalHealthRecord_Appendix1_InfoPkg2016.pdf`

The client asked to keep the current content as it is for now. These may be updated later.

## Images

- Photos come from the current site and the center's Facebook page. Most originals were small, so they were sharpened with AI upscaling; swap in full-size originals if the center provides them.
- `logo.png` was cut from a screenshot of the site. Use the original logo file if one is available.
- Export to WebP/AVIF at build time and lazy-load everything below the fold.

## Redirect map (fill in before launch)

The old site couldn't be read while this brief was written, so the old URL list still needs to be collected (sitemap, Ubersuggest top pages, Search Console).

| Old URL | New URL | Status |
|---|---|---|
| _(to collect)_ | | 301 |

Don't carry over: the old news archive, the keyword-stuffed "daycare, daycare…" line, the Google+ link or the share buttons.

## SEO and tracking

- Carry over or improve the title, meta description and H1 on every page that ranks.
- Add `ChildCare` / `LocalBusiness` schema with the name, address, phone, geo and opening hours. The design shows Drop in Program 7am to 6pm and After Care until 6pm; confirm the center's full weekly hours.
- Add sitemap.xml, robots.txt and canonical tags.
- GA4, Search Console and any ad pixels: confirm with the client what is installed on the current site.
- Redirects must keep query strings (gclid, utm_*, fbclid).

## Deploy

- Cloudflare Worker named `precious-butterflies-child-care`.
- Test on the workers.dev URL before changing DNS.
- At cutover, copy every existing DNS record first (MX, SPF/DKIM TXT, any subdomains), then confirm email still works.

## Still to confirm with the center

1. That form submissions should go to preciousbutterflieschildcare@gmail.com.
2. Review of the Privacy Policy text (`Privacy.dc.html`), which is a template.
3. Full weekly opening hours for the schema (the design only shows program hours).
4. Original logo file and full-size photos, if available.
5. Current tracking and ad accounts.
