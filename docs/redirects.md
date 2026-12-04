# Redirect map

Old WordPress URLs on preciousbutterflieschildcare.com and where they now go. All are 301s, defined in `astro.config.mjs` (`redirects`), and the build writes them to `_redirects`. Each one works with or without a trailing slash, and query strings are kept (tested with `wrangler dev`).

| Old URL | New URL | Source |
|---|---|---|
| /contact-info/ | /contact/ | screenshot of old site |
| /contact-info/contact/ | /contact/ | screenshot of old site |
| /contact-info/location/ | /contact/ | screenshot of old site |
| /contact-info/employment/ | /employment/ | screenshot of old site |
| /our-photos/ | /photos/ | screenshot of old site |
| /parent-info/newsletters/ | /parent-info/#newsletters | screenshot of old site |
| /calendars/ | /parent-info/#calendars | screenshot of old site |
| /child-health/ | /parent-info/#health | screenshot of old site |
| /cacfp-approved/ | /parent-info/#cacfp | screenshot of old site |
| /2016/04/under-our-wings-april/ | /news/#april | screenshot of old site |
| /2016/05/under-our-wings-in-may/ | /news/#may | screenshot of old site |
| /wp-content/uploads/…/*.pdf (9 files) | /files/*.pdf | links in the design |

URLs that are the same on both sites: `/` and `/parent-info/`.

## Still to collect

The old site's sitemap currently returns a PHP error, and archive.org couldn't be reached from the build environment, so the list above only covers URLs seen in the old-site screenshots. Before changing DNS, collect the full list from Google Search Console (Pages report), Ubersuggest top pages and archive.org. Add a 301 for any URL that still gets traffic, especially `/programs`-style pages, other `/2016/...` posts and `/contact-info/...` subpages.
