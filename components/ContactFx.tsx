"use client";
import { useEffect } from "react";
import { validateBooking } from "@/lib/booking";
import { bookingWhatsappUrl } from "@/lib/whatsapp";

/** Contact page — weekday day-picks + booking form → prefilled WhatsApp message. */
export default function ContactFx() {
  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector(s) as T | null;

    /* next 8 weekdays as day picks */
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const out: Date[] = [];
    const dt = new Date(now);
    while (out.length < 8) {
      const w = dt.getDay();
      if (w >= 1 && w <= 5) out.push(new Date(dt));
      dt.setDate(dt.getDate() + 1);
    }
    const W = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const days = $("#days");
    if (days) {
      days.innerHTML = out
        .map(
          (x, i) =>
            `<label><input type="radio" name="day" value="${x.toDateString()}" ${i === 0 ? "checked" : ""}><span style="flex-direction:column;padding:8px 14px">${
              i === 0 && x.getDate() === now.getDate() ? "Today" : W[x.getDay()]
            }<small>${x.getDate()} ${M[x.getMonth()]}</small></span></label>`
        )
        .join("");
    }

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
      const values = {
        name: str("name"),
        phone: str("phone"),
        reason: str("reason"),
        day: str("day"),
        dayLabel: checked("day"),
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
    };
  }, []);
  return null;
}
