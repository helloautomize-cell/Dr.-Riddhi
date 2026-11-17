"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import Icon from "./Icon";
import Overlay from "./Overlay";
import {
  VIDEO_TOPICS,
  videoPoster,
  videoSrc,
  type SiteVideo,
} from "@/lib/videos";

/** 9:16 poster card: opens the video in the modal player. */
export function VideoCard({
  video,
  onPlay,
}: {
  video: SiteVideo;
  onPlay: () => void;
}) {
  return (
    <button
      type="button"
      className="vc"
      onClick={onPlay}
      aria-label={`Play video: ${video.title}`}
    >
      <span className="vc-media">
        <img src={videoPoster(video)} alt="" loading="lazy" decoding="async" />
        <span className="vc-play">
          <Icon name="i-play" />
        </span>
      </span>
      <span className="vc-tx">
        <small>
          {video.topic} · {video.length}
        </small>
        <b>{video.title}</b>
      </span>
    </button>
  );
}

function VideoModal({
  items,
  index,
  onClose,
  onNav,
}: {
  items: SiteVideo[];
  index: number;
  onClose: () => void;
  onNav: (i: number) => void;
}) {
  const v = items[index];
  const many = items.length > 1;
  return (
    <Overlay
      label={`Video: ${v.title}`}
      onClose={onClose}
      onPrev={many ? () => onNav((index - 1 + items.length) % items.length) : undefined}
      onNext={many ? () => onNav((index + 1) % items.length) : undefined}
    >
      <div className="vm">
        <div className="vm-head">
          <small>
            {v.topic} · {v.length}
          </small>
          <b>{v.title}</b>
        </div>
        {/* mounted only while open, so the mp4 never loads until a card is tapped */}
        <video
          key={v.slug}
          className="vm-vid"
          src={videoSrc(v)}
          poster={videoPoster(v)}
          controls
          playsInline
          preload="none"
          autoPlay
        />
      </div>
    </Overlay>
  );
}

/**
 * Video grid or horizontal rail with the modal player.
 * `filters` adds the topic chips used on the videos page.
 * `previewCount` collapses the grid to N cards behind a load-more button;
 * picking a topic filter expands the full matching set.
 */
export default function VideoGallery({
  items,
  layout = "grid",
  filters = false,
  previewCount,
}: {
  items: SiteVideo[];
  layout?: "grid" | "rail";
  filters?: boolean;
  previewCount?: number;
}) {
  const [topic, setTopic] = useState<string>("all");
  const [expanded, setExpanded] = useState(false);
  const [idx, setIdx] = useState<number | null>(null);
  const shown = useMemo(
    () => (topic === "all" ? items : items.filter((v) => v.topic === topic)),
    [items, topic],
  );
  const collapsible = !!previewCount && shown.length > previewCount;
  const visible = expanded || !previewCount ? shown : shown.slice(0, previewCount);
  return (
    <div className="vg">
      {filters && (
        <div className="vg-filters chips" role="group" aria-label="Filter videos by topic">
          <button
            type="button"
            className="chip-s"
            aria-pressed={topic === "all"}
            onClick={() => {
              setTopic("all");
              setIdx(null);
            }}
          >
            All
          </button>
          {VIDEO_TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              className="chip-s"
              aria-pressed={topic === t}
              onClick={() => {
                setTopic(t);
                setExpanded(true);
                setIdx(null);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <div className={layout === "rail" ? "vg-rail" : "vg-grid"}>
        {visible.map((v, i) => (
          <VideoCard key={v.slug} video={v} onPlay={() => setIdx(i)} />
        ))}
      </div>
      {collapsible && (
        <button
          type="button"
          className="vg-more"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
        >
          {expanded ? "Show fewer" : `Show all ${shown.length} videos`}
          <Icon name="i-chev" width={16} height={16} />
        </button>
      )}
      {idx !== null && shown[idx] && (
        <VideoModal items={shown} index={idx} onClose={() => setIdx(null)} onNav={setIdx} />
      )}
    </div>
  );
}

/**
 * A single-video launcher: wraps any card art and opens the modal player.
 * Used for the featured card on Learn and the video block on About.
 */
export function VideoFeature({
  video,
  className,
  label,
  style,
  children,
}: {
  video: SiteVideo;
  className?: string;
  label?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={className}
        style={style}
        onClick={() => setOpen(true)}
        aria-label={label ?? `Play video: ${video.title}`}
      >
        {children}
      </button>
      {open && <VideoModal items={[video]} index={0} onClose={() => setOpen(false)} onNav={() => {}} />}
    </>
  );
}
