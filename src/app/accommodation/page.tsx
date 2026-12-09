import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bath, Car, Clock, House, Sun, Trees } from "lucide-react";
import LineReveal from "@/components/LineReveal";
import Reveal from "@/components/Reveal";
import Pic from "@/components/Pic";
import CloseSection from "@/components/CloseSection";

export const metadata: Metadata = {
  title: "Accommodation",
  description: "Azadi Retreat, Ubud: your home during training. Rooms, plant-based meals, the yoga shala, spa and airport pickup, all included.",
};

const ROOMS = [
  { name: "Triple share", tag: "Most sociable", img: "room-triple", text: "Three large beds, an ensuite and a shared private deck, with two fellow students." },
  { name: "Double share", tag: "Most popular", img: "room-twin", text: "Two large beds, an ensuite and your own deck, shared with one fellow student." },
  { name: "Private room", tag: "Most private", img: "room-private", text: "One large bed, an ensuite and a deck that is entirely yours." },
];

const EVERY_ROOM = [
  { icon: Bath, text: "Private ensuite" },
  { icon: Sun, text: "Outdoor deck with a view" },
  { icon: Trees, text: "Steps from shala and pool" },
  { icon: House, text: "Daily housekeeping" },
];

const ARRIVAL = [
  { icon: Car, title: "Airport pickup included", text: "Your driver meets you at Ngurah Rai and takes you straight to Azadi." },
  { icon: Clock, title: "15 minutes from Ubud", text: "Peaceful during training, close to cafes, temples and markets on days off." },
  { icon: House, title: "Pre-training stay", text: "One to two nights included, so you arrive settled and rested." },
];

