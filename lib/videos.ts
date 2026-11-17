/**
 * Dr. Riddhi's self-hosted videos: 16 short explainers that play in the
 * on-site modal player (see components/VideoGallery.tsx).
 * Files live in /public/videos: `<slug>.mp4` + `<slug>-poster.webp` (540x960).
 * `treatments` lists the treatment-page slugs each video also appears on.
 */

export type VideoTopic =
  | "Periods"
  | "Fertility"
  | "Pregnancy"
  | "Contraception"
  | "PCOS"
  | "Fibroids"
  | "Cancer screening";

export interface SiteVideo {
  slug: string;
  title: string;
  topic: VideoTopic;
  /** display length, e.g. "0:56" */
  length: string;
  /** ISO 8601 duration for VideoObject schema */
  durationIso: string;
  /** treatment page slugs this video is embedded on */
  treatments: string[];
}

export const VIDEOS: SiteVideo[] = [
  { slug: "fibroids-surgery", title: "Does a fibroid always mean removing the uterus?", topic: "Fibroids", length: "0:56", durationIso: "PT56S", treatments: ["fibroids", "keyhole-surgery"] },
  { slug: "pcos-pregnancy", title: "PCOS: can I get pregnant naturally?", topic: "PCOS", length: "1:12", durationIso: "PT1M12S", treatments: ["pcos"] },
  { slug: "period-hygiene", title: "Period products: are you using the right absorbency?", topic: "Periods", length: "1:11", durationIso: "PT1M11S", treatments: ["period-problems"] },
  { slug: "copper-t-myth", title: "Myth: can a Copper-T travel to the heart?", topic: "Contraception", length: "0:39", durationIso: "PT39S", treatments: [] },
  { slug: "infertility-couple", title: "Infertility is a couple issue", topic: "Fertility", length: "0:16", durationIso: "PT16S", treatments: ["fertility-check"] },
  { slug: "fertile-window", title: "Your fertile window: when to try", topic: "Fertility", length: "0:42", durationIso: "PT42S", treatments: ["fertility-check", "planning-a-pregnancy"] },
  { slug: "heavy-periods", title: "Heavy periods: red flags and when to see a doctor", topic: "Periods", length: "0:45", durationIso: "PT45S", treatments: ["period-problems"] },
  { slug: "pad-hygiene", title: "Pad hygiene: change often, avoid infection", topic: "Periods", length: "0:43", durationIso: "PT43S", treatments: ["period-problems"] },
  { slug: "condom-mistakes", title: "5 condom mistakes", topic: "Contraception", length: "0:53", durationIso: "PT53S", treatments: [] },
  { slug: "vitamin-d-male-fertility", title: "Vitamin D and male fertility", topic: "Fertility", length: "0:48", durationIso: "PT48S", treatments: ["fertility-check", "planning-a-pregnancy"] },
  { slug: "pregnancy-abdominal-pain", title: "Lower tummy pain in pregnancy: what is normal?", topic: "Pregnancy", length: "0:58", durationIso: "PT58S", treatments: ["planning-a-pregnancy"] },
  { slug: "breast-self-check-mammography", title: "Is a monthly breast self-check enough?", topic: "Cancer screening", length: "0:44", durationIso: "PT44S", treatments: ["pap-smear-hpv-vaccine"] },
  { slug: "breast-cancer-signs", title: "Breast cancer signs beyond a lump", topic: "Cancer screening", length: "1:09", durationIso: "PT1M9S", treatments: ["pap-smear-hpv-vaccine"] },
  { slug: "cervical-cancer-hpv-vaccine", title: "Cervical cancer prevention and the HPV vaccine", topic: "Cancer screening", length: "0:52", durationIso: "PT52S", treatments: ["pap-smear-hpv-vaccine"] },
  { slug: "endometrial-cancer", title: "Endometrial cancer: risks and warning signs", topic: "Cancer screening", length: "0:57", durationIso: "PT57S", treatments: ["pap-smear-hpv-vaccine"] },
  { slug: "irregular-periods-ovulation", title: "Irregular periods, ovulation and getting pregnant", topic: "Fertility", length: "0:53", durationIso: "PT53S", treatments: ["period-problems", "fertility-check", "pcos"] },
];

/** Filter chips on the videos page, in display order. */
export const VIDEO_TOPICS: VideoTopic[] = [
  "Periods",
  "Fertility",
  "Pregnancy",
  "Contraception",
  "PCOS",
  "Fibroids",
  "Cancer screening",
];

/** Six videos for the home-page carousel — one per main topic area. */
export const HOME_VIDEOS: SiteVideo[] = [
  "fibroids-surgery",
  "pcos-pregnancy",
  "heavy-periods",
  "fertile-window",
  "copper-t-myth",
  "cervical-cancer-hpv-vaccine",
].map((slug) => VIDEOS.find((v) => v.slug === slug)!);

export const videoSrc = (v: SiteVideo) => `/videos/${v.slug}.mp4`;
export const videoPoster = (v: SiteVideo) => `/videos/${v.slug}-poster.webp`;

/** Videos related to a treatment page slug (empty for pages with none). */
export function videosFor(treatmentSlug: string): SiteVideo[] {
  return VIDEOS.filter((v) => v.treatments.includes(treatmentSlug));
}
