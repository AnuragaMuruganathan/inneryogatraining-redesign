import Link from "next/link";
import { CONTACT, TRAININGS } from "@/lib/site";

export default function Footer() {
  return (
    <footer data-site-footer className="bg-forest-deep text-cream">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-9 lg:grid-cols-[1.3fr_1fr_1.25fr_1.25fr] lg:gap-x-10">
        <div className="col-span-2 flex flex-col gap-3 lg:col-span-1">
          <Link href="/" aria-label="Inner Yoga Training, home" className="w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Inner Yoga Training" width={180} height={105} loading="lazy" className="h-[56px] w-auto brightness-0 invert opacity-90" />
          </Link>
          <p className="max-w-[30ch] text-[0.95rem] leading-relaxed text-cream/70">
            Step away from daily life and give yourself space to grow.
          </p>
        </div>
        <nav aria-label="Footer: explore">
          <ul className="flex flex-col">
            <li><Link className="foot-link" href="/about">About</Link></li>
            <li><Link className="foot-link" href="/dates-pricing">Dates & pricing</Link></li>
            <li><Link className="foot-link" href="/accommodation">Accommodation</Link></li>
            <li><Link className="foot-link" href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Footer: trainings">
          <ul className="flex flex-col">
            {TRAININGS.map((t) => (
              <li key={t.slug}><Link className="foot-link" href={`/trainings/${t.slug}`}>{t.short} Training</Link></li>
            ))}
            <li><Link className="foot-link" href="/apply">Apply now</Link></li>
          </ul>
        </nav>
        <ul className="col-span-2 flex flex-col lg:col-span-1">
          <li><a className="foot-link" href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
          <li><a className="foot-link break-all" href={CONTACT.emailHref}>{CONTACT.email}</a></li>
          <li><a className="foot-link" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li className="text-[var(--nav-size)] text-cream/78">{CONTACT.address}</li>
        </ul>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-2 border-t border-cream/10 py-3.5 text-[0.85rem] text-cream/60">
        <p>© 2026 Inner Yoga Training. All rights reserved.</p>
        <p>Yoga Alliance Registered Yoga School</p>
      </div>
    </footer>
  );
}
