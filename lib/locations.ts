/**
 * Single source of truth for every consultation location and its hours.
 *
 * All times are minutes from midnight IST. The live status pill, the week
 * chart, the booking form, schema.org JSON-LD and the llms files all derive
 * from this file — do not hard-code hours anywhere else.
 *
 * Poster-accurate session data:
 * - Main clinic (MGLGC): Mon–Fri 10 am–12 pm and 4 pm–6 pm (unchanged)
 * - KHMS, Kandivali West: Mon 5–6 pm, Thu 5–6 pm
 * - GSM, Borivali West: Tue 4–5 pm, Thu 10:30–11:30 am
 */

export interface SessionSpec {
  /** 0 = Sunday … 6 = Saturday */
  day: number;
  /** minutes from midnight IST */
  start: number;
  end: number;
}

export interface ConsultingLocation {
  id: "main" | "khms" | "gsm";
  /** Short label for the live pill, chart legend and booking form — "MGLGC". */
  short: string;
  /** Display name as on the doctor's poster. */
  name: string;
  /** Full name including trust/organisation detail, for cards and schema. */
  fullName: string;
  /** "Main clinic" or "Satellite clinic" — shown as a small tag. */
  kind: string;
  area: string;
  areaShort: string;
  address: string;
  /** Shortened display variant — only the main clinic needs one. */
  addressShort?: string;
  pincode: string;
  geo: { lat: number; lng: number };
  mapsUrl: string;
  /** CID-based embed — shows the actual Google Maps business profile, not a coordinate pin. */
  embedUrl: string;
  sessions: SessionSpec[];
  /** Week-chart colour token (solid palette colours only). */
  color: string;
}

const mainSessions: SessionSpec[] = [1, 2, 3, 4, 5].flatMap((day) => [
  { day, start: 600, end: 720 }, // 10:00–12:00
  { day, start: 960, end: 1080 }, // 16:00–18:00
]);

export const LOCATIONS: ConsultingLocation[] = [
  {
    id: "main",
    short: "MGLGC",
    name: "Mumbai Gastro-Liver and Gynaec Centre",
    fullName: "Mumbai Gastro-Liver and Gynaec Centre",
    kind: "Main clinic",
    area: "Borivali West",
    areaShort: "Borivali",
    address:
      "A-wing 301/302, Swastik Building, Swami Vivekanand Road (S.V. Road), next to Vijay Sales, opp. Bharat Petroleum, Dattani Nagar, Borivali West, Mumbai 400092",
    addressShort:
      "A-wing 301/302, Swastik Building, S.V. Road, Borivali West, Mumbai 400092",
    pincode: "400092",
    geo: { lat: 19.21765, lng: 72.85177 },
    mapsUrl: "https://maps.app.goo.gl/xi31GTXiCpaQ9U7p7",
    embedUrl: "https://www.google.com/maps?cid=1918450315000055199&hl=en&output=embed",
    sessions: mainSessions,
    color: "#B93A69",
  },
  {
    id: "khms",
    short: "KHMS",
    name: "KHMS – Hitwardhak Memorial Trust",
    fullName:
      "KHMS – Hitwardhak Memorial Trust (Shree Kandivali Hitwardhak Mandal Hospital)",
    kind: "Also consults here",
    area: "Kandivali West",
    areaShort: "Kandivali",
    address:
      "Shree Kandivali Hitwardhak Mandal Hospital, S.V. Road, Kandivali West, Mumbai 400067",
    pincode: "400067",
    geo: { lat: 19.2006807, lng: 72.8486316 },
    mapsUrl: "https://maps.app.goo.gl/4ESccMaXY9quWZ987",
    embedUrl: "https://www.google.com/maps?cid=13849902626083798266&hl=en&output=embed",
    sessions: [
      { day: 1, start: 1020, end: 1080 }, // Mon 17:00–18:00
      { day: 4, start: 1020, end: 1080 }, // Thu 17:00–18:00
    ],
    color: "#5E2A2C",
  },
  {
    id: "gsm",
    short: "GSM",
    name: "GSM – Jyoti Dalal Medical Centre",
    fullName:
      "GSM – Jyoti Dalal Medical Centre (Gujarati Seva Mandal)",
    kind: "Also consults here",
    area: "Borivali West",
    areaShort: "Borivali",
    address: "Jambhli Galli, Borivali West (opposite Derasar), Mumbai 400092",
    pincode: "400092",
    geo: { lat: 19.2272113, lng: 72.8541095 },
    mapsUrl: "https://maps.app.goo.gl/BbjgjMD6tHro4RjA8",
    embedUrl: "https://www.google.com/maps?cid=6205421724882800060&hl=en&output=embed",
    sessions: [
      { day: 2, start: 960, end: 1020 }, // Tue 16:00–17:00
      { day: 4, start: 630, end: 690 }, // Thu 10:30–11:30
    ],
    color: "#E9A9BF",
  },
];

