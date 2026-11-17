"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Icon from "./Icon";

/**
 * Shared modal shell used by the video player and the certificate lightbox.
 * Brown overlay, Esc/backdrop close, optional prev/next (arrow keys + swipe),
 * focus trap and body scroll lock. Focus returns to the opening element.
 */
export default function Overlay({
  onClose,
  onPrev,
  onNext,
  label,
  wide = false,
  children,
}: {
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  label: string;
  /** wide panel for landscape content (certificates) */
  wide?: boolean;
  children: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const touchY = useRef<number | null>(null);
  /* latest-callback refs so the single keydown listener stays mounted */
  const cb = useRef({ onClose, onPrev, onNext });
  cb.current = { onClose, onPrev, onNext };

  useEffect(() => {
    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const focusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'button, [href], video[controls], [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((el) => !el.hasAttribute("disabled"))
        : [];
    (focusables()[0] ?? panel)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        cb.current.onClose();
        return;
      }
      if (e.key === "ArrowLeft") cb.current.onPrev?.();
      if (e.key === "ArrowRight") cb.current.onNext?.();
      if (e.key === "Tab" && panel) {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  return (
    <div
      className="ov"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        touchY.current = e.touches[0].clientY;
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null || touchY.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        const dy = e.changedTouches[0].clientY - touchY.current;
        touchX.current = touchY.current = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) cb.current.onNext?.();
          else cb.current.onPrev?.();
        }
      }}
    >
      <div className={`ov-panel${wide ? " wide" : ""}`} ref={panelRef} tabIndex={-1}>
        <button type="button" className="ov-x" onClick={onClose} aria-label="Close">
          ✕
        </button>
        {onPrev && (
          <button type="button" className="ov-nav prev" onClick={onPrev} aria-label="Previous">
            <Icon name="i-chev" style={{ transform: "scaleX(-1)" }} />
          </button>
        )}
        {children}
        {onNext && (
          <button type="button" className="ov-nav next" onClick={onNext} aria-label="Next">
            <Icon name="i-chev" />
          </button>
        )}
      </div>
    </div>
  );
}
