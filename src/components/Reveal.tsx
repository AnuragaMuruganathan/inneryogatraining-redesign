import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" | "article" };

/**
 * Fades content up once as it enters (CSS + one shared IntersectionObserver, see RevealObserver).
 * Final layout is reserved from the start; content is only hidden once JS is running.
 */
export default function Reveal({ children, className, delay = 0, as = "div" }: Props) {
  const Tag = as;
  return (
    <Tag data-reveal="" className={className} style={delay ? ({ "--rd": `${delay}s` } as React.CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
