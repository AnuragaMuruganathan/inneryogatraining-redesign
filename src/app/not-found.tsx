import Link from "next/link";

export default function NotFound() {
  return (
    <section className="last bg-cream">
      <div className="wrap flex h-full min-h-[420px] flex-col items-start justify-center gap-5 py-[var(--section-y)]">
        <h1 className="h1">This page has moved on.</h1>
        <p className="lead">Let’s find your way back to the practice.</p>
        <div className="flex flex-wrap gap-[5px]">
          <Link href="/" className="btn btn-clay">Home</Link>
          <Link href="/dates-pricing" className="btn btn-line">Dates & pricing</Link>
        </div>
      </div>
    </section>
  );
}