export const MAIN_LOCATION = LOCATIONS[0];

export const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DAY_LONG = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
export const DAY_SCHEMA = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** "10 am" / "10:30 am" / "5 pm" / "12 pm" from minutes from midnight. */
export function fmtTime(min: number): string {
  const h24 = Math.floor(min / 60);
  const m = min % 60;
  const ap = h24 < 12 ? "am" : "pm";
  const h = h24 % 12 || 12;
  return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`;
}

/** "10 am–12 pm" / "4–6 pm" compact range — drops a repeated meridiem. */
export function fmtRange(start: number, end: number): string {
  const a = fmtTime(start);
  const b = fmtTime(end);
  const apA = a.endsWith("am") ? "am" : "pm";
  const apB = b.endsWith("am") ? "am" : "pm";
  if (apA === apB) return `${a.slice(0, -3)}–${b}`;
  return `${a}–${b}`;
}

/** "10 am to 12 pm" long range. */
export function fmtRangeLong(start: number, end: number): string {
  return `${fmtTime(start)} to ${fmtTime(end)}`;
}

/** Sessions for one location on one weekday, sorted by start time. */
export function sessionsOn(loc: ConsultingLocation, day: number): SessionSpec[] {
  return loc.sessions.filter((s) => s.day === day).sort((a, b) => a.start - b.start);
}

/** Distinct weekdays a location consults on, sorted Mon-first. */
export function consultingDays(loc: ConsultingLocation): number[] {
  return [...new Set(loc.sessions.map((s) => s.day))].sort(
    (a, b) => ((a + 6) % 7) - ((b + 6) % 7),
  );
}

/**
 * Compact hours label generated from the sessions, e.g.
 * "Mon–Fri · 10 am–12 pm, 4–6 pm" · "Mon and Thu · 5–6 pm" ·
 * "Tue · 4–5 pm, Thu · 10:30–11:30 am".
 */
export function hoursLabel(loc: ConsultingLocation): string {
  const days = consultingDays(loc);
  const sig = (d: number) =>
    sessionsOn(loc, d)
      .map((s) => `${s.start}-${s.end}`)
      .join("+");
  const sameTimes = days.every((d) => sig(d) === sig(days[0]));
  if (sameTimes) {
    const ranges = sessionsOn(loc, days[0])
      .map((s) => fmtRange(s.start, s.end))
      .join(", ");
    return `${daySpanLabel(days)} · ${ranges}`;
  }
  return days
    .map(
      (d) =>
        `${DAY_SHORT[d]} · ${sessionsOn(loc, d)
          .map((s) => fmtRange(s.start, s.end))
          .join(", ")}`,
    )
    .join(", ");
}

/** "Mon–Fri" for contiguous weekday runs, "Mon and Thu" otherwise. */
function daySpanLabel(days: number[]): string {
  const monFirst = [...days].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
  const contiguous =
    monFirst.length > 1 &&
    monFirst.every((d, i) => i === 0 || d === monFirst[i - 1] + 1);
  if (monFirst.length === 1) return DAY_SHORT[monFirst[0]];
  if (contiguous) return `${DAY_SHORT[monFirst[0]]}–${DAY_SHORT[monFirst[monFirst.length - 1]]}`;
  if (monFirst.length === 2) return `${DAY_SHORT[monFirst[0]]} and ${DAY_SHORT[monFirst[1]]}`;
  return monFirst.map((d) => DAY_SHORT[d]).join(", ");
}

/** Long hours label, e.g. "Monday to Friday · 10 am to 12 pm and 4 pm to 6 pm". */
export function hoursLabelLong(loc: ConsultingLocation): string {
  const days = consultingDays(loc);
  const sig = (d: number) =>
    sessionsOn(loc, d)
      .map((s) => `${s.start}-${s.end}`)
      .join("+");
  const sameTimes = days.every((d) => sig(d) === sig(days[0]));
  if (sameTimes) {
    const ranges = sessionsOn(loc, days[0])
      .map((s) => fmtRangeLong(s.start, s.end))
      .join(" and ");
    const contiguous =
      days.length > 1 && days.every((d, i) => i === 0 || d === days[i - 1] + 1);
    const span = contiguous
      ? `${DAY_LONG[days[0]]} to ${DAY_LONG[days[days.length - 1]]}`
      : days.map((d) => DAY_LONG[d]).join(" and ");
    return `${span} · ${ranges}`;
  }
  return days
    .map(
      (d) =>
        `${DAY_LONG[d]} ${sessionsOn(loc, d)
          .map((s) => fmtRangeLong(s.start, s.end))
          .join(" and ")}`,
    )
    .join(" · ");
}

/** Per-day rows for location cards: [{ day: "Monday", times: "10 am to 12 pm · 4 pm to 6 pm" }] */
export function dayRows(loc: ConsultingLocation): { day: string; times: string }[] {
  return consultingDays(loc).map((d) => ({
    day: DAY_LONG[d],
    times: sessionsOn(loc, d)
      .map((s) => fmtRangeLong(s.start, s.end))
      .join(" · "),
  }));
}

/** schema.org openingHoursSpecification entries, grouped by identical times. */
export function openingHoursSpec(loc: ConsultingLocation) {
  const groups = new Map<string, { start: number; end: number; days: number[] }>();
  for (const s of loc.sessions) {
    const key = `${s.start}-${s.end}`;
    const g = groups.get(key) ?? { start: s.start, end: s.end, days: [] };
    if (!g.days.includes(s.day)) g.days.push(s.day);
    groups.set(key, g);
  }
  const hhmm = (min: number) =>
    `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
  return [...groups.values()].map((g) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: g.days.sort((a, b) => a - b).map((d) => DAY_SCHEMA[d]),
    opens: hhmm(g.start),
    closes: hhmm(g.end),
  }));
}

