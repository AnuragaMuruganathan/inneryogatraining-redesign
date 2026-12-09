import type { Metadata } from "next";
import { Suspense } from "react";
import { CircleCheck, CreditCard, Luggage } from "lucide-react";
import LineReveal from "@/components/LineReveal";
import Pic from "@/components/Pic";
import EnquiryForm from "@/components/EnquiryForm";
import CloseSection from "@/components/CloseSection";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply for yoga teacher training in Ubud, Bali. Choose your course, dates and room, and reserve with a $500 deposit.",
};

const STEPS = [
  { icon: CircleCheck, title: "Apply", text: "Tell us about you, your training and dates." },
  { icon: CreditCard, title: "Confirm", text: "Pay the $500 deposit securely to reserve your place." },
  { icon: Luggage, title: "Prepare", text: "Receive your welcome pack with everything you need." },
];

export default function Apply() {
  return (
    <>
      <section className="hero-screen pad bg-cream">
        <div className="wrap h-full">
          <div className="bento h-full lg:grid-cols-[1fr_1.55fr]">
            <div className="grid min-h-0 grid-rows-[auto_minmax(200px,1fr)] gap-[var(--tile)]">
              <div className="flex flex-col gap-4 bg-forest p-[clamp(22px,2.6vw,40px)] text-cream on-dark">
                <LineReveal as="h1" onMount className="h2" lines={["Apply for", <em key="a">yoga teacher training</em>]} />
                <ul className="grid gap-3">
                  {STEPS.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex gap-3">
                      <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-[#e3b08c]" strokeWidth={1.5} />
                      <span><strong>{title}.</strong> <span className="text-cream/78">{text}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="fill">
                <Pic name="flower-circle" alt="Opening circle around a flower mandala" sizes="(min-width:1024px) 38vw, 100vw" priority pos="50% 65%" />
              </div>
            </div>
            <div className="flex flex-col justify-center bg-paper p-[clamp(20px,2.6vw,44px)]">
              <Suspense>
                <EnquiryForm mode="apply" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <CloseSection
        lines={["Not sure yet?", <em key="n">Speak with us first</em>]}
        text="A free 20-minute call about your experience and whether you’re ready, honestly and without pressure."
        img="meditation"
        imgPos="30% 40%"
        alt="Students meditating together"
      />
    </>
  );
}
