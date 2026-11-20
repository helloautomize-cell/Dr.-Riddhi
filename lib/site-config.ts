/**
 * Single source of truth for practice facts.
 * Items still needing the clinic's sign-off are listed in TODO_CONFIRM and
 * rendered as yellow CONFIRM chips in non-production builds.
 */

export const site = {
  doctor: "Dr. Riddhi D. Shah",
  shortName: "Dr. Riddhi",
  role: "Gynaecologist and laparoscopic surgeon",
  clinic: "Mumbai Gastro-Liver and Gynaec Centre",
  clinicShort: "MGLGC",
  tagline: "Gynaecology · Borivali West",
  brandTag: "The Chill Gynae",

  /**
   * Canonical origin used by metadata, sitemap, robots, schema and llms files.
   * Set SITE_URL on Vercel when the custom domain attaches — no code change.
   */
  url: process.env.SITE_URL ?? "https://dr-riddhi.vercel.app",

  /** Indexable by default; SITE_INDEXABLE=0 keeps a deploy dark (staging). */
  indexable: process.env.SITE_INDEXABLE !== "0",

  /** Content review stamp shown on pages and emitted in schema/llms files. */
  reviewed: "November 2026",
  reviewedIso: "2026-11-12",

  address:
    "A-wing 301/302, Swastik Building, Swami Vivekanand Road (S.V. Road), next to Vijay Sales, opp. Bharat Petroleum, Dattani Nagar, Borivali West, Mumbai 400092",
  addressShort:
    "A-wing 301/302, Swastik Building, S.V. Road, Borivali West, Mumbai 400092",
  area: "Borivali West",
  city: "Mumbai",
  pincode: "400092",
  geo: { lat: 19.21765, lng: 72.85177 },
  mapsUrl: "https://maps.app.goo.gl/xi31GTXiCpaQ9U7p7",
  reviewsUrl:
    "https://www.google.com/maps/place/Dr+Riddhi+D.Shah+-infertility+specialist+%26+Laparoscopic-Gynaecologist+in+Borivali/@19.2173326,72.851708,17z/data=!4m8!3m7!1s0x3be7b72678758c5b:0x1a9fb465a8d0859f!8m2!3d19.2173326!4d72.851708!9m1!1b1!16s%2Fg%2F11zy8rnw8r",

  phones: [
    { label: "+91 83694 91369", href: "tel:+918369491369" },
    { label: "+91 98339 93119", href: "tel:+919833993119" },
  ],
  whatsappNumber: "918369491369",
  whatsappLabel: "+91 83694 91369",
  email: "mglgc1111@gmail.com",

  // OPD hours used by the live open/closed pill (IST, minutes from midnight)
  opd: {
    days: [1, 2, 3, 4, 5], // Mon to Fri
    sessions: [
      [600, 720], // 10:00 to 12:00
      [960, 1080], // 16:00 to 18:00
    ],
    label: "Mon to Fri · 10 am to 12 pm · 4 pm to 6 pm",
    labelShort: "Monday to Friday · 10 am to 12 pm and 4 pm to 6 pm",
  },

  socials: {
    instagram: "https://www.instagram.com/thechillgynae",
    youtube: "https://youtube.com/@thechillgynae",
  },

  emergency: "Emergency? Call 108 or 112",
  footerFine:
    "Information on this site is for education and does not replace a consultation.",

  // Doctor-confirmed qualification set; short form only where space is tight.
  qualifications:
    "MBBS, DNB (OBGY), FMAS, Adv. Diploma in ART and Reproductive Medicine (Kiel, Germany)",
  qualificationsShort: "MBBS · DNB (OBGY) · FMAS · Adv. Dip. ART (Germany)",
  registration: "2017/04/0844", // Maharashtra Medical Council
  languages: null as string[] | null, // CONFIRM: languages spoken
} as const;

export const TODO_CONFIRM = [
  "Landline still in use (022 4745 4296)?",
  "Languages spoken",
  "Fees and payment methods",
  "Empanelled hospital names (never printed, wording only)",
  "Follower counts",
  "Videos to feature",
  "Visit length",
  "Review dates",
  "Pregnancy (antenatal) care offered?",
] as const;
