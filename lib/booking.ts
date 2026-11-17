import { site } from "./site-config";

/** Normalised booking-form values, keyed by the form's name attributes plus
 *  the human-readable text of the chosen radio options. */
export interface BookingValues {
  name: string;
  phone: string;
  reason: string;
  /** raw radio value (Date#toDateString); empty means flexible */
  day: string;
  /** visible text of the chosen day chip, e.g. "Today" or "Tue" */
  dayLabel: string;
  /** visible text of the chosen slot, e.g. "Morning 10 am to 12 pm" */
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
  if (v.day) {
    const d = new Date(v.day);
    if (isNaN(d.getTime())) errs.day = "Please pick a day.";
    else if (!(site.opd.days as readonly number[]).includes(d.getDay()))
      errs.day = `${site.doctor} does not consult on ${WEEKDAYS[d.getDay()]}s. Please choose another day.`;
  }
  if (!v.consent) errs.consent = "Please tick the consent box so the clinic can contact you.";
  return errs;
}
