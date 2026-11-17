"use client";
import { useEffect } from "react";

/** Learn hub — article category filter (verbatim port). */
export default function LearnFx() {
  useEffect(() => {
    const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll(s)) as T[];

    $$("#cats button").forEach((b) => {
      (b as HTMLButtonElement).onclick = () => {
        $$("#cats button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const c = (b as HTMLElement).dataset.c;
        $$("#agrid .ac").forEach((a) => {
          const ok = c === "all" || (a as HTMLElement).dataset.c === c;
          a.classList.toggle("hide", !ok);
          if (ok) a.classList.add("in");
        });
      };
    });
  }, []);
  return null;
}
