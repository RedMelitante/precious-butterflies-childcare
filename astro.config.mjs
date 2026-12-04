// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://preciousbutterflieschildcare.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Pages are prerendered to static HTML; only the form endpoint (src/pages/api/) runs on the Worker.
  output: 'static',
  // No Astro sessions are used, so no KV namespace is needed on the Worker.
  session: false,
  // 301s from the old WordPress URLs (known so far; see docs/redirects.md before launch).
  redirects: {
    '/contact-info': { status: 301, destination: '/contact/' },
    '/contact-info/contact': { status: 301, destination: '/contact/' },
    '/contact-info/location': { status: 301, destination: '/contact/' },
    '/contact-info/employment': { status: 301, destination: '/employment/' },
    '/our-photos': { status: 301, destination: '/photos/' },
    '/parent-info/newsletters': { status: 301, destination: '/parent-info/#newsletters' },
    '/calendars': { status: 301, destination: '/parent-info/#calendars' },
    '/child-health': { status: 301, destination: '/parent-info/#health' },
    '/cacfp-approved': { status: 301, destination: '/parent-info/#cacfp' },
    '/2016/04/under-our-wings-april': { status: 301, destination: '/news/#april' },
    '/2016/05/under-our-wings-in-may': { status: 301, destination: '/news/#may' },
    // PDFs linked from Parent Info on the old site, now served from /files/
    '/wp-content/uploads/2016/02/2015-2016-Calendar.pdf': { status: 301, destination: '/files/2015-2016-Calendar.pdf' },
    '/wp-content/uploads/2013/01/February-Calendar-2016.pdf': { status: 301, destination: '/files/February-Calendar-2016.pdf' },
    '/wp-content/uploads/2013/01/March-Calendar-2016.pdf': { status: 301, destination: '/files/March-Calendar-2016.pdf' },
    '/wp-content/uploads/2016/02/NJHealthDept_Preschool_ImmunizationReqs_Appendix4_InfoPkg2016.pdf': { status: 301, destination: '/files/NJHealthDept_Preschool_ImmunizationReqs_Appendix4_InfoPkg2016.pdf' },
    '/wp-content/uploads/2016/02/UniversalHealthRecord_Appendix1_InfoPkg2016.pdf': { status: 301, destination: '/files/UniversalHealthRecord_Appendix1_InfoPkg2016.pdf' },
    '/wp-content/uploads/2016/02/DCF_InfoToParents_Appendix2_InfoPkg2016.pdf': { status: 301, destination: '/files/DCF_InfoToParents_Appendix2_InfoPkg2016.pdf' },
    '/wp-content/uploads/2016/02/TuitionPolicy_Appendix3_InfoPkg2016.pdf': { status: 301, destination: '/files/TuitionPolicy_Appendix3_InfoPkg2016.pdf' },
    '/wp-content/uploads/2016/03/PBCCChildInfoPkg2016.pdf': { status: 301, destination: '/files/PBCCChildInfoPkg2016.pdf' },
    '/wp-content/uploads/2016/03/PBCCParentHandbook2016_v1.1.pdf': { status: 301, destination: '/files/PBCCParentHandbook2016_v1.1.pdf' },
  },
  adapter: cloudflare({ imageService: 'passthrough' }),
  integrations: [
    sitemap({
      filter: (page) => !/\/(thank-you|thank-you-contact|thank-you-application|404)\/?$/.test(page),
    }),
  ],
});
