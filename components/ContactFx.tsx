"use client";
import { useEffect } from "react";
import { validateBooking } from "@/lib/booking";
import { bookingWhatsappUrl } from "@/lib/whatsapp";
import {
  LOCATIONS,
  MAIN_LOCATION,
  consultingDays,
  sessionsOn,
  fmtRangeLong,
  type ConsultingLocation,
} from "@/lib/locations";

/** Contact page — location-aware day/slot picks + booking form → prefilled WhatsApp message. */
export default function ContactFx() {
  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T | null;

    const W = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

    const daysBox = $("#days");
    const slotsBox = $("#slots");
    const locSel = $("#fl") as HTMLSelectElement | null;

    const currentLoc = (): ConsultingLocation =>
      LOCATIONS.find((l) => l.id === locSel?.value) ?? MAIN_LOCATION;

    /* next 8 dates the chosen location consults on (IST) */
    const buildDays = () => {
      if (!daysBox) return;
      const valid = consultingDays(currentLoc());
      const out: Date[] = [];
      const dt = new Date(now);
      while (out.length < 8) {
        if (valid.includes(dt.getDay())) out.push(new Date(dt));
        dt.setDate(dt.getDate() + 1);
      }
      daysBox.innerHTML = out
        .map(
          (x, i) =>
            `<label><input type="radio" name="day" value="${x.toDateString()}" ${i === 0 ? "checked" : ""}><span style="flex-direction:column;padding:8px 14px">${
              i === 0 && x.getDate() === now.getDate() ? "Today" : W[x.getDay()]
            }<small>${x.getDate()} ${M[x.getMonth()]}</small></span></label>`,
        )
        .join("");
    };

    /* slots for the chosen location on the currently picked day */
    const buildSlots = () => {
      if (!slotsBox) return;
      const loc = currentLoc();
      const picked = daysBox?.querySelector<HTMLInputElement>('input[name="day"]:checked');
      const dow = picked ? new Date(picked.value).getDay() : consultingDays(loc)[0];
      const part = (start: number) => (start < 720 ? "Morning" : start < 960 ? "Afternoon" : "Evening");
      slotsBox.innerHTML = sessionsOn(loc, dow)
        .map(
          (s, i) =>
            `<label><input type="radio" name="slot" value="${s.start}-${s.end}" ${i === 0 ? "checked" : ""}><span>${fmtRangeLong(s.start, s.end)}<small>${part(s.start)}</small></span></label>`,
        )
        .join("");
    };

    const rebuild = () => {
      buildDays();
      buildSlots();
    };
    rebuild();
    locSel?.addEventListener("change", rebuild);
    const onDayChange = (e: Event) => {
      if ((e.target as HTMLInputElement).name === "day") buildSlots();
    };
    daysBox?.addEventListener("change", onDayChange);

    const bf = $("#bf") as HTMLFormElement | null;
    if (!bf) return;
    const sentp = $(".sentp") as HTMLElement | null;
    const errsBox = $("#errs") as HTMLElement | null;

    const mark = (el: HTMLElement | null, bad: boolean) => {
      if (el) el.style.boxShadow = bad ? "inset 0 0 0 2px #C8452F" : "";
    };
    const clearMarks = () =>
      ["#fn", "#fp", "#fc", "#days"].forEach((s) => mark($(s), false));

    const onSubmit = (e: Event) => {
      e.preventDefault();
      clearMarks();
      const fd = new FormData(bf);
      const str = (k: string) => String(fd.get(k) ?? "");
      const checked = (name: string) =>
        ((bf.querySelector(`input[name="${name}"]:checked`)?.closest("label") as HTMLElement | null)?.innerText ?? "").replace(/\s+/g, " ").trim();
      const consentEl = bf.querySelector<HTMLInputElement>(".consent input");
      const loc = currentLoc();
      const values = {
        name: str("name"),
        phone: str("phone"),
        reason: str("reason"),
        location: loc.id,
        locationLabel: `${loc.short} · ${loc.area}`,
        day: str("day"),
        dayLabel: checked("day"),
        slot: str("slot"),
        slotLabel: checked("slot"),
        msg: str("msg"),
        consent: !!consentEl?.checked,
      };
      const errs = validateBooking(values);
      const keys = Object.keys(errs) as (keyof typeof errs)[];
      if (keys.length) {
        mark($("#fn"), !!errs.name);
        mark($("#fp"), !!errs.phone);
        mark($("#days"), !!errs.day);
        mark(consentEl ?? null, !!errs.consent);
        if (errsBox) {
          const FIELD: Record<keyof typeof errs, { id: string; label: string }> = {
            name: { id: "fn", label: "Your name" },
            phone: { id: "fp", label: "Mobile number" },
            day: { id: "days", label: "Preferred day" },
            consent: { id: "fc", label: "Consent" },
          };
          errsBox.innerHTML =
            "<b>Please fix:</b><ul>" +
            keys.map((k) => `<li><a href="#${FIELD[k].id}">${errs[k]}</a></li>`).join("") +
            "</ul>";
          errsBox.hidden = false;
          errsBox.focus();
        }
        return;
      }
      if (errsBox) errsBox.hidden = true;
      const url = bookingWhatsappUrl(values);
      const coarse = matchMedia("(pointer: coarse)").matches;
      if (coarse) {
        window.location.href = url;
      } else {
        const w = window.open(url, "_blank", "noopener,noreferrer");
        if (!w) window.location.href = url;
      }
      const again = $("#wa-again") as HTMLAnchorElement | null;
      if (again) again.href = url;
      if (sentp) {
        bf.hidden = true;
        sentp.hidden = false;
        ($(".sentp-h") as HTMLElement | null)?.focus();
      }
    };

    const onEdit = () => {
      if (!sentp) return;
      sentp.hidden = true;
      bf.hidden = false;
      ($("#fn") as HTMLElement | null)?.focus();
    };

    bf.addEventListener("submit", onSubmit);
    $("#edit-details")?.addEventListener("click", onEdit);
    return () => {
      bf.removeEventListener("submit", onSubmit);
      $("#edit-details")?.removeEventListener("click", onEdit);
      locSel?.removeEventListener("change", rebuild);
      daysBox?.removeEventListener("change", onDayChange);
    };
  }, []);
  return null;
}
