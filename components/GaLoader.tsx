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

  return null;
}