/** IST clock parts for "now". */
export function istParts(now = new Date()): { day: number; minutes: number } {
  const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  return { day: ist.getDay(), minutes: ist.getHours() * 60 + ist.getMinutes() };
}

export interface LiveStatus {
  open: boolean;
  text: string;
}

/**
 * Where-is-she-now status.
 *
 * Overlap rule: several satellite slots sit inside the main clinic's
 * advertised hours (e.g. Mon 5–6 pm at KHMS falls inside the main clinic's
 * 4–6 pm). During an overlap the satellite wins, because that specific
 * one-hour slot is where she has physically committed to be. The main
 * clinic's displayed hours are unchanged either way.
 */
export function liveStatus(day: number, minutes: number): LiveStatus {
  const active: { loc: ConsultingLocation; s: SessionSpec }[] = [];
  for (const loc of LOCATIONS)
    for (const s of loc.sessions)
      if (s.day === day && minutes >= s.start && minutes < s.end) active.push({ loc, s });
  active.sort(
    (a, b) =>
      (a.loc.id === "main" ? 1 : 0) - (b.loc.id === "main" ? 1 : 0) || a.s.start - b.s.start,
  );
  if (active.length) {
    const { loc, s } = active[0];
    return {
      open: true,
      text: `At ${loc.short} ${loc.areaShort} now · until ${fmtTime(s.end)}`,
    };
  }
  for (let offset = 0; offset < 7; offset++) {
    const dd = (day + offset) % 7;
    const upcoming: { loc: ConsultingLocation; s: SessionSpec }[] = [];
    for (const loc of LOCATIONS)
      for (const s of loc.sessions)
        if (s.day === dd && (offset > 0 || s.start > minutes)) upcoming.push({ loc, s });
    if (upcoming.length) {
      upcoming.sort((a, b) => a.s.start - b.s.start);
      const { loc, s } = upcoming[0];
      const when = offset === 0 ? "today" : offset === 1 ? "tomorrow" : DAY_SHORT[dd];
      return {
        open: false,
        text: `Next: ${loc.short} ${loc.areaShort} · ${when} ${fmtTime(s.start)}`,
      };
    }
  }
  return { open: false, text: "Consultations resume Monday" };
}
