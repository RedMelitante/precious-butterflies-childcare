export const SITE = {
  name: 'Precious Butterflies Child Care',
  url: 'https://preciousbutterflieschildcare.com',
  phone: '732-339-0021',
  phoneE164: '+17323390021',
  fax: '848-202-1333',
  email: 'preciousbutterflieschildcare@gmail.com',
  email: 'preciousbutterflieschildcare@gmail.com',
  facebook: 'https://www.facebook.com/PreciousButterflies',
  address: {
    street: '2050 Woodbridge Ave.',
    city: 'Edison',
    region: 'NJ',
    zip: '08817',
    country: 'US',
  },
  // Approximate location of 2050 Woodbridge Ave., Edison, NJ. Confirm before launch.
  geo: { lat: 40.5195, lng: -74.3539 },
};

/** Page titles, meta descriptions and canonical paths. */
export const PAGES = {
  home: {
    path: '/',
    title: 'Precious Butterflies Child Care | Daycare & Preschool in Edison, NJ',
    description:
      'Quality child care in Edison, NJ for infants through kindergarten, plus after care, drop-in and summer camp. NJ-certified teachers, member of NAEYC. Call 732-339-0021.',
  },
  programs: {
    path: '/programs/',
    title: 'Programs: Infants to Kindergarten, After Care & Summer Camp | Precious Butterflies',
    description:
      'Compare our child care programs in Edison, NJ: infants, toddlers, preschool, kindergarten, after care (ages 5 to 12), drop-in (ages 1 to 12) and summer camp.',
  },
  infants: {
    path: '/programs/infants/',
    title: 'Infant Care in Edison, NJ | Precious Butterflies Child Care',
    description:
      'A warm, loving infant room with the same two caregivers all day, tummy time, music and cuddles. Schedule a tour of our Edison, NJ child care center.',
  },
  toddlers: {
    path: '/programs/toddlers/',
    title: 'Toddler Program in Edison, NJ | Precious Butterflies Child Care',
    description:
      'Our toddler program uses sign language every day, with songs, dance, dramatic play, crafts, shapes, colors, letters and numbers. Edison, NJ.',
  },
  preschool: {
    path: '/programs/preschool/',
    title: 'Preschool in Edison, NJ | Precious Butterflies Child Care',
    description:
      'Preschool that builds letters, numbers, calendar skills and manners so children are ready for the “Big Room.” NJ-certified teachers in Edison, NJ.',
  },
  kindergarten: {
    path: '/programs/kindergarten/',
    title: 'Private Kindergarten in Edison, NJ | Precious Butterflies Child Care',
    description:
      'Kindergarten following Common Core Curricular Standards with Balanced Literacy, phonics, spelling, handwriting and math. Edison, NJ.',
  },
  aftercare: {
    path: '/programs/after-care/',
    title: 'After School Care (Ages 5–12) in Edison, NJ | Precious Butterflies',
    description:
      'After care until 6pm for ages 5 to 12 with homework help, an afternoon snack and pickup at the Lindeneau Elementary bus stop. Edison, NJ.',
  },
  dropin: {
    path: '/programs/drop-in/',
    title: 'Drop-in Child Care (Ages 1–12), 7am–6pm | Precious Butterflies Edison, NJ',
    description:
      'Drop-in child care for ages 1 to 12, 7am to 6pm, for school closings, job interviews, errands, emergencies or a day to relax. Edison, NJ.',
  },
  summercamp: {
    path: '/programs/summer-camp/',
    title: 'Summer Camp in Edison, NJ | Precious Butterflies Child Care',
    description: 'A summer program for the summer break at Precious Butterflies Child Care in Edison, NJ.',
  },
  safety: {
    path: '/safety/',
    title: 'Safety & Security | Precious Butterflies Child Care, Edison, NJ',
    description:
      'Background-checked staff, CPR and First Aid training, video surveillance, magnetic locks and a family entry code. Your child’s safety is our number one priority.',
  },
  about: {
    path: '/about/',
    title: 'About Us: Our Philosophy & Parent Testimonials | Precious Butterflies',
    description:
      'Learn about the philosophy behind Precious Butterflies Child Care in Edison, NJ, and read what our families say about us.',
  },
  parentinfo: {
    path: '/parent-info/',
    title: 'Parent Info: Forms, Calendars, Health & Meals | Precious Butterflies',
    description:
      'Enrollment forms, calendars, newsletters, child health and immunization requirements, and CACFP meal information for Precious Butterflies families.',
  },
  news: {
    path: '/news/',
    title: 'News and Updates | Precious Butterflies Child Care',
    description: 'News, newsletters and updates from Precious Butterflies Child Care in Edison, NJ.',
  },
  photos: {
    path: '/photos/',
    title: 'Our Photos | Precious Butterflies Child Care, Edison, NJ',
    description: 'A peek inside our days at Precious Butterflies: crafts, outdoor play, field trips, Halloween and time together.',
  },
  enroll: {
    path: '/enroll/',
    title: 'Enrollment & Schedule a Tour | Precious Butterflies Child Care',
    description:
      'Now enrolling infant through kindergarten in Edison, NJ. Fill out our enrollment form or call 732-339-0021 to schedule a tour. Space is limited.',
  },
  contact: {
    path: '/contact/',
    title: 'Contact & Location | Precious Butterflies Child Care, Edison, NJ',
    description:
      'Visit us at 2050 Woodbridge Ave., Edison, NJ 08817. Call 732-339-0021, fax 848-202-1333, or send us a message.',
  },
  employment: {
    path: '/employment/',
    title: 'Employment: Join Our Team | Precious Butterflies Child Care',
    description: 'Interested in working at Precious Butterflies Child Care in Edison, NJ? Send us your application and resume.',
  },
  thankyou: { path: '/thank-you/', title: 'Thank You | Precious Butterflies Child Care', description: 'Thank you for your enrollment form.', noindex: true },
  thankyoucontact: { path: '/thank-you-contact/', title: 'Thank You | Precious Butterflies Child Care', description: 'Thank you for contacting us.', noindex: true },
  thankyoujob: { path: '/thank-you-application/', title: 'Thank You | Precious Butterflies Child Care', description: 'Thank you for your application.', noindex: true },
  privacy: { path: '/privacy-policy/', title: 'Privacy Policy | Precious Butterflies Child Care', description: 'Privacy policy for the Precious Butterflies Child Care website.' },
  notfound: { path: '/404', title: 'Page Not Found | Precious Butterflies Child Care', description: 'This page could not be found.', noindex: true },
} as const;

export type PageKey = keyof typeof PAGES;
