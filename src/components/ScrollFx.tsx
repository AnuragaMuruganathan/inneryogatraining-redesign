"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * GSAP ScrollTrigger effects, loaded on the first scroll so they never compete with the page load.
 * Every effect stays inside its own section (no pinning, nothing crosses a section edge):
 * 1. Parallax: photos drift inside their frames (CSS scales them 1.1 from their focal point).
 * 2. Photo reveal: photos below the first screen open from a soft inset as they enter.
 * 3. Quotes: words brighten one by one with the scroll.
 * Reduced motion: nothing runs; CSS keeps everything in its final state.
 */
const EXTRA = 0.1; // keep in step with `scale: 1.1` in globals.css
const INTENT = ["scroll", "wheel", "touchstart", "keydown"] as const;
let loaded = false; // GSAP already fetched once in this tab: start straight away on later pages

export default function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      INTENT.forEach((t) => window.removeEventListener(t, start));
      if (cancelled) return;
      loaded = true;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.clearScrollMemory(); // positions recorded on the previous page don't apply here
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Parallax
        document.querySelectorAll<HTMLElement>("main .fill > img[data-px]").forEach((el) => {
          const frame = el.parentElement;
          if (!frame) return;
          const oy = Number(el.dataset.px) / 100;
          const h = () => frame.clientHeight;
          gsap.fromTo(
            el,
            { "--py": () => `${-(EXTRA * (1 - oy) * h() * 0.9)}px` },
            {
              "--py": () => `${EXTRA * oy * h() * 0.9}px`,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
            },
          );
        });

        // 2. Photo reveal (only frames that start below the first screen and aren't already in a fading block)
        const fold = window.innerHeight * 0.92;
        document.querySelectorAll<HTMLElement>("main .fill").forEach((frame) => {
          if (frame.closest("[data-reveal]") || frame.getBoundingClientRect().top < fold) return;
          gsap.fromTo(
            frame,
            { clipPath: "inset(14% 5% 0% 5%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: { trigger: frame, start: "top 90%", once: true },
            },
          );
        });

        // 3. Quotes
        document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((q) => {
          gsap.fromTo(
            q.querySelectorAll("[data-w]"),
            { opacity: 0.2 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: { trigger: q, start: "top 88%", end: "top 38%", scrub: 0.6 },
            },
          );
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });
      cleanup = () => {
        window.removeEventListener("load", refresh);
        mm.revert();
        ScrollTrigger.clearScrollMemory();
      };
    };

    // Effects only matter once the visitor scrolls, so GSAP loads on the first sign of scrolling
    // instead of competing with the page load.
    if (loaded || window.scrollY > 0) start();
    else INTENT.forEach((t) => window.addEventListener(t, start, { once: true, passive: true }));

    return () => {
      cancelled = true;
      INTENT.forEach((t) => window.removeEventListener(t, start));
      cleanup();
    };
  }, [pathname]);

  return null;
}
