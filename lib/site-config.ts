/**
 * Single source of truth for practice facts.
 * Consultation locations and hours live in lib/locations.ts — the
 * main-clinic fields below are derived from it, never duplicated.
 */
import { MAIN_LOCATION } from "./locations";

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
   * Production custom domain (www). SITE_URL can override it per environment.
   */
  url: process.env.SITE_URL ?? "https://www.meetdrriddhi.com",

  /** Indexable by default; SITE_INDEXABLE=0 keeps a deploy dark (staging). */
  indexable: process.env.SITE_INDEXABLE !== "0",

  /** Content review stamp shown on pages and emitted in schema/llms files. */
  reviewed: "November 2026",
  reviewedIso: "2026-11-12",

  address: MAIN_LOCATION.address,
  addressShort: MAIN_LOCATION.addressShort ?? MAIN_LOCATION.address,
  area: MAIN_LOCATION.area,
  city: "Mumbai",
  pincode: MAIN_LOCATION.pincode,
  geo: MAIN_LOCATION.geo,
  mapsUrl: MAIN_LOCATION.mapsUrl,
  reviewsUrl:
    "https://www.google.com/maps/place/Dr+Riddhi+D.Shah+-infertility+specialist+%26+Laparoscopic-Gynaecologist+in+Borivali/@19.2173326,72.851708,17z/data=!4m8!3m7!1s0x3be7b72678758c5b:0x1a9fb465a8d0859f!8m2!3d19.2173326!4d72.851708!9m1!1b1!16s%2Fg%2F11zy8rnw8r",

  phones: [
    { label: "+91 83694 91369", href: "tel:+918369491369" },
    { label: "+91 98339 93119", href: "tel:+919833993119" },
  ],
  whatsappNumber: "918369491369",
  whatsappLabel: "+91 83694 91369",
  email: "mglgc1111@gmail.com",

  socials: {
    instagram: "https://www.instagram.com/thechillgynae",
    youtube: "https://youtube.com/@thechillgynae",
  },

  emergency: "Emergency? Call 108 or 112",
  footerFine:
    "Information on this site is for education and does not replace a consultation.",

  // Short form only where space is tight.
  qualifications:
    "MBBS, DNB (OBGY), FMAS, Adv. Diploma in ART and Reproductive Medicine (Kiel, Germany)",
  qualificationsShort: "MBBS · DNB (OBGY) · FMAS · Adv. Dip. ART (Germany)",
  registration: "2017/04/0844", // Maharashtra Medical Council
  languages: ["English", "Hindi", "Gujarati", "Marathi"] as string[] | null,
} as const;

