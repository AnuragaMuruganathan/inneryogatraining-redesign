import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Sprout, Users } from "lucide-react";
import HeroVideo from "@/components/HeroVideo";
import ScrubText from "@/components/ScrubText";
import LineReveal from "@/components/LineReveal";
import Reveal from "@/components/Reveal";
import Pic from "@/components/Pic";
import Accordion from "@/components/Accordion";
import CloseSection from "@/components/CloseSection";
import { CONTACT, FAQ, TRAININGS } from "@/lib/site";

const PILLARS = [
  { icon: Users, title: "Small groups, real support", text: "Only 18 students per course, with mentoring from teachers who truly know you." },
  { icon: Sprout, title: "Holistic curriculum", text: "Philosophy, meditation, pranayama, Ayurveda and TCM, beyond asana." },
  { icon: HeartHandshake, title: "Authentic teachers", text: "Specialists who teach Vinyasa, Yin, anatomy and TCM from lived practice." },
  { icon: Compass, title: "Dual certification", text: "Yoga Alliance certified to teach both Vinyasa and Yin Yoga." },
];

export default function Home() {
  return (
    <>
      {/* Hero: video with heading, course rail along the bottom */}
      <section className="hero-screen grid min-h-[640px] grid-rows-[1fr_auto] bg-forest-deep lg:min-h-0">
        <div className="relative isolate flex items-end overflow-hidden">
          <HeroVideo />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-0 h-[65%] bg-gradient-to-t from-[rgb(20_26_21/0.62)] to-transparent" />
          <div className="wrap relative z-10 pb-[clamp(24px,4vh,44px)] text-cream">
            <LineReveal as="h1" onMount className="display max-w-[16ch]" lines={["Yoga teacher training", <em key="u">in Ubud, Bali</em>]} />
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="text-[clamp(1.05rem,1.3vw,1.25rem)] text-cream/90">Transform your practice. Awaken the teacher within.</p>
              <div className="flex flex-wrap gap-[5px]">
                <Link href="/apply" className="btn btn-clay">Apply now</Link>
                <a href="#trainings" className="btn btn-light">Explore trainings</a>
              </div>
            </div>
          </div>
        </div>
        <nav aria-label="Training courses" className="grid gap-[var(--tile)] bg-forest-deep pt-[var(--tile)] sm:grid-cols-3">
          {TRAININGS.map((t) => (
            <Link
              key={t.slug}
              href={`/trainings/${t.slug}`}
              className="group flex items-center justify-between gap-4 bg-forest px-[var(--gutter)] py-4 text-cream transition-colors hover:bg-[#3a4b3f] sm:px-6 lg:py-5"
            >
              <span className="flex flex-col">
                <span className="u-line w-fit text-[1.05rem] font-bold">{t.short} Training</span>
                <span className="text-[0.92rem] text-cream/70">{t.days}, from {t.from}</span>
              </span>
              <ArrowRight aria-hidden className="size-5 shrink-0 text-[#e3b08c]" />
            </Link>
          ))}
        </nav>
      </section>

      {/* Welcome: bento mosaic */}
      <section id="welcome" className="screen pad bg-cream">
        <div className="wrap h-full">
          <div className="bento h-full lg:grid-cols-12 lg:grid-rows-[1fr_1fr_0.95fr]">
            <div className="fill zoom min-h-[300px] lg:col-span-6 lg:row-span-3">
              <Pic name="welcome" alt="Students in a supported backbend in the open-air shala" sizes="(min-width:1024px) 46vw, 100vw" pos="50% 60%" vh={0.88} />
            </div>
            <Reveal className="flex flex-col justify-center gap-4 bg-paper p-[clamp(24px,3vw,44px)] lg:col-span-6 lg:row-span-2">
              <LineReveal className="h2" lines={["Welcome to", <em key="w">Inner Yoga Training</em>]} />
              <p className="lead">
                Running in Ubud since 2017. Small groups, specialist teachers and a genuine commitment to every
                student, for an experience that goes deeper than most expect.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[0.98rem] text-forest">
                <li><strong>1,000+</strong> graduates</li>
                <li><strong>4.8</strong> Google rating</li>
                <li>Yoga Alliance <strong>RYS 200</strong></li>
              </ul>
              <div><Link href="/about" className="btn btn-forest mt-1">Our story</Link></div>
            </Reveal>
            <div className="fill zoom min-h-[220px] lg:col-span-3">
              <Pic name="meditation" alt="Students meditating with eyes closed" sizes="(min-width:1024px) 23vw, 100vw" pos="30% 40%" />
            </div>
            <div className="flex flex-col justify-end gap-[5px] bg-forest p-[clamp(20px,2.2vw,32px)] text-cream lg:col-span-3">
              <p className="text-[clamp(1.3rem,1.8vw,1.7rem)] font-light leading-tight">Never more than 18 students.</p>
              <p className="small text-cream/75">Your teachers know your name, your practice and where you need support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey: forest split with testimonial */}
      <section id="journey" className="screen bg-forest text-cream on-dark">
        <div className="grid h-full lg:grid-cols-[1fr_1.05fr]">
          <div className="fill zoom min-h-[360px]">
            <Pic name="journey" alt="Graduates in white walking together at Azadi Retreat" sizes="(min-width:1024px) 49vw, 100vw" pos="50% 35%" vh={1} />
          </div>
          <div className="flex flex-col justify-center gap-6 px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(32px,5vw,80px)]">
            <LineReveal className="h2" lines={["A transformational", <em key="j">journey</em>]} />
            <p className="lead">
              Every training runs at Azadi Retreat on the edge of Ubud, among rice terraces and jungle, where
              stepping away from normal life makes things possible that would not happen at home.
            </p>
            <Reveal>
              <figure className="border-l-2 border-[#e3b08c] pl-6">
                <blockquote className="quote">
                  <ScrubText text="“I didn’t just leave with a certificate; I left with a new version of myself.”" />
                </blockquote>
                <figcaption className="mt-3 text-[0.98rem] text-cream/70">Tímea Máthé, 200 Hour Yoga Teacher Training</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section id="why" className="pad bg-cream">
        <div className="wrap lg:h-[min(82svh,740px)]">
          <div className="bento h-full lg:grid-cols-12 lg:grid-rows-[auto_1fr_1fr]">
            <div className="fill zoom min-h-[320px] lg:col-span-5 lg:row-span-3">
              <Pic name="why" alt="Teacher guiding a student in dancer pose" sizes="(min-width:1024px) 38vw, 100vw" pos="45% 40%" vh={0.88} />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4 bg-paper p-[clamp(24px,3vw,40px)] lg:col-span-7">
              <LineReveal className="h2" lines={["Why choose", <em key="y">Inner Yoga Training</em>]} />
              <Link href="/about" className="link-arrow">Meet the team <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            <div className="bento grid-cols-1 sm:grid-cols-2 lg:col-span-7 lg:row-span-2">
              {PILLARS.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.06} className={`flex flex-col justify-end gap-[5px] p-[clamp(20px,2.4vw,36px)] ${i === 1 || i === 2 ? "bg-forest text-cream" : "bg-paper"}`}>
                  <Icon aria-hidden className={`mb-auto size-7 ${i === 1 || i === 2 ? "text-[#e3b08c]" : "text-clay"}`} strokeWidth={1.5} />
                  <h3 className="pt-6 text-[clamp(1.35rem,1.9vw,1.8rem)] font-light leading-tight">{title}</h3>
                  <p className={`text-[1rem] leading-relaxed ${i === 1 || i === 2 ? "text-cream/78" : "text-muted"}`}>{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trainings */}
      <section id="trainings" className="screen pad bg-sand">
        <div className="wrap flex h-full flex-col gap-[var(--tile)]">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 bg-paper p-[clamp(24px,3vw,40px)]">
            <LineReveal className="h2" lines={["Three residential trainings", <em key="t">in Ubud</em>]} />
            <div className="flex max-w-[46ch] flex-col items-start gap-3">
              <p className="small text-muted">
                All-inclusive at Azadi Retreat: accommodation, meals, airport pickup and certification.
              </p>
              <Link href="/dates-pricing" className="link-arrow">Compare dates & prices <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
          </div>
          <div className="bento min-h-0 flex-1 md:grid-cols-3 md:grid-rows-[minmax(220px,1fr)_auto]">
            {TRAININGS.map((t, i) => (
              <Reveal key={t.slug} delay={i * 0.08} as="article" className="group relative grid min-h-0 grid-rows-[minmax(220px,1fr)_auto] bg-paper md:row-span-2 md:grid-rows-subgrid md:gap-0">
                <div className="fill zoom">
                  <Pic name={t.cardImg} alt={`${t.menu} in Ubud`} sizes="(min-width:1024px) 32vw, (min-width:768px) 32vw, 100vw" pos="50% 35%" vh={0.42} />
                </div>
                <div className="flex flex-col gap-[5px] p-[clamp(20px,2.2vw,32px)]">
                  <h3 className="text-[clamp(1.35rem,1.9vw,1.75rem)] font-light leading-tight">
                    <Link href={`/trainings/${t.slug}`} className="u-line after:absolute after:inset-0">{t.menu}</Link>
                  </h3>
                  <p className="small text-muted">{t.cardText}</p>
                  <p className="flex items-center justify-between pt-1 text-[0.98rem]">
                    <span className="text-forest">{t.days}, {t.level.toLowerCase()}</span>
                    <span className="font-bold text-clay">From {t.from}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Begin */}
      <section id="begin" className="bg-forest-deep text-cream on-dark">
        <div className="grid lg:min-h-[min(72svh,660px)] lg:grid-cols-[1.25fr_1fr]">
          <div className="fill zoom min-h-[320px]">
            <Pic name="transformation" alt="Two students embracing on graduation day" sizes="(min-width:1024px) 56vw, 100vw" pos="50% 30%" vh={0.72} />
          </div>
          <div className="flex flex-col justify-center gap-5 px-[var(--gutter)] py-[var(--section-y)] lg:px-[clamp(32px,4.4vw,72px)]">
            <LineReveal className="h2" lines={["You don’t have to know", "where you’re heading,", <em key="b">only that it’s time to begin.</em>]} />
            <p className="lead">This isn’t just about learning to teach yoga. It’s about learning to live it.</p>
            <div className="flex flex-wrap gap-[5px]">
              <Link href="/apply" className="btn btn-clay">Apply now</Link>
              <a href={CONTACT.call} target="_blank" rel="noopener noreferrer" className="btn btn-light">Book a free call</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="screen pad bg-cream">
        <div className="wrap h-full">
          <div className="bento h-full lg:grid-cols-12">
            <div className="grid min-h-0 grid-rows-[auto_minmax(240px,1fr)] gap-[var(--tile)] lg:col-span-5">
              <div className="bg-forest p-[clamp(24px,3vw,40px)] text-cream on-dark">
                <LineReveal className="h2" lines={["Frequently asked", <em key="f">questions</em>]} />
                <p className="small mt-3 text-cream/75">
                  Happy to chat before you book? <a href={CONTACT.call} target="_blank" rel="noopener noreferrer" className="link-arrow">Book a call with Georgina</a>
                </p>
              </div>
              <div className="fill zoom">
                <Pic name="flower-circle" alt="Students seated around a Balinese flower mandala" sizes="(min-width:1024px) 38vw, 100vw" pos="50% 60%" />
              </div>
            </div>
            <div className="flex flex-col justify-center bg-paper px-[clamp(20px,3vw,48px)] py-6 lg:col-span-7">
              <Accordion items={FAQ} />
            </div>
          </div>
        </div>
      </section>

      <CloseSection
        lines={["Still have questions?", <em key="c">Let’s connect.</em>]}
        text="Choosing a teacher training is a big decision. Talk it through with us on a short, free call."
        img="journey-awaits"
        imgPos="60% 50%"
        alt="Student resting against a wooden pillar in the jungle shala"
      />
    </>
  );
}
