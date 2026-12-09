import type { ReactNode } from "react";

type Props = {
  lines: ReactNode[];
  className?: string;
  as?: "h1" | "h2";
  /** Animate on page load instead of on scroll (hero headings). */
  onMount?: boolean;
};

/** Kinetic heading: each line rises inside its own mask and never leaves its line box. */
export default function LineReveal({ lines, className, as = "h2", onMount = false }: Props) {
  const Tag = as;
  return (
    <Tag className={className} data-lines={onMount ? "mount" : ""}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <span className="line-inner" style={{ "--i": i } as React.CSSProperties}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
