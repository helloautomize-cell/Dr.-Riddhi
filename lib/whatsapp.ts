import { site } from "./site-config";
import type { BookingValues } from "./booking";

/** WhatsApp deep link with a pre-filled message built from the page title. */
export function waLink(pageTitle?: string): string {
  const msg = pageTitle
    ? `Hello, I would like to book a consultation. I was reading about ${pageTitle} on your website.`
    : "Hello, I would like to book a consultation with Dr. Riddhi D. Shah.";
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/** WhatsApp-safe text: no formatting characters or line breaks, capped length. */
const clean = (s: string) =>
  s.replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim().slice(0, 200);

const MSG_CAP = 1500;

function formatDay(raw: string): string {
  if (!raw) return "Flexible";
  const d = new Date(raw);
  if (isNaN(d.getTime())) return clean(raw);
  const utc = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  return utc.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Builds the prefilled wa.me link for the booking form.
 * The number comes from site.whatsappNumber — the only place it lives.
 */
export function bookingWhatsappUrl(v: BookingValues): string {
  const lines = [
    `Hello ${site.doctor}, I would like to request an appointment.`,
    "",
    `*Your name:* ${clean(v.name)}`,
    `*Mobile number:* ${clean(v.phone)}`,
    `*Reason for visit:* ${clean(v.reason)}`,
    `*Preferred location:* ${clean(v.locationLabel)}`,
    `*Preferred day:* ${formatDay(v.day)}`,
    `*Preferred time:* ${clean(v.slotLabel)}`,
  ];
  const msg = clean(v.msg);
  if (msg) lines.push(`*Anything you want her to know:* ${msg}`);
  if (v.consent) lines.push("", "I agree to be contacted about this appointment.");
  lines.push(`Sent from ${new URL(site.url).hostname}`);
  const text = lines.join("\n").slice(0, MSG_CAP);
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
