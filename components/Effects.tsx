"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { istParts, liveStatus, sessionsOn, LOCATIONS } from "@/lib/locations";

/**
 * Shared page behaviours — a faithful port of 04-website-design/site.js.
 * Re-initialises on every route change so server-rendered pages behave
 * identically to the approved static design.
 */
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const $ = <T extends Element = Element>(s: string) =>
      document.querySelector<T>(s);
    const $$ = <T extends Element = Element>(s: string) => [
      ...document.querySelectorAll<T>(s),
    ];
    (window as any).$ = $;
    (window as any).$$ = $$;

    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => document.body.classList.add("on-load")),
    );

    /* menu */
    const mbs = $$(".menu-btn");
    const sheet = $("#sheet");
    const onOpen = () => {
      if (sheet) (sheet as HTMLElement).hidden = false;
    };
    const onClose = () => {
      if (sheet) (sheet as HTMLElement).hidden = true;
    };
    mbs.forEach((b) => b.addEventListener("click", onOpen));
    $("#sheetX")?.addEventListener("click", onClose);
    const sheetLinks = $$("#sheet a");
    sheetLinks.forEach((a) => a.addEventListener("click", onClose));

    /* sticky mini header */
    const mini = $("#mini");
    const onS = () => mini?.classList.toggle("on", window.scrollY > 420);
    window.addEventListener("scroll", onS, { passive: true });
    onS();

    /* live status — which location she is at now, or where she consults next.
       All session data comes from lib/locations.ts (minutes from midnight IST). */
    const { day: todayDay, minutes: nowMin } = istParts();
    const status = liveStatus(todayDay, nowMin);
    $$(".js-live").forEach((e) => (e.textContent = status.text));
    $$(".js-dot").forEach((e) => e.classList.toggle("open", status.open));

    /* week chart — all three locations per day, colour-coded lanes */
    const wk2 = $("#week");
    if (wk2) {
      const D = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const ti = (todayDay + 6) % 7;
      const pct = (m: number) => (((m - 480) / 720) * 100).toFixed(2) + "%";
      const LANE_H = 6;
      const LANE_GAP = 3;
      const laneTop = (laneIdx: number) => 3 + laneIdx * (LANE_H + LANE_GAP);
      const rows = D.map((n, i) => {
        const dow = (i + 1) % 7; // Mon=1 … Sun=0
        const segments = LOCATIONS.map((loc, laneIdx) =>
          sessionsOn(loc, dow)
            .map(
              (s) =>
                `<i class="lane" style="left:${pct(s.start)};width:calc(${pct(s.end)} - ${pct(s.start)});top:${laneTop(laneIdx)}px;height:${LANE_H}px;background:${loc.color}"></i>`,
            )
            .join(""),
        ).join("");
        const closed = segments.trim() === "";
        return `<div class="r ${i === ti ? "today" : ""}"><span>${n}</span><div class="bar">${closed ? "<em>Closed</em>" : segments}</div></div>`;
      }).join("");
      const legend =
        '<div class="wkey">' +
        LOCATIONS.map(
          (loc) =>
            `<span><i style="background:${loc.color}"></i>${loc.short} · ${loc.areaShort}</span>`,
        ).join("") +
        "</div>";
      wk2.innerHTML =
        rows +
        '<div class="ax"><span>8 am</span><span>12 pm</span><span>4 pm</span><span>8 pm</span></div>' +
        legend;
      wk2.classList.add("io");
    }

    /* location switcher — swap the embedded map and main-clinic entrance photo
       when a different location tab is picked (progressive enhancement; the
       panels themselves switch in pure CSS) */
    const locInputs = $$<HTMLInputElement>(".ltab input[data-loc]");
    const onLocPick = () => {
      const picked = locInputs.find((x) => x.checked);
      if (!picked) return;
      const panel = $(`.lpanel[data-loc="${picked.dataset.loc}"]`) as HTMLElement | null;
      const frame = $(".js-locmap") as HTMLIFrameElement | null;
      if (panel && frame) {
        const { embed, name } = panel.dataset;
        if (embed) frame.src = embed;
        if (name) frame.title = `Map: ${name}`;
      }
      $$<HTMLElement>(".js-main-only").forEach(
        (el) => (el.hidden = picked.dataset.loc !== "main"),
      );
    };
    locInputs.forEach((x) => x.addEventListener("change", onLocPick));

    /* reveal: anything with .sr or .io gets .in once visible */
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    $$(".sr,.io").forEach((el) => io.observe(el));

    /* stagger children of [data-stagger] */
    $$("[data-stagger]").forEach((p) =>
      [...p.children].forEach(
        (c, i) => ((c as HTMLElement).style.transitionDelay = i * 80 + "ms"),
      ),
    );

    /* table of contents highlight */
    const toc = $$<HTMLAnchorElement>(".toc a");
    let so: IntersectionObserver | null = null;
    if (toc.length) {
      const secs = toc
        .map((a) => $(a.getAttribute("href") || ""))
        .filter(Boolean) as Element[];
      so = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting)
              toc.forEach((a) =>
                a.classList.toggle(
                  "on",
                  a.getAttribute("href") === "#" + e.target.id,
                ),
              );
          }),
        { rootMargin: "-30% 0px -60% 0px" },
      );
      secs.forEach((s) => so!.observe(s));
    }

    return () => {
      cancelAnimationFrame(raf);
      mbs.forEach((b) => b.removeEventListener("click", onOpen));
      $("#sheetX")?.removeEventListener("click", onClose);
      sheetLinks.forEach((a) => a.removeEventListener("click", onClose));
      window.removeEventListener("scroll", onS);
      locInputs.forEach((x) => x.removeEventListener("change", onLocPick));
      io.disconnect();
      so?.disconnect();
      document.body.classList.remove("on-load");
    };
  }, [pathname]);

  return null;
}
