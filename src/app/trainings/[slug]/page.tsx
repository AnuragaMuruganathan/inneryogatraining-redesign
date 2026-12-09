import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import LineReveal from "@/components/LineReveal";
import Reveal from "@/components/Reveal";
import Pic from "@/components/Pic";
import ScrubText from "@/components/ScrubText";
import CloseSection from "@/components/CloseSection";
import { CONTACT, TRAININGS, getTraining } from "@/lib/site";

const CLOSE_IMG: Record<string, string> = {
  "200-hour-yoga-teacher-training-bali": "contact",
  "100-hour-yin-yoga-teacher-training-bali": "real-life",
  "300-hour-yoga-teacher-training-bali": "adv-adjust",
};

export function generateStaticParams() {
  return TRAININGS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTraining(slug);
  return t ? { title: `${t.menu} in Bali`, description: t.intro } : {};
}

export default async function TrainingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTraining(slug);
  if (!t) notFound();

  return (
    <>
      {/* Hero: forest panel with facts, photo right */}
      <section className="hero-screen bg-forest text-cream on-dark">
        <div className="grid h-full lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]">
          <div className="flex flex-col justify-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:pr-[clamp(28px,3.6vw,56px)]">
            <LineReveal as="h1" onMount className="h1" lines={[t.title, <em key="h">{t.titleSecond}</em>]} />
            <p className="lead">{t.intro}</p>
            <dl className="grid grid-cols-2 gap-[var(--tile)]">
              {t.facts.map((f) => (
                <div key={f.k} className="bg-forest-deep/70 px-4 py-3">
                  <dt className="text-[0.85rem] text-cream/60">{f.k}</dt>
                  <dd className="text-[1rem] font-bold leading-snug">{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-[5px]">
              <a href="#dates" className="btn btn-clay">Dates, from {t.from}</a>
              <a href={CONTACT.call} target="_blank" rel="noopener noreferrer" className="btn btn-light">Book a free call</a>
            </div>
          </div>
          <div className="fill min-h-[360px]">
            <Pic name={t.hero} alt={`${t.menu} at Azadi Retreat`} sizes="(min-width:1024px) 57vw, 100vw" priority pos={t.heroPos} vh={0.92} />
          </div>
        </div>
      </section>

      {/* Who it suits */}
      <section id="suits" className="screen pad bg-cream">
        <div className="wrap h-full">
          <div className="bento h-full lg:grid-cols-12 lg:grid-rows-[1fr_auto]">
            <div className="fill zoom min-h-[260px] lg:col-span-4 lg:row-span-2">
              <Pic name={t.gallery[0]} alt="Students during the training" sizes="(min-width:1024px) 31vw, 100vw" pos="50% 40%" vh={0.88} />
            </div>
            <div className="flex flex-col justify-center gap-4 bg-paper p-[clamp(24px,3vw,44px)] lg:col-span-5">
              <LineReveal className="h2" lines={["Who this", <em key="w">training suits</em>]} />
              <p className="lead">{t.tagline} {t.datesNote}</p>
              <ul className="flex flex-wrap gap-1 pt-1">
                {["Accommodation", "Three plant-based meals", "Airport pickup", "Props and materials", "Pre-training nights"].map((c) => (
                  <li key={c} className="rounded-full border border-forest/25 px-3.5 py-1.5 text-[0.92rem] text-forest">{c}</li>
                ))}
              </ul>
            </div>
            <div className="fill zoom min-h-[260px] lg:col-span-3">
              <Pic name={t.gallery[1]} alt="Practice in the shala" sizes="(min-width:1024px) 23vw, 100vw" pos="50% 40%" />
            </div>
            <div className="bento sm:grid-cols-3 lg:col-span-8">
              {t.suits.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.06} className="flex flex-col gap-[5px] bg-forest p-[clamp(20px,2.2vw,32px)] text-cream">
                  <h3 className="text-[1.2rem] font-bold leading-snug">{s.title}</h3>
                  <p className="small text-cream/75">{s.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey phases + curriculum */}
      <section id="curriculum" className="screen pad bg-sand">
        <div className="wrap flex h-full flex-col gap-[var(--tile)]">
          <div className="bento md:grid-cols-[1.15fr_1fr_1fr_1fr]">
            <div className="flex flex-col justify-end bg-forest-deep p-[clamp(22px,2.6vw,36px)] text-cream on-dark">
              <LineReveal className="h2" lines={["How the", <em key="j">journey unfolds</em>]} />
            </div>
            {t.phases.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="flex flex-col gap-[5px] bg-paper p-[clamp(20px,2.2vw,32px)]">
                <p className="text-[0.95rem] font-bold text-clay">{p.label}</p>
                <h3 className="text-[1.25rem] font-light leading-tight">{p.title}</h3>
                <p className="small text-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="bento min-h-0 flex-1 lg:grid-cols-[1fr_2fr]">
            <div className="fill zoom min-h-[240px]">
              <Pic name={t.curriculumImg} alt="Students learning together in the shala" sizes="(min-width:1024px) 32vw, 100vw" pos="50% 45%" vh={0.62} />
            </div>
            <div className="bento grid-cols-1 sm:grid-cols-2">
            {t.modules.map((m, i) => (
              <Reveal key={m.title} delay={(i % 2) * 0.05} className="flex flex-col justify-center gap-1 bg-paper px-[clamp(18px,2vw,28px)] py-3">
                <h3 className="font-bold leading-snug text-forest">{m.title}</h3>
                <p className="small text-muted">{m.text}</p>
              </Reveal>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* Typical day + team */}
      <section id="day" className="screen bg-forest text-cream on-dark">
        <div className="grid h-full lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:pr-[clamp(32px,4vw,64px)]">
            <LineReveal className="h2" lines={["A typical day", <em key="d">at Azadi Retreat</em>]} />
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Daily schedule</caption>
              <tbody>
                {t.day.map(([time, what]) => (
                  <tr key={time} className="border-b border-cream/12">
                    <th scope="row" className="w-[5.5rem] py-[clamp(5px,0.9vh,9px)] font-bold tabular-nums text-[#e3b08c]">{time}</th>
                    <td className="py-[clamp(5px,0.9vh,9px)] text-cream/88">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid min-h-0 grid-rows-[auto_1fr] gap-[var(--tile)] bg-forest-deep">
            <div className="bg-forest-deep px-[var(--gutter)] pt-[var(--section-y)] lg:px-[clamp(28px,3vw,48px)]">
              <h3 className="text-[clamp(1.4rem,2vw,1.9rem)] font-light">Your teaching team</h3>
            </div>
            <ul className={`grid min-h-0 gap-[var(--tile)] ${t.team.length === 4 ? "grid-cols-2" : "grid-cols-3"} lg:pb-0`}>
              {t.team.map((m) => (
                <li key={m.name} className="relative grid min-h-[220px] grid-rows-[1fr_auto]">
                  <div className="fill">
                    <Pic name={m.img} alt={m.name} sizes="(min-width:1024px) 25vw, 50vw" pos="50% 25%" />
                  </div>
                  <div className="bg-forest-deep px-4 py-3">
                    <p className="font-bold leading-snug">{m.name}</p>
                    <p className="text-[0.9rem] leading-snug text-cream/70">{m.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section id="outcomes" className="bg-cream">
        <div className="grid lg:min-h-[min(80svh,720px)] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="fill zoom min-h-[320px]">
            <Pic name={t.outcomeImg} alt="A student during practice" sizes="(min-width:1024px) 45vw, 100vw" pos="50% 40%" vh={0.8} />
          </div>
          <div className="flex flex-col justify-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:pl-[clamp(32px,4vw,64px)]">
            <LineReveal className="h2" lines={["What you leave", <em key="o">able to do</em>]} />
            <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {t.outcomes.map((o) => (
                <li key={o} className="flex gap-2.5 text-[1rem] leading-snug">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-clay" />
                  {o}
                </li>
              ))}
            </ul>
            <figure className="border-l-2 border-clay pl-5">
              <blockquote className="text-[clamp(1.15rem,1.5vw,1.4rem)] font-light italic leading-snug text-forest"><ScrubText text={`“${t.quote.text}”`} /></blockquote>
              <figcaption className="small mt-2 text-muted">{t.quote.by}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Dates & prices */}
      <section id="dates" className="screen pad bg-sand">
        <div className="wrap h-full">
          <div className="bento h-full lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr]">
            <div className="flex flex-col justify-between gap-3 bg-forest-deep p-[clamp(22px,2.6vw,40px)] text-cream on-dark lg:col-span-5 lg:row-span-3">
              <LineReveal className="h2" lines={["2027 dates", <em key="p">and prices</em>]} />
              <p className="small text-cream/75">
                Per person in USD, fully residential and all-inclusive. A $500 deposit reserves your place and comes off your total.
              </p>
              <div className="mt-4 grid gap-[var(--tile)]">
                {t.rooms.map((r) => (
                  <div key={r.name} className={`flex items-center justify-between gap-4 px-5 py-4 ${r.popular ? "bg-clay" : "bg-forest"}`}>
                    <div>
                      <p className="font-bold">{r.name}{r.popular ? <span className="ml-2 text-[0.85rem] font-normal">Most popular</span> : null}</p>
                      <p className={`text-[0.9rem] ${r.popular ? "text-cream" : "text-cream/75"}`}>{r.note}</p>
                    </div>
                    <p className="text-[1.6rem] font-light tabular-nums">{r.price}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-paper px-[clamp(20px,2.4vw,36px)] py-5 lg:col-span-7">
              <p className="small max-w-[46ch] text-muted">{t.datesNote}</p>
              <Link href={`/apply?course=${encodeURIComponent(t.short)}`} className="btn btn-clay">Reserve with $500 deposit</Link>
            </div>
            <ul className={`bento lg:col-span-7 ${t.dates.length > 1 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-2"}`}>
              {t.dates.map(([start, end]) => (
                <li key={start}>
                  <Link
                    href={`/apply?course=${encodeURIComponent(t.short)}&start=${encodeURIComponent(start + " 2027")}`}
                    className="group flex h-full min-h-[64px] flex-col justify-center bg-paper px-4 py-3 transition-colors hover:bg-forest hover:text-cream"
                  >
                    <span className="font-bold tabular-nums">{start} – {end}</span>
                    <span className="text-[0.88rem] text-muted group-hover:text-cream/75">2027, reserve</span>
                  </Link>
                </li>
              ))}
              {t.dates.length === 1
                ? [
                    ["Inner Yoga graduates", "10% off the 300 Hour"],
                    ["Payment plans", "Spread the cost, just ask"],
                    ["Once a year", "Places limited to keep it small"],
                  ].map(([a, b]) => (
                    <li key={a} className="flex flex-col justify-center bg-paper px-4 py-3">
                      <span className="font-bold">{a}</span>
                      <span className="text-[0.88rem] text-muted">{b}</span>
                    </li>
                  ))
                : null}
              {t.dates.length > 1 ? (
                <li className="flex flex-col justify-center bg-forest px-4 py-3 text-cream">
                  <span className="font-bold">Other dates?</span>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[0.88rem] text-[#e3b08c] underline-offset-2 hover:underline">Ask on WhatsApp</a>
                </li>
              ) : null}
            </ul>
            <div className="fill zoom min-h-[200px] lg:col-span-7">
              <Pic name="shala" alt="The open-air shala at Azadi Retreat" sizes="(min-width:1024px) 55vw, 100vw" pos="50% 55%" vh={0.4} />
            </div>
          </div>
        </div>
      </section>

      <CloseSection
        lines={["Speak with us", <em key="s">before you book</em>]}
        text="A free 20-minute call with our team: an honest conversation about whether this training is your right next step."
        img={CLOSE_IMG[t.slug] ?? "contact"}
        imgPos={t.slug.startsWith("300") ? "50% 6%" : "50% 40%"}
        alt={t.slug.startsWith("300") ? "A teacher guiding a student in child’s pose" : "A student in the jungle shala"}
        primary={{ label: "Apply now", href: `/apply?course=${encodeURIComponent(t.short)}` }}
      />
    </>
  );
}
