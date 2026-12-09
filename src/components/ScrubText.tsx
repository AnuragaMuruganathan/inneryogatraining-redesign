/** Splits a quote into word spans so ScrollFx can light the words up as the reader scrolls past. */
export default function ScrubText({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span data-scrub="">
      {words.map((w, i) => (
        <span key={i} data-w="">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
