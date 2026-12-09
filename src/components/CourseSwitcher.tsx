"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { TRAININGS } from "@/lib/site";

/** Tabs for the three courses: room prices on the left, 2027 dates on the right. The tab is kept in ?course=. */
export default function CourseSwitcher() {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = TRAININGS[active];

  // Read ?course= on load; keep it in sync so a course’s prices can be linked and Back restores it
  useEffect(() => {
    const read = () => {
      const c = new URLSearchParams(window.location.search).get("course");
      const i = TRAININGS.findIndex((x) => x.short === c);
      setActive(i >= 0 ? i : 0);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const select = (i: number) => {
    setActive(i);
    const url = new URL(window.location.href);
    if (i === 0) url.searchParams.delete("course");
    else url.searchParams.set("course", TRAININGS[i].short);
    window.history.pushState(null, "", url);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = TRAININGS.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) { e.preventDefault(); select(next); tabs.current[next]?.focus(); }
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-[var(--tile)]">
      <div role="tablist" aria-label="Choose a training" className="grid grid-cols-3 gap-[var(--tile)]">
        {TRAININGS.map((c, i) => (
          <button
            key={c.slug}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${base}-panel`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`flex min-h-[64px] cursor-pointer flex-col items-start justify-center px-[clamp(14px,2vw,28px)] py-3 text-left transition-colors ${
              active === i ? "bg-forest text-cream" : "bg-paper text-forest hover:bg-[#efe7d6]"
            }`}
          >
            <span className="text-[clamp(1rem,1.5vw,1.3rem)] font-bold leading-tight">{c.short}</span>
            <span className={`text-[0.9rem] ${active === i ? "text-cream/70" : "text-muted"}`}>{c.days}, from {c.from}</span>
          </button>
        ))}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="relative min-h-0 flex-1">
          <div key={t.slug} className="fade-in bento h-full lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
            <div className="grid gap-[var(--tile)]">
              {t.rooms.map((r) => (
                <div key={r.name} className={`flex items-center justify-between gap-4 px-5 py-4 ${r.popular ? "bg-clay text-white" : "bg-paper"}`}>
                  <div>
                    <p className="font-bold">{r.name}</p>
                    <p className={`text-[0.9rem] ${r.popular ? "text-white" : "text-muted"}`}>{r.popular ? "Most popular, " : ""}{r.note.toLowerCase()}</p>
                  </div>
                  <p className="text-[clamp(1.5rem,2.2vw,2rem)] font-light tabular-nums">{r.price}</p>
                </div>
              ))}
            </div>
            <div className="flex min-h-0 flex-col gap-[var(--tile)]">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-paper px-5 py-4">
                <p className="small max-w-[48ch] text-muted">{t.datesNote}</p>
                <Link href={`/trainings/${t.slug}`} className="link-arrow">Course details <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
              <ul className={`bento flex-1 content-stretch ${t.dates.length > 1 ? "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}>
                {t.dates.map(([s, e]) => (
                  <li key={s}>
                    <Link
                      href={`/apply?course=${encodeURIComponent(t.short)}&start=${encodeURIComponent(s + " 2027")}`}
                      className="group flex h-full min-h-[56px] flex-col justify-center bg-paper px-4 py-2.5 transition-colors hover:bg-forest hover:text-cream"
                    >
                      <span className="font-bold tabular-nums">{s} – {e}</span>
                      <span className="text-[0.86rem] text-muted group-hover:text-cream/75">2027, reserve</span>
                    </Link>
                  </li>
                ))}
                {t.dates.length > 1 ? (
                  <li className="flex flex-col justify-center bg-forest px-4 py-2.5 text-cream">
                    <span className="font-bold">Deposit $500</span>
                    <span className="text-[0.86rem] text-cream/75">Comes off your total</span>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
      </div>
    </div>
  );
}
