"use client";
import { useEffect } from "react";

/** Answers hub: category filter (same behaviour as the Learn article filter). */
export default function AnswersFx() {
  useEffect(() => {
    const $$ = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
    $$("#acats button").forEach((b) => {
      b.onclick = () => {
        $$("#acats button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const c = b.dataset.c;
        $$("#agrid2 .ans-card").forEach((a) => {
          const ok = c === "all" || a.dataset.c === c;
          a.classList.toggle("hide", !ok);
          if (ok) a.classList.add("in");
        });
      };
    });
  }, []);
  return null;
}
