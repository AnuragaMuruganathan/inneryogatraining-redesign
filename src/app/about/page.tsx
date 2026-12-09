import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Contrast, Flower2, GraduationCap, House, MessagesSquare, Users } from "lucide-react";
import LineReveal from "@/components/LineReveal";
import Reveal from "@/components/Reveal";
import Pic from "@/components/Pic";
import ScrubText from "@/components/ScrubText";
import CloseSection from "@/components/CloseSection";
import { CONTACT, TEACHERS, TRAININGS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Why Inner Yoga Training began, our founder Georgina Watson, our specialist teachers and what we stand for.",
};

const DIFFERENCE = [
  { icon: Users, title: "Small groups, real support", text: "Limited to 18 students, so feedback is about you." },
  { icon: GraduationCap, title: "Specialists, not generalists", text: "Each subject taught by a teacher with real depth in it." },
  { icon: Contrast, title: "A balance of Yin and Yang", text: "Build strength, learn to soften, teach both with purpose." },
  { icon: Flower2, title: "Learning beyond asana", text: "Meditation, pranayama, anatomy, philosophy and holistic traditions." },
  { icon: House, title: "Residential immersion", text: "Living and learning together, free from everyday distraction." },
  { icon: MessagesSquare, title: "Practical teaching confidence", text: "Sequencing, cueing and holding space for real bodies." },
];

const SUBJECTS = ["Vinyasa", "Yin Yoga", "Functional anatomy", "Meditation", "Pranayama", "Yoga philosophy", "Ayurveda", "Traditional Chinese Medicine"];

const VALUES = [
  { title: "Care before performance", text: "Students learn best when they feel safe to ask, make mistakes and grow." },
  { title: "Depth before volume", text: "Small groups and specialists give every subject the attention it deserves." },
  { title: "Tradition, thoughtfully applied", text: "We honour yoga’s roots and apply them responsibly to modern classes." },
  { title: "Respect for people and place", text: "We approach Balinese culture, community and land with humility." },
  { title: "Learning that continues", text: "Graduation is the beginning of a teacher’s development, not the end." },
];

