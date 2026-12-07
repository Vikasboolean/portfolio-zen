import { useRef } from 'react';
import { Check, Quote } from 'lucide-react';
import { FEEDBACKS, MILESTONES } from '../../data';
import { useReveal } from './useReveal';

export const Experience = () => {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section ref={ref} id="experience" data-theme="dark" className="section-spacing relative overflow-hidden bg-black text-white">
      <div className="section-container">
        <h2 data-reveal className="section-title">Experience</h2>
        <p data-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
          Professional milestones across streaming infrastructure, WebRTC and high-concurrency systems.
        </p>

        <ol className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {MILESTONES.map((m) => (
            <li key={m.id} data-reveal className="grid gap-6 py-10 md:grid-cols-[160px_1fr_1fr] md:gap-10">
              <span className="text-5xl font-extrabold tracking-tight text-lime">{m.year}</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{m.title}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-white/50">{m.role}</p>
                <p className="mt-4 leading-relaxed text-white/70">{m.description}</p>
              </div>
              <p className="flex gap-3 self-start rounded-2xl border border-lime/20 bg-lime/5 p-5 text-sm leading-relaxed text-white/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                {m.highlight}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {FEEDBACKS.map((f, i) => (
            <figure key={f.id} data-reveal data-reveal-delay={i * 0.1} className="rounded-3xl bg-white/[0.04] p-8 ring-1 ring-white/10">
              <Quote className="h-7 w-7 text-lime" />
              <blockquote className="mt-5 text-lg leading-relaxed text-white/85">{f.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lime text-sm font-bold text-ink">{f.avatar}</span>
                <span>
                  <span className="block font-semibold">{f.name}</span>
                  <span className="block text-sm text-white/50">
                    {f.role}, {f.company}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
