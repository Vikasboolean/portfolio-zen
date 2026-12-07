export const RollText = ({ text }: { text: string }) => (
  <span aria-label={text} className="inline-flex">
    {Array.from(text).map((ch, i) => (
      <span key={i} className="roll-letter" aria-hidden="true">
        <span style={{ transitionDelay: `${i * 18}ms` }}>{ch === ' ' ? '\u00A0' : ch}</span>
        <span style={{ transitionDelay: `${i * 18}ms` }}>{ch === ' ' ? '\u00A0' : ch}</span>
      </span>
    ))}
  </span>
);
