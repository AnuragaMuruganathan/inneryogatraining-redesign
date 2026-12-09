"use client";
// Client component on purpose: server-rendered eager <img> tags put preload hints into the RSC payload,
// and Next.js prefetches linked pages, so every page would download other pages' hero photos.
import media from "@/lib/media.json";

type MediaName = keyof typeof media;

type Props = {
  name: MediaName | string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  pos?: string;
  /** Desktop box height as a fraction of the viewport height (object-fit: cover). */
  vh?: number;
  /** Phone box minimum height in px (object-fit: cover). */
  mobileH?: number;
};

/**
 * A cover-cropped image needs as many pixels as max(box width, box height x image ratio).
 * Desktop boxes are sized in viewport heights (vh); phone boxes have a fixed minimum height (mobileH px).
 * "(min-width:1024px) 46vw, 100vw" -> "(min-width:1024px) max(46vw, 112vh), max(100vw, 640px)"
 */
function coverSizes(sizes: string, ratio: number, vh?: number, mobileH = 360, k = 1) {
  const grow = (v: string) => (k === 1 ? v : `calc(${v} * ${k})`);
  const parts = sizes.split(",").map((p) => p.trim());
  return parts
    .map((part, i) => {
      const last = i === parts.length - 1;
      const m = part.match(/^(\(min-width:\s*(\d+)px\))\s*(.+)$/);
      if (m && vh && Number(m[2]) >= 1024) return `${m[1]} max(${grow(m[3])}, ${Math.ceil(vh * ratio * 100 * k)}vh)`;
      if (last && !m) return `max(${grow(part)}, ${Math.ceil(mobileH * ratio * k)}px)`;
      return m ? `${m[1]} ${grow(m[3])}` : grow(part);
    })
    .join(", ");
}

export default function Pic({ name, alt, sizes = "100vw", priority, className, pos, vh = 0.7, mobileH }: Props) {
  const entry = (media as Record<string, { w: number[]; ratio: number }>)[name];
  if (!entry) throw new Error(`Unknown media: ${name}`);
  const widths = entry.w;
  const largest = widths[widths.length - 1];
  const srcSet = widths.map((w) => `/media/${name}-${w}.webp ${w}w`).join(", ");
  // Scroll parallax scales the photo from its focal point; skip it when the focal point sits near an edge
  // (e.g. a head at the top of the frame), so the crop never cuts what the position was chosen to keep.
  const focusY = parseFloat((pos ?? "50% 50%").split(/\s+/)[1] ?? "50");
  // Small originals (team portraits) stay still: enlarging them for the drift would soften them.
  const parallax = Number.isFinite(focusY) && focusY >= 25 && focusY <= 75 && largest >= 1000;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/media/${name}-${largest}.webp`}
      srcSet={srcSet}
      sizes={coverSizes(sizes, entry.ratio, vh, mobileH, parallax ? 1.1 : 1)}
      alt={alt}
      width={largest}
      height={Math.round(largest / entry.ratio)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={pos ? { objectPosition: pos, transformOrigin: pos } : undefined}
      data-px={parallax ? focusY : undefined}
    />
  );
}
