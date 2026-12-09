import Link from "next/link";
import { CalendarDays, Mail, MessageCircle } from "lucide-react";
import Pic from "./Pic";
import LineReveal from "./LineReveal";
import { CONTACT } from "@/lib/site";

type Props = {
  lines: React.ReactNode[];
  text: string;
  img: string;
  imgPos?: string;
  alt: string;
  primary?: { label: string; href: string };
};

/** Last section on every page. Sized so it fills the screen together with the footer. */
export default function CloseSection({ lines, text, img, imgPos, alt, primary }: Props) {
  return (
    <section className="last bg-paper">
      <div className="grid h-full lg:grid-cols-2">
        <div className="wrap flex flex-col justify-center gap-5 py-[var(--section-y)] lg:mx-0 lg:max-w-none lg:pr-[clamp(24px,4vw,72px)]">
          <LineReveal className="h2" lines={lines} />
          <p className="lead">{text}</p>
          <div className="flex flex-wrap gap-[5px]">
            {primary ? (
              <Link href={primary.href} className="btn btn-clay">{primary.label}</Link>
            ) : null}
            <a href={CONTACT.call} target="_blank" rel="noopener noreferrer" className={`btn ${primary ? "btn-line" : "btn-clay"}`}>
              <CalendarDays className="size-[18px]" aria-hidden /> Book a free call
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <MessageCircle className="size-[18px]" aria-hidden /> WhatsApp
            </a>
            {!primary ? (
              <a href={CONTACT.emailHref} className="btn btn-line">
                <Mail className="size-[18px]" aria-hidden /> Email us
              </a>
            ) : null}
          </div>
        </div>
        <div className="fill zoom min-h-[300px]">
          <Pic name={img} alt={alt} sizes="(min-width:1024px) 50vw, 100vw" pos={imgPos} vh={0.75} />
        </div>
      </div>
    </section>
  );
}
