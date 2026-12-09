"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Send } from "lucide-react";
import { CONTACT, TRAININGS } from "@/lib/site";

type Mode = "apply" | "contact";

const field = "w-full rounded-none border border-forest/20 bg-paper px-4 py-3 text-[1rem] text-ink outline-none transition-colors duration-300 placeholder:text-muted/70 enabled:hover:border-clay-soft focus:border-clay focus-visible:outline-none";
const label = "mb-1 block text-[0.92rem] font-bold text-forest";

/**
 * Application / enquiry form. Composes a complete email to the school (no server needed).
 * Course and start date can be preselected with ?course= and ?start=.
 */
export default function EnquiryForm({ mode }: { mode: Mode }) {
  const params = useSearchParams();
  const preCourse = TRAININGS.find((t) => t.short === params.get("course"))?.short ?? "";
  const [course, setCourse] = useState(preCourse);
  const [sent, setSent] = useState(false);
  const training = TRAININGS.find((t) => t.short === course);
  const preStart = params.get("start") ?? "";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [...data.entries()].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
    const subject = mode === "apply" ? `Application: ${course || "Yoga teacher training"}` : "Enquiry from the website";
    window.location.href = `${CONTACT.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-[var(--tile)] gap-y-3 sm:grid-cols-2">
      <div>
        <label htmlFor="f-name" className={label}>Full name</label>
        <input id="f-name" name="Name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="f-email" className={label}>Email</label>
        <input id="f-email" name="Email" type="email" required autoComplete="email" spellCheck={false} className={field} />
      </div>
      <div>
        <label htmlFor="f-phone" className={label}>WhatsApp number{mode === "contact" ? " (optional)" : ""}</label>
        <input id="f-phone" name="WhatsApp" type="tel" required={mode === "apply"} autoComplete="tel" placeholder="+44 7700 900000…" inputMode="tel" className={field} />
      </div>
      <div>
        <label htmlFor="f-course" className={label}>Training{mode === "contact" ? " (optional)" : ""}</label>
        <select id="f-course" name="Training" required={mode === "apply"} value={course} onChange={(e) => setCourse(e.target.value)} className={field}>
          <option value="">Select a training</option>
          {TRAININGS.map((t) => <option key={t.slug} value={t.short}>{t.menu}</option>)}
        </select>
      </div>
      {mode === "apply" ? (
        <>
          <div>
            <label htmlFor="f-start" className={label}>Start date</label>
            <select id="f-start" name="Start date" required defaultValue={preStart} key={course} className={field} disabled={!training}>
              <option value="">{training ? "Select a date" : "Choose a training first"}</option>
              {training?.dates.map(([s, en]) => <option key={s} value={`${s} 2027`}>{s} – {en} 2027</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-room" className={label}>Room type</label>
            <select id="f-room" name="Room" required className={field} defaultValue="">
              <option value="">Select a room</option>
              {(training?.rooms ?? TRAININGS[0].rooms).map((r) => (
                <option key={r.name} value={r.name}>{r.name}{training ? `, ${r.price}` : ""}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="f-exp" className={label}>Yoga experience</label>
            <select id="f-exp" name="Experience" className={field} defaultValue="">
              <option value="">Select your experience</option>
              <option>Less than 1 year</option>
              <option>1 to 2 years</option>
              <option>2 to 5 years</option>
              <option>More than 5 years</option>
            </select>
          </div>
        </>
      ) : null}
      <div className="sm:col-span-2">
        <label htmlFor="f-msg" className={label}>{mode === "apply" ? "Why this training, why now? (optional)" : "Your message"}</label>
        <textarea id="f-msg" name="Message" rows={mode === "apply" ? 2 : 3} required={mode === "contact"} className={`${field} resize-none`} />
      </div>
      <div className="flex flex-wrap items-center gap-[5px] sm:col-span-2">
        <button type="submit" className="btn btn-clay">
          <Send className="size-[18px]" aria-hidden /> {mode === "apply" ? "Send application" : "Send message"}
        </button>
        <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">Message on WhatsApp</a>
      </div>
      <p role="status" aria-live="polite" className="small text-forest sm:col-span-2">
        {sent ? "Your email app has opened with everything filled in. Just press send, and we reply within a day." : ""}
      </p>
    </form>
  );
}