export default function Accommodation() {
  return (
    <>
      {/* Hero mosaic */}
      <section className="hero-screen bg-cream">
        <div className="bento h-full lg:grid-cols-[1.5fr_1fr] lg:grid-rows-[1.25fr_1fr]">
          <div className="fill min-h-[300px] lg:row-span-2">
            <Pic name="pool-lounge" alt="Infinity pool and open lounge at Azadi Retreat" sizes="(min-width:1024px) 60vw, 100vw" priority pos="50% 55%" vh={0.92} />
          </div>
          <div className="flex flex-col justify-end gap-4 bg-forest px-[var(--gutter)] py-[var(--section-y)] text-cream on-dark lg:px-[clamp(28px,3.4vw,56px)]">
            <LineReveal as="h1" onMount className="h1" lines={["Azadi Retreat,", <em key="a">your home</em>, <em key="b">during training</em>]} />
            <p className="lead">Accommodation, meals and airport pickup, all included. Nothing to organise: just arrive and immerse yourself.</p>
          </div>
          <div className="fill min-h-[220px]">
            <Pic name="rice-field" alt="Villas set among terraced rice fields" sizes="(min-width:1024px) 40vw, 100vw" priority pos="50% 60%" />
          </div>
        </div>
      </section>

      {/* Setting */}
      <section id="setting" className="pad bg-cream">
        <div className="wrap lg:h-[min(80svh,720px)]">
          <div className="bento h-full lg:grid-cols-12 lg:grid-rows-[1fr_1fr]">
            <div className="flex flex-col justify-center gap-4 bg-paper p-[clamp(24px,3vw,44px)] lg:col-span-5 lg:row-span-2">
              <LineReveal className="h2" lines={["Set among", <em key="s">rice terraces and jungle</em>]} />
              <p className="lead">
                The retreat follows the contour of the rice fields, descending from the lounge, dining room and pool at
                the top to the yoga shala at the bottom, where the jungle opens out before you.
              </p>
              <p className="lead">
                Within a day or two it stops feeling like a retreat and starts feeling like home.
              </p>
            </div>
            <div className="fill zoom min-h-[240px] lg:col-span-7">
              <Pic name="pool" alt="Students relaxing in the infinity pool" sizes="(min-width:1024px) 54vw, 100vw" pos="50% 50%" />
            </div>
            <div className="fill zoom min-h-[200px] lg:col-span-4">
              <Pic name="pool-time" alt="Sun loungers by the pool" sizes="(min-width:1024px) 31vw, 100vw" pos="50% 60%" />
            </div>
            <div className="fill zoom min-h-[200px] lg:col-span-3">
              <Pic name="room-outside" alt="A villa veranda with a hanging chair" sizes="(min-width:1024px) 23vw, 100vw" pos="30% 50%" />
            </div>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="screen pad bg-sand">
        <div className="wrap flex h-full flex-col gap-[var(--tile)]">
          <div className="grid gap-[var(--tile)] lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col justify-center gap-[5px] bg-paper p-[clamp(22px,2.6vw,36px)]">
              <LineReveal className="h2" lines={["Your room", <em key="r">among the rice fields</em>]} />
              <p className="small text-muted">Room types differ only in the number of beds. The space, comfort and view are the same.</p>
            </div>
            <ul className="grid grid-cols-2 gap-[var(--tile)]">
              {EVERY_ROOM.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 bg-forest px-5 py-4 text-cream">
                  <Icon aria-hidden className="size-6 shrink-0 text-[#e3b08c]" strokeWidth={1.5} />
                  <span className="font-bold leading-snug">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bento min-h-0 flex-1 md:grid-cols-3 md:grid-rows-[minmax(220px,1fr)_auto]">
            {ROOMS.map((r, i) => (
              <Reveal key={r.name} as="article" delay={i * 0.07} className="grid min-h-0 grid-rows-[minmax(220px,1fr)_auto] bg-paper md:row-span-2 md:grid-rows-subgrid md:gap-0">
                <div className="fill zoom">
                  <Pic name={r.img} alt={`${r.name} room at Azadi Retreat`} sizes="(min-width:1024px) 32vw, (min-width:768px) 32vw, 100vw" pos="50% 55%" vh={0.5} />
                </div>
                <div className="flex flex-col gap-1.5 p-[clamp(18px,2vw,28px)]">
                  <p className="flex items-baseline justify-between gap-3">
                    <span className="text-[clamp(1.3rem,1.7vw,1.6rem)] font-light">{r.name}</span>
                    <span className="text-[0.92rem] font-bold text-clay">{r.tag}</span>
                  </p>
                  <p className="small text-muted">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Food, shala, spa */}
      <section id="life" className="screen bg-forest-deep text-cream on-dark">
        <div className="bento h-full bg-forest-deep lg:grid-cols-3 lg:grid-rows-[1fr_auto]">
          <div className="fill zoom min-h-[260px]">
            <Pic name="typical-day" alt="Fresh plant-based lunch shared at the table" sizes="(min-width:1024px) 33vw, 100vw" pos="50% 50%" />
          </div>
          <div className="fill zoom min-h-[260px]">
            <Pic name="shala" alt="Students meditating in the open-air yoga shala" sizes="(min-width:1024px) 33vw, 100vw" pos="45% 55%" />
          </div>
          <div className="fill zoom min-h-[260px]">
            <Pic name="relaxing" alt="A student resting on her private deck" sizes="(min-width:1024px) 33vw, 100vw" pos="50% 50%" />
          </div>
          {[
            { t: "Food", h: "Three plant-based meals, fresh every day", p: "Locally sourced and genuinely delicious. Vegan, gluten-free and most other needs are catered for." },
            { t: "Shala", h: "An open-air shala above the jungle", p: "Where your days begin with meditation, pranayama and asana, looking out over the rice fields." },
            { t: "Spa", h: "Massage and spa on site", p: "Best booked on rest days. Not included in the price, but very reasonable by Bali standards." },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.06} className="flex flex-col justify-center gap-[5px] bg-forest px-[clamp(22px,2.6vw,40px)] py-[var(--section-y)]">
              <h2 className="text-[clamp(1.4rem,2vw,1.9rem)] font-light leading-tight">{c.h}</h2>
              <p className="small text-cream/75">{c.p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Arrival */}
      <section id="arrival" className="pad bg-cream">
        <div className="wrap">
          <div className="bento md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
            <div className="flex flex-col justify-end gap-3 bg-paper p-[clamp(22px,2.6vw,36px)] md:col-span-2 lg:col-span-1">
              <LineReveal className="h2" lines={["Getting to", <em key="g">Azadi Retreat</em>]} />
              <Link href="/dates-pricing" className="link-arrow w-fit">View dates & prices <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            {ARRIVAL.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.06} className="flex flex-col gap-[5px] bg-forest p-[clamp(20px,2.4vw,32px)] text-cream">
                <Icon aria-hidden className="mb-3 size-7 text-[#e3b08c]" strokeWidth={1.5} />
                <h3 className="h3">{title}</h3>
                <p className="small text-cream/75">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CloseSection
        lines={["Everything included,", <em key="e">from the moment you land</em>]}
        text="“The facilities and location were beautiful, peaceful and so conducive to introspection, learning and growth.” Dina Bateman, 200 Hour graduate"
        img="room-private-ext"
        imgPos="50% 50%"
        alt="Private room terrace opening onto the garden"
        primary={{ label: "View dates & prices", href: "/dates-pricing" }}
      />
    </>
  );
}
