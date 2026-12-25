"use client";

// Loads GA4 only when the visitor has accepted all cookies (getConsent() === "all").
// Ad signals stay denied (Consent Mode v2). Nothing loads before consent.
import { useEffect, useState } from "react";
import { analyticsAllowed } from "@/lib/consent";

const GA_ID = "G-EY0BJGSEG5";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GaLoader() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(analyticsAllowed());
    const onChange = () => setAllowed(analyticsAllowed());
    window.addEventListener("consent", onChange);
    return () => window.removeEventListener("consent", onChange);
  }, []);

  useEffect(() => {
    if (!allowed || document.getElementById("ga4")) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
    const s = document.createElement("script");
    s.id = "ga4";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
  }, [allowed]);

  // Lead events (same names as our other sites): phone taps, WhatsApp taps,
  // and the booking form's "Send on WhatsApp" button. Mark them as key events in GA4.
  useEffect(() => {
    if (!allowed) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !window.gtag) return;
      const href = a.getAttribute("href") ?? "";
      const page_path = window.location.pathname;
      if (href.startsWith("tel:")) {
        window.gtag("event", "call_click", { page_path });
      } else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\/\d/.test(href)) {
        const booking = a.classList.contains("send") && page_path.startsWith("/contact");
        window.gtag("event", "whatsapp_click", { page_path, placement: booking ? "booking_form" : "link" });
        if (booking) window.gtag("event", "generate_lead", { form_type: "booking_whatsapp" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [allowed]);

  return null;
}
