import { site } from "./site-config";
import { LOCATIONS, MAIN_LOCATION, consultingDays, sessionsOn } from "./locations";

/** Normalised booking-form values, keyed by the form's name attributes plus
 *  the human-readable text of the chosen radio options. */
export interface BookingValues {
  name: string;
  phone: string;
  reason: string;
  /** location id from lib/locations (main | khms | gsm); unknown falls back to main */
  location: string;
  /** visible location label, e.g. "KHMS · Kandivali West" */
  locationLabel: string;
  /** raw radio value (Date#toDateString); empty means flexible */
  day: string;
  /** visible text of the chosen day chip, e.g. "Today" or "Tue" */
  dayLabel: string;
  /** raw slot value "start-end" in minutes from midnight, e.g. "600-720" */
  slot: string;
  /** visible text of the chosen slot, e.g. "10 am to 12 pm Morning" */
  slotLabel: string;
  msg: string;
  consent: boolean;
}

export type BookingErrors = Partial<Record<"name" | "phone" | "day" | "consent", string>>;

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Shared booking validation — used by the browser submit handler. */
export function validateBooking(v: BookingValues): BookingErrors {
  const errs: BookingErrors = {};
  const name = v.name.trim();
  if (!name) errs.name = "Please tell us your name.";
  else if (name.length < 2 || name.length > 80) errs.name = "Please check the name.";
  const digits = v.phone.replace(/^00/, "").replace(/[\s\-()+]/g, "");
  if (!v.phone.trim()) errs.phone = "Please add your mobile number.";
  else if (!/^\+?\d+$/.test(v.phone.replace(/[\s\-()]/g, "")) || digits.length < 6 || digits.length > 15)
    errs.phone = "Please check the mobile number.";
  const loc = LOCATIONS.find((l) => l.id === v.location) ?? MAIN_LOCATION;
  if (v.day) {
    const d = new Date(v.day);
    if (isNaN(d.getTime())) errs.day = "Please pick a day.";
    else if (!consultingDays(loc).includes(d.getDay()))
      errs.day = `${site.doctor} does not consult at ${loc.short} on ${WEEKDAYS[d.getDay()]}s. Please choose another day.`;
    else if (v.slot) {
      const [start, end] = v.slot.split("-").map(Number);
      const ok = sessionsOn(loc, d.getDay()).some((s) => s.start === start && s.end === end);
      if (!ok) errs.day = "That time is not available at this location on the chosen day.";
    }
  }
  if (!v.consent) errs.consent = "Please tick the consent box so the clinic can contact you.";
  return errs;
}
