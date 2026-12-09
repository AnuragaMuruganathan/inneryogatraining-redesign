"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV, TRAININGS } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  // Close menus on route change
  useEffect(() => { setOpen(false); setDrop(false); }, [pathname]);

  // Lock scroll while the mobile menu is open; Escape closes everything
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setDrop(false); } };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [open]);

  // Click outside the dropdown closes it
  useEffect(() => {
    if (!drop) return;
    const onDown = (e: PointerEvent) => { if (!dropRef.current?.contains(e.target as Node)) setDrop(false); };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [drop]);

  const isActive = (href: string, children?: boolean) =>
    children ? pathname.startsWith("/trainings") : href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header data-site-header className="relative z-40 border-b border-forest/10 bg-cream">
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Link href="/" aria-label="Inner Yoga Training, home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Inner Yoga Training: trainings and retreats" width={180} height={105} className="h-[52px] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden min-[1080px]:block">
          <ul className="flex items-center gap-[clamp(18px,2.2vw,34px)]">
            {NAV.map((item) =>
              "children" in item ? (
                <li key={item.label} ref={dropRef} className="relative">
                  <button
                    type="button"
                    className="nav-link flex cursor-pointer items-center gap-1"
                    aria-expanded={drop}
                    aria-controls="trainings-menu"
                    aria-current={isActive(item.href, true) ? "page" : undefined}
                    onClick={() => setDrop((d) => !d)}
                  >
                    {item.label}
                    <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${drop ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    id="trainings-menu"
                    hidden={!drop}
                    className="absolute left-1/2 top-[calc(100%+22px)] w-[min(92vw,620px)] -translate-x-1/2 bg-forest-deep p-1 shadow-[0_24px_60px_-20px_rgb(32_39_31/0.45)]"
                  >
                    <ul className="grid grid-cols-3 gap-1">
                      {TRAININGS.map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/trainings/${t.slug}`}
                            className="group flex h-full flex-col gap-1 bg-forest px-4 py-4 text-cream transition-colors hover:bg-[#3a4b3f]"
                          >
                            <span className="u-line w-fit text-[1.05rem] font-bold">{t.short}</span>
                            <span className="text-[0.92rem] leading-snug text-cream/75">{t.tagline}</span>
                            <span className="mt-auto pt-2 text-[0.92rem] text-[#e3b08c]">From {t.from}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-[5px]">
          <Link href="/apply" className="btn btn-clay hidden sm:inline-flex">Apply now</Link>
          <button
            type="button"
            className="grid size-12 cursor-pointer place-items-center text-forest min-[1080px]:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-7" aria-hidden /> : <Menu className="size-7" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Mobile menu: rendered only while open, so nothing invisible is left over the page */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[76px] z-50 overflow-y-auto overscroll-contain bg-cream min-[1080px]:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-4">
            {NAV.filter((n) => !("children" in n)).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="border-b border-forest/10 py-3.5 text-[1.35rem] font-light"
              >
                {item.label}
              </Link>
            ))}
            <p className="pt-5 pb-1 text-[0.95rem] font-bold text-muted">Trainings</p>
            <div className="grid gap-1">
              {TRAININGS.map((t) => (
                <Link key={t.slug} href={`/trainings/${t.slug}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between bg-forest px-4 py-3.5 text-cream">
                  <span className="font-bold">{t.short}</span>
                  <span className="text-[0.92rem] text-[#e3b08c]">From {t.from}</span>
                </Link>
              ))}
            </div>
            <Link href="/apply" onClick={() => setOpen(false)} className="btn btn-clay mt-5">Apply now</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
