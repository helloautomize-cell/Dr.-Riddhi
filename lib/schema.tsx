import { site } from "./site-config";
import { videoPoster, videoSrc, type SiteVideo } from "./videos";
import { LOCATIONS, openingHoursSpec, type ConsultingLocation } from "./locations";

export const CLINIC_ID = `${site.url}/#clinic`;
export const SITE_ID = `${site.url}/#website`;
export const DOCTOR_ID = `${site.url}/#physician`;

/** Stable entity ids for each consultation location. The main clinic keeps
 *  the historical #clinic id so existing references never break. */
export const CLINIC_IDS: Record<ConsultingLocation["id"], string> = {
  main: CLINIC_ID,
  khms: `${site.url}/#clinic-khms`,
  gsm: `${site.url}/#clinic-gsm`,
};

/** MMC registration as a schema.org PropertyValue. */
const mmcIdentifier = {
  "@type": "PropertyValue",
  propertyID: "Maharashtra Medical Council Registration",
  value: site.registration,
};

/** One MedicalClinic entity per consultation location. */
function medicalClinicLd(loc: ConsultingLocation) {
  const isMain = loc.id === "main";
  return {
    "@type": "MedicalClinic",
    "@id": CLINIC_IDS[loc.id],
    name: isMain ? `${site.doctor} - ${loc.fullName}` : loc.fullName,
    ...(isMain
      ? {
          description: `${site.role} at ${loc.fullName}, ${loc.area}, ${site.city}. Periods, PCOS, pregnancy plans, menopause and keyhole surgery.`,
          url: `${site.url}/`,
          image: `${site.url}/images/profile.webp`,
          email: site.email,
          priceRange: "₹₹",
          sameAs: [loc.mapsUrl, site.socials.instagram, site.socials.youtube],
          isAcceptingNewPatients: true,
          availableLanguage: site.languages ?? ["English", "Hindi"],
          areaServed: ["Borivali", "Kandivali", "Dahisar", "Malad", "Goregaon", "Mira Road", "Bhayandar", "Mumbai"].map((name) => ({ "@type": "Place", name })),
          availableService: [
            "Gynaecology consultation",
            "Laparoscopic surgery",
            "Hysteroscopic surgery",
            "PCOS and period care",
            "Endometriosis treatment",
            "Fibroid and ovarian cyst treatment",
            "Preconception and fertility evaluation",
            "Pap smear and HPV vaccination",
            "Menopause care",
          ].map((name) => ({ "@type": "MedicalProcedure", name })),
          founder: { "@id": DOCTOR_ID },
        }
      : {
          description: `Consultation location of ${site.doctor}, ${site.role} — ${loc.area}.`,
          url: `${site.url}/your-first-visit/#locations`,
        }),
    identifier: isMain ? mmcIdentifier : undefined,
    telephone: site.phones[0].label,
    medicalSpecialty: ["Gynecologic", "Obstetric"],
    address: {
      "@type": "PostalAddress",
      streetAddress: isMain
        ? "A-wing 301/302, Swastik Building, S.V. Road, Dattani Nagar"
        : loc.address.replace(/, Mumbai.*$/, ""),
      addressLocality: loc.area,
      addressRegion: "Maharashtra",
      postalCode: loc.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: loc.geo.lat,
      longitude: loc.geo.lng,
    },
    openingHoursSpecification: openingHoursSpec(loc),
    hasMap: loc.mapsUrl,
  };
}

