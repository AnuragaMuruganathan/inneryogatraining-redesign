import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarDays, Mail, MessageCircle, Phone } from "lucide-react";
import LineReveal from "@/components/LineReveal";
import Pic from "@/components/Pic";
import EnquiryForm from "@/components/EnquiryForm";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to Inner Yoga Training: book a free call, message us on WhatsApp or email join@inneryogatraining.com.",
};

const METHODS = [
  { icon: CalendarDays, title: "Book a free call", text: "20 minutes with our team", href: CONTACT.call, ext: true },
  { icon: MessageCircle, title: "WhatsApp", text: CONTACT.phone, href: CONTACT.whatsapp, ext: true },
  { icon: Mail, title: "Email", text: CONTACT.email, href: CONTACT.emailHref, ext: false },
  { icon: Phone, title: "Call", text: CONTACT.phone, href: CONTACT.phoneHref, ext: false },
];

export default function Contact() {
  return (
    <>
      <section className="hero-screen bg-cream">
        <div className="grid h-full gap-[var(--tile)] lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-center gap-6 px-[var(--gutter)] py-[var(--section-y)] lg:pr-[clamp(28px,4vw,64px)]">
            <LineReveal as="h1" onMount className="h1" lines={["Have questions?", <em key="c">We’d love to help.</em>]} />
            <p className="lead">
              Ready to join or just exploring, we’ll guide you through every step and help you choose the training
              that is right for you. No question is too small.
            </p>
            <ul className="grid gap-[var(--tile)] sm:grid-cols-2">
              {METHODS.map(({ icon: Icon, title, text, href, ext }) => (
                <li key={title}>
                  <a
                    href={href}
                    {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full items-center gap-4 bg-forest px-5 py-4 text-cream transition-colors hover:bg-forest-deep"
                  >
                    <Icon aria-hidden className="size-6 shrink-0 text-[#e3b08c]" strokeWidth={1.5} />
                    <span className="min-w-0">
                      <span className="u-line block w-fit font-bold">{title}</span>
                      <span className="block truncate text-[0.92rem] text-cream/75">{text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="small text-muted">{CONTACT.address}</p>
          </div>
          <div className="fill min-h-[320px]">
            <Pic name="contact" alt="A smiling student seated among tropical leaves" sizes="(min-width:1024px) 48vw, 100vw" priority pos="50% 35%" vh={0.92} />
          </div>
        </div>
      </section>

      <section id="message" className="last bg-sand">
        <div className="wrap h-full py-[clamp(12px,2vh,28px)]">
          <div className="bento h-full w-full lg:grid-cols-[1fr_2fr]">
            <div className="flex flex-col justify-between gap-3 bg-forest p-[clamp(22px,2.6vw,40px)] text-cream on-dark">
              <LineReveal className="h2" lines={["Send us", <em key="m">a message</em>]} />
              <ul className="grid gap-3">
                {[
                  ["Here to help you begin", "Ready to join or just exploring, we guide every step."],
                  ["Real people, real support", "A caring team who has walked this path."],
                  ["Find clarity", "Not sure which training fits? We’ll help you choose."],
                  ["Stay connected", "Email, WhatsApp or a call. We usually reply within a day."],
                ].map(([h, p]) => (
                  <li key={h} className="border-t border-cream/15 pt-2.5">
                    <p className="font-bold">{h}</p>
                    <p className="text-[0.92rem] leading-snug text-cream/72">{p}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center bg-paper px-[clamp(20px,2.6vw,40px)] py-[clamp(16px,2.4vh,32px)]">
              <Suspense>
                <EnquiryForm mode="contact" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
