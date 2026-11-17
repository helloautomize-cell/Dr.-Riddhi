"use client";

import { useState } from "react";
import Overlay from "./Overlay";

export interface CertItem {
  /** file base name inside /images/certificates/ */
  file: string;
  caption: string;
  alt: string;
  /** short type label shown as a chip on the thumbnail */
  kind: string;
  /** extra line shown under the caption on the featured cell */
  meta?: string;
  /** featured cell spans two grid columns */
  feat?: boolean;
}

/**
 * Certificates bento: thumbnails open a lightbox with prev/next.
 * Full images and -thumb.webp versions both live in /images/certificates/.
 */
export default function CertGallery({ items }: { items: CertItem[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const open = idx !== null ? items[idx] : null;
  return (
    <>
      <div className="cg-grid" data-stagger>
        {items.map((c, i) => (
          <button
            type="button"
            className={"cg sr" + (c.feat ? " feat" : "")}
            key={c.file}
            onClick={() => setIdx(i)}
            aria-label={`View certificate: ${c.caption}`}
          >
            <img
              src={`/images/certificates/${c.file}-thumb.webp`}
              alt={c.alt}
              loading="lazy"
              decoding="async"
            />
            <i className="k">{c.kind}</i>
            <span className="cg-tx">
              <b>{c.caption}</b>
              {c.meta ? <small>{c.meta}</small> : null}
            </span>
          </button>
        ))}
      </div>
      {open && idx !== null && (
        <Overlay
          label={`Certificate: ${open.caption}`}
          wide
          onClose={() => setIdx(null)}
          onPrev={() => setIdx((idx - 1 + items.length) % items.length)}
          onNext={() => setIdx((idx + 1) % items.length)}
        >
          <div className="clb">
            <img src={`/images/certificates/${open.file}.webp`} alt={open.alt} />
            <span className="clb-cap">
              {open.caption} · {idx + 1} of {items.length}
            </span>
          </div>
        </Overlay>
      )}
    </>
  );
}
