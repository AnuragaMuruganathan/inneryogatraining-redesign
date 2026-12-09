"use client";
import { useEffect } from "react";

/** Writes the real footer and header heights into CSS variables so the last section + footer fill one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const root = document.documentElement;
    const footer = document.querySelector<HTMLElement>("footer[data-site-footer]");
    const header = document.querySelector<HTMLElement>("header[data-site-header]");
    const ro = new ResizeObserver(() => {
      if (footer) root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      if (header) root.style.setProperty("--header-h", `${header.offsetHeight}px`);
    });
    if (footer) ro.observe(footer);
    if (header) ro.observe(header);
    return () => ro.disconnect();
  }, []);
  return null;
}
