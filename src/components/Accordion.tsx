"use client";
import { useId, useState } from "react";
import { Plus } from "lucide-react";

type Item = { q: string; a: string };

export default function Accordion({ items, dark = false }: { items: Item[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const line = dark ? "border-cream/20" : "border-forest/15";
  return (
    <div className={`border-t ${line}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={it.q} className={`border-b ${line}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`group flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-[1.05rem] font-bold leading-snug transition-colors duration-300 ${dark ? "hover:text-[#e3b08c]" : "hover:text-clay"}`}
              >
                {it.q}
                <Plus
                  aria-hidden
                  className={`size-5 shrink-0 text-clay transition-transform duration-300 group-hover:scale-125 ${isOpen ? "rotate-45" : ""}`}
                />
              </button>
            </h3>
            <div id={id} role="region" hidden={!isOpen}>
              <p className={`fade-in pb-4 pr-10 small ${dark ? "text-cream/80" : "text-muted"}`}>{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