/** The physician herself, linked to every place she consults. */
function physicianPersonLd() {
  return {
    "@type": ["Physician", "Person"],
    "@id": DOCTOR_ID,
    name: site.doctor,
    jobTitle: site.role,
    image: `${site.url}/images/profile.webp`,
    url: `${site.url}/about/`,
    identifier: mmcIdentifier,
    medicalSpecialty: ["Gynecologic", "Obstetric"],
    knowsLanguage: site.languages ?? ["English", "Hindi"],
    knowsAbout: ["PCOS", "endometriosis", "uterine fibroids", "ovarian cysts", "laparoscopy", "hysteroscopy", "preconception care", "fertility evaluation", "cervical cancer screening", "HPV vaccination", "menopause"],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "MBBS", credentialCategory: "degree" },
      { "@type": "EducationalOccupationalCredential", name: "DNB (Obstetrics and Gynaecology)", credentialCategory: "degree", recognizedBy: { "@type": "Organization", name: "National Board of Examinations, New Delhi" } },
      { "@type": "EducationalOccupationalCredential", name: "FMAS (Fellowship in Minimal Access Surgery)", credentialCategory: "fellowship" },
      { "@type": "EducationalOccupationalCredential", name: "Advanced Diploma in ART and Reproductive Medicine", credentialCategory: "diploma", recognizedBy: { "@type": "Organization", name: "University Hospital Schleswig-Holstein, Kiel, Germany" } },
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Pravara Institute of Medical Sciences, Loni" },
      { "@type": "Hospital", name: "Dr Babasaheb Ambedkar Memorial Hospital, Central Railway, Byculla" },
    ],
    award: "First prize, best paper in High Risk Obstetrics, 48th Annual Conference of MOGS (2020)",
    sameAs: [site.socials.instagram, site.socials.youtube],
    worksFor: LOCATIONS.map((l) => ({ "@id": CLINIC_IDS[l.id] })),
  };
}

/**
 * Practice graph: one Physician entity linked to three MedicalClinic
 * entities (main clinic + KHMS + GSM), each with its own address, geo
 * and openingHoursSpecification. Returned as a flat array — spread it
 * into the JsonLd data list.
 */
export function physicianClinicLd() {
  return [physicianPersonLd(), ...LOCATIONS.map(medicalClinicLd)];
}

export function webSiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${site.url}/`,
    name: `${site.doctor} — ${site.role}`,
    publisher: { "@id": CLINIC_ID },
    inLanguage: "en-IN",
  };
}

/**
 * BreadcrumbList — items: [{ label, path? }]; the last item is the current page
 * and may have no path. Google requires `item` (a URL) on every other item, so a
 * middle item without a page (e.g. the "Legal" label) is left out of the schema
 * and the positions are renumbered. The visible trail can still show it.
 */
export function breadcrumbLd(items: { label: string; path?: string }[]) {
  const last = items.length - 1;
  const kept = items.filter((c, i) => i === last || Boolean(c.path));
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: kept.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.path ? { item: `${site.url}${c.path}` } : {}),
    })),
  };
}

/** MedicalWebPage for treatment/health info pages. */
export function medicalWebPageLd({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${site.url}${path}#page`,
    url: `${site.url}${path}`,
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": CLINIC_ID },
    lastReviewed: site.reviewedIso,
    reviewedBy: { "@id": DOCTOR_ID },
    medicalAudience: { "@type": "MedicalAudience", audienceType: "Patient" },
  };
}

/** Article schema for learn posts. */
export function articleLd({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${site.url}${path}#article`,
    headline: title,
    description,
    inLanguage: "en-IN",
    url: `${site.url}${path}`,
    image: `${site.url}/images/profile.webp`,
    datePublished: site.reviewedIso,
    dateModified: site.reviewedIso,
    isPartOf: { "@id": SITE_ID },
    author: {
      "@type": "Person",
      "@id": DOCTOR_ID,
      name: site.doctor,
      jobTitle: site.role,
    },
    publisher: { "@id": CLINIC_ID },
  };
}

/** VideoObject for one hosted explainer video. */
export function videoLd(v: SiteVideo) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${site.url}/learn/#video-${v.slug}`,
    name: v.title,
    description: `${v.title} A short explainer by ${site.doctor}, ${site.role} in ${site.area}, ${site.city}.`,
    thumbnailUrl: `${site.url}${videoPoster(v)}`,
    contentUrl: `${site.url}${videoSrc(v)}`,
    uploadDate: "2026-11-17",
    duration: v.durationIso,
    inLanguage: "en-IN",
    isPartOf: { "@id": SITE_ID },
    author: { "@id": DOCTOR_ID },
  };
}

/** FAQPage from { q, a } items. */
export function faqPageLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/** Renders a JSON-LD script tag. Accepts one object or an array merged into @graph. */
export function JsonLd({ data }: { data: object | object[] }) {
  const json = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data.map((d) => stripContext(d)) }
    : data;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

function stripContext(obj: object) {
  const { "@context": _drop, ...rest } = obj as Record<string, unknown>;
  return rest;
}