export default function About() {
  return (
    <>
      {/* Hero: statement left, layered photos right */}
      <section className="hero-screen bg-cream">
        <div className="grid h-full gap-[var(--tile)] lg:grid-cols-[1fr_1.1fr]">
          <div className="wrap flex flex-col justify-center gap-6 py-[var(--section-y)] lg:mx-0 lg:max-w-none lg:pr-[clamp(24px,4vw,64px)]">
            <LineReveal as="h1" onMount className="h1" lines={["Yoga education that", "leaves you more", <em key="a">connected to yourself</em>]} />
            <p className="lead">
              Inner Yoga Training began in Ubud in 2017 with a simple belief: a training should leave people more
              connected to themselves, not more exhausted or overwhelmed.
            </p>
            <figure className="border-l-2 border-clay pl-5">
              <blockquote className="text-[1.15rem] italic text-forest">
                <ScrubText text="A complete practice needs both strength and stillness. A complete teacher learns how to honour both." />
              </blockquote>
            </figure>
          </div>
          <div className="bento min-h-[420px] grid-cols-2 grid-rows-[1.3fr_1fr]">
            <div className="fill zoom col-span-2">
              <Pic name="trainings" alt="Students practising with straps in the open-air shala" sizes="(min-width:1024px) 52vw, 100vw" priority pos="50% 55%" />
            </div>
            <div className="fill zoom">
              <Pic name="teaching-circle" alt="Teachers leading a seated circle" sizes="(min-width:1024px) 26vw, 50vw" pos="50% 40%" />
            </div>
            <div className="fill zoom">
              <Pic name="pool-lounge" alt="The pool and lounge at Azadi Retreat" sizes="(min-width:1024px) 26vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="bg-forest text-cream on-dark">
        <div className="grid lg:min-h-[min(76svh,680px)] lg:grid-cols-[1.3fr_1fr]">
          <div className="fill zoom min-h-[340px]">
            <Pic name="georgina" alt="Georgina Watson, founder of Inner Yoga Training" sizes="(min-width:1024px) 56vw, 100vw" pos="40% 35%" vh={0.76} />
          </div>
          <div className="flex flex-col justify-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(32px,4.4vw,72px)]">
            <LineReveal className="h2" lines={["Georgina Watson", <em key="g">founder, E-RYT500</em>]} />
            <p className="lead">
              Her path began with meditation in an ashram in India, continued through Vinyasa teacher training in
              Bali and deepened through more than 500 hours of Yin study.
            </p>
            <p className="lead">
              She saw students arrive depleted and push through draining schedules, and built a training where people
              feel safe, supported and genuinely known.
            </p>
            <div className="flex flex-wrap gap-[5px] pt-1">
              <a href={CONTACT.call} target="_blank" rel="noopener noreferrer" className="btn btn-clay">Book a call with Georgina</a>
            </div>
          </div>
        </div>
      </section>

      {/* Difference: six tiles around a heading */}
      <section id="difference" className="pad bg-cream">
        <div className="wrap">
          <div className="bento sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(clamp(200px,28vh,250px),auto)]">
            <div className="flex flex-col justify-between gap-6 bg-forest p-[clamp(24px,2.6vw,40px)] text-cream on-dark">
              <LineReveal className="h2" lines={["What makes", "Inner Yoga", <em key="d">different</em>]} />
              <p className="small text-cream/75">The right school is the one whose teaching, people and place fit the way you want to learn.</p>
            </div>
            {DIFFERENCE.slice(0, 3).map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05} className="flex flex-col gap-[5px] bg-paper p-[clamp(20px,2.4vw,36px)]">
                <d.icon aria-hidden className="mb-auto size-7 text-clay" strokeWidth={1.5} />
                <h3 className="pt-5 text-[clamp(1.3rem,1.7vw,1.65rem)] font-light leading-tight">{d.title}</h3>
                <p className="small text-muted">{d.text}</p>
              </Reveal>
            ))}
            {DIFFERENCE.slice(3).map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05} className="flex flex-col gap-[5px] bg-paper p-[clamp(20px,2.4vw,36px)]">
                <d.icon aria-hidden className="mb-auto size-7 text-clay" strokeWidth={1.5} />
                <h3 className="pt-5 text-[clamp(1.3rem,1.7vw,1.65rem)] font-light leading-tight">{d.title}</h3>
                <p className="small text-muted">{d.text}</p>
              </Reveal>
            ))}
            <div className="fill zoom min-h-[220px]">
              <Pic name="real-life" alt="Teacher adjusting a student in a supine twist" sizes="(min-width:1024px) 24vw, (min-width:640px) 50vw, 100vw" pos="50% 50%" />
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="bg-sand">
        <div className="grid lg:min-h-[min(74svh,680px)] lg:grid-cols-[1fr_1fr]">
          <div className="wrap flex flex-col justify-center gap-5 py-[var(--section-y)] lg:mx-0 lg:max-w-none lg:pr-[clamp(24px,4vw,64px)]">
            <LineReveal className="h2" lines={["A curriculum for", <em key="c">the whole teacher</em>]} />
            <p className="lead">
              Traditional teachings in conversation with functional anatomy, modern teaching practice, Ayurveda and
              Traditional Chinese Medicine. Some arrive ready to teach, others because life needs to change. Both are welcome.
            </p>
            <ul className="flex flex-wrap gap-1">
              {SUBJECTS.map((s) => (
                <li key={s} className="rounded-full border border-forest/25 bg-paper px-4 py-2 text-[0.95rem] text-forest">{s}</li>
              ))}
            </ul>
          </div>
          <div className="fill zoom min-h-[300px]">
            <Pic name="curriculum" alt="Students studying together on the shala floor" sizes="(min-width:1024px) 50vw, 100vw" pos="50% 45%" vh={0.74} />
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section id="teachers" className="screen pad bg-cream">
        <div className="wrap flex h-full flex-col gap-[var(--tile)]">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 bg-paper p-[clamp(24px,3vw,40px)]">
            <LineReveal className="h2" lines={["Learn from", <em key="t">specialist teachers</em>]} />
            <p className="small max-w-[48ch] text-muted">
              A team we have worked with for years, all living in Bali. Your Vinyasa and Yin teachers are with you
              throughout the training.
            </p>
          </div>
          <div className="bento min-h-0 flex-1 grid-cols-2 lg:grid-cols-4 lg:grid-rows-[minmax(200px,1fr)_auto]">
            {TEACHERS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06} as="article" className="grid min-h-0 grid-rows-[minmax(200px,1fr)_auto] bg-paper lg:row-span-2 lg:grid-rows-subgrid lg:gap-0">
                <div className="fill zoom">
                  <Pic name={t.img} alt={t.name} sizes="(min-width:1024px) 24vw, 50vw" pos="50% 25%" />
                </div>
                <div className="p-[clamp(16px,1.8vw,26px)]">
                  <h3 className="h3">{t.name}</h3>
                  <p className="small text-muted">{t.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values + place */}
      <section id="values" className="screen bg-forest-deep text-cream on-dark">
        <div className="grid h-full lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center gap-6 px-[var(--gutter)] py-[var(--section-y)] lg:pr-[clamp(32px,4vw,64px)]">
            <LineReveal className="h2" lines={["The values behind", <em key="v">our training</em>]} />
            <ul className="divide-y divide-cream/15 border-y border-cream/15">
              {VALUES.map((v) => (
                <li key={v.title} className="grid gap-1 py-3.5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-6">
                  <h3 className="font-bold">{v.title}</h3>
                  <p className="small text-cream/75">{v.text}</p>
                </li>
              ))}
            </ul>
            <p className="small text-cream/75">
              We train at Azadi Retreat on the edge of Ubud, among rice terraces and greenery.{" "}
              <Link href="/accommodation" className="link-arrow">See the retreat</Link>
            </p>
          </div>
          <div className="fill zoom min-h-[320px]">
            <Pic name="rice-field" alt="Azadi Retreat among terraced rice fields" sizes="(min-width:1024px) 50vw, 100vw" pos="50% 50%" vh={1} />
          </div>
        </div>
      </section>

      {/* Paths */}
      <section id="paths" className="pad bg-sand">
        <div className="wrap">
          <div className="bento md:grid-cols-[1.1fr_1fr_1fr_1fr]">
            <div className="flex flex-col justify-center bg-paper p-[clamp(24px,2.6vw,40px)]">
              <LineReveal className="h2" lines={["Find the training", <em key="p">that meets you</em>]} />
            </div>
            {TRAININGS.map((t) => (
              <Link key={t.slug} href={`/trainings/${t.slug}`} className="group flex flex-col gap-[5px] bg-forest p-[clamp(22px,2.4vw,36px)] text-cream transition-colors hover:bg-[#3a4b3f]">
                <span className="u-line w-fit text-[clamp(1.35rem,1.8vw,1.7rem)] font-light leading-tight">{t.short} Training</span>
                <span className="small text-cream/75">{t.cardText}</span>
                <span className="mt-auto flex items-center gap-2 pt-3 font-bold text-[#e3b08c]">
                  From {t.from} <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CloseSection
        lines={["Your next chapter", <em key="n">can begin here</em>]}
        text="Take time to explore the courses, see what is included and get to know the people who will guide you."
        img="garden-walk"
        imgPos="50% 60%"
        alt="Student walking through the tropical garden at Azadi Retreat"
        primary={{ label: "Dates & pricing", href: "/dates-pricing" }}
      />
    </>
  );
}
