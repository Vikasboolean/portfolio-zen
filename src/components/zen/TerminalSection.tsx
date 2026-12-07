import { useRef } from 'react';
import { Check } from 'lucide-react';
import { TerminalPlayground } from '../TerminalPlayground';
import { useReveal } from './useReveal';

const POINTS = [
  'Type “help” to list every command',
  '“projects” and “project 1” for deep dives',
  '“neofetch” and “matrix” for a little fun',
];

export const TerminalSection = () => {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section ref={ref} id="terminal" data-theme="light" className="section-spacing overflow-hidden bg-mint">
      <div className="section-container grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 data-reveal className="section-title max-w-[12ch]">Interactive shell</h2>
          <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">
            Explore my background the engineer&rsquo;s way — a live terminal with my bio, skills and project breakdowns.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p, i) => (
              <li key={p} data-reveal data-reveal-delay={i * 0.08} className="flex items-center gap-3 text-ink/85">
                <Check className="h-5 w-5 text-lime-deep" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="rounded-3xl bg-ink p-2 shadow-[0_40px_80px_-30px_rgba(11,11,11,0.45)]">
          <TerminalPlayground />
        </div>
      </div>
    </section>
  );
};
