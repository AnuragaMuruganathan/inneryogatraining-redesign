"use client";
import { useEffect, useRef } from "react";

/**
 * Background video: autoplay, muted, loop, no controls. Phones get a 960px file.
 * Visitors who prefer reduced motion keep the still poster frame (the video is paused and unloaded).
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) { v.pause(); v.removeAttribute("autoplay"); }
      else { v.play().catch(() => {}); }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/media/hero-frame.webp"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src="/media/hero-960.mp4" type="video/mp4" media="(max-width: 767px)" />
      <source src="/media/hero.mp4" type="video/mp4" />
    </video>
  );
}
