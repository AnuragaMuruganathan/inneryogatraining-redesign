import type { Metadata } from "next";
import Link from "next/link";
import { Award, BookOpen, House, Leaf, Moon, Plane, Sparkles, Waves } from "lucide-react";
import CourseSwitcher from "@/components/CourseSwitcher";
import LineReveal from "@/components/LineReveal";
import Reveal from "@/components/Reveal";
import Pic from "@/components/Pic";
import CloseSection from "@/components/CloseSection";
import { CONTACT, INCLUDED } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dates & Pricing",
  description: "2027 dates and all-inclusive prices for the 200 Hour, 100 Hour Yin and 300 Hour yoga teacher trainings in Ubud, Bali.",
};

const ICONS = { home: House, leaf: Leaf, book: BookOpen, award: Award, plane: Plane, moon: Moon, waves: Waves, sparkles: Sparkles };

const TERMS = [
  { title: "Securing your place", text: "A $500 deposit confirms your place and room type. It is deducted from your total, not added to it." },
  { title: "Remaining balance", text: "Due 30 days before your start date. Booking within 30 days? Full payment at the time of booking." },
  { title: "Cancellation", text: "More than 30 days out: full refund minus the deposit, plus one free reschedule. 8 to 30 days: one reschedule with a $200 fee." },
  { title: "Currency & payment", text: "All prices in USD, paid through our secure online platform or by bank transfer on request." },
];

export default function DatesPricing() {
  return (
    <>
      <section className="hero-screen pad bg-cream">
        <div className="wrap flex h-full flex-col gap-[var(--tile)]">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 bg-paper p-[clamp(22px,2.8vw,40px)]">
            <LineReveal as="h1" onMount className="h1" lines={["Dates and prices,", <em key="d">everything included</em>]} />
            <p className="small max-w-[44ch] text-muted">
              Per person, with accommodation, three plant-based meals a day, props, materials, certification fees and airport pickup.
            </p>
          </div>
          <div className="min-h-0 flex-1">
            <CourseSwitcher />
          </div>
        </div>
      </section>

      <section id="included" className="bg-forest text-cream on-dark">
        <div className="grid lg:min-h-[min(78svh,700px)] lg:grid-cols-[1fr_1.15fr]">
          <div className="fill zoom min-h-[320px]">
            <Pic name="included" alt="Students laughing together in the shala" sizes="(min-width:1024px) 47vw, 100vw" pos="40% 40%" vh={0.78} />
          </div>
          <div className="flex flex-col justify-center gap-6 px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(32px,4vw,64px)]">
            <LineReveal className="h2" lines={["Included in", <em key="i">every programme</em>]} />
            <ul className="grid grid-cols-2 gap-[var(--tile)] sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {INCLUDED.map(({ icon, title, text }, i) => {
                const Icon = ICONS[icon];
                return (
                  <Reveal as="li" key={title} delay={(i % 4) * 0.05} className="flex flex-col gap-[5px] bg-forest-deep/70 p-4">
                    <Icon aria-hidden className="size-6 text-[#e3b08c]" strokeWidth={1.5} />
                    <span className="font-bold leading-snug">{title}</span>
                    <span className="text-[0.9rem] leading-snug text-cream/70">{text}</span>
                  </Reveal>
                );
              })}
            </ul>
            <p className="small text-cream/70">
              Not included: flights, travel insurance, visa fees and personal spending. Budget $50 to $100 a week.
            </p>
          </div>
        </div>
      </section>

      <section id="payment" className="pad bg-sand">
        <div className="wrap">
          <div className="bento md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
            <div className="flex flex-col justify-end gap-3 bg-paper p-[clamp(22px,2.6vw,36px)] md:col-span-2 lg:col-span-1">
              <LineReveal className="h2" lines={["Payment and", <em key="p">cancellation</em>]} />
              <a href={CONTACT.emailHref} className="link-arrow w-fit">{CONTACT.email}</a>
            </div>
            {TERMS.map((term, i) => (
              <Reveal key={term.title} delay={i * 0.05} className="flex flex-col gap-[5px] bg-paper p-[clamp(20px,2.2vw,30px)]">
                <h3 className="h3">{term.title}</h3>
                <p className="small text-muted">{term.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CloseSection
        lines={["Reserve", <em key="r">your place</em>]}
        text="Choose your course and dates, then secure your spot with a $500 deposit. No sales team, no pressure."
        img="typical-day"
        imgPos="50% 40%"
        alt="Students sharing a plant-based lunch at Azadi Retreat"
        primary={{ label: "Apply now", href: "/apply" }}
      />
    </>
  );
}
