"use client";
import { useEffect } from "react";

/** Patient Guides hub: category filter (mirrors AnswersFx). */
export default function GuidesFx() {
  useEffect(() => {
    const $$ = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
    $$("#pgcats button").forEach((b) => {
      b.onclick = () => {
        $$("#pgcats button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const c = b.dataset.c;
        $$("#pggrid .ans-card").forEach((a) => {
          const ok = c === "all" || a.dataset.c === c;
          a.classList.toggle("hide", !ok);
          if (ok) a.classList.add("in");
        });
      };
    });
  }, []);
  return null;
}
