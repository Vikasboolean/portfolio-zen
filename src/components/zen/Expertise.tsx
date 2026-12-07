import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowUpRight, Gauge, LayoutTemplate, RadioTower, Server } from 'lucide-react';
import { COMPETENCIES, type Competency } from '../../data';
import { useReveal } from './useReveal';

const ICONS: Record<Competency['icon'], typeof Gauge> = {
  layout: LayoutTemplate,
  radio: RadioTower,
  server: Server,
  gauge: Gauge,
};

export const Expertise = () => {
  const ref = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Competency | null>(null);
  useReveal(ref);

  const pointer = useRef({ x: 0, y: 0 });

  const placePreview = () => {
    const el = previewRef.current;
    if (!el) return;
    const { x: px, y: py } = pointer.current;
    const gap = 18;
    const margin = 12;
    let x = px + gap;
    let y = py + gap;
    if (x + el.offsetWidth > window.innerWidth - margin) x = px - gap - el.offsetWidth;
    if (y + el.offsetHeight > window.innerHeight - margin) y = py - gap - el.offsetHeight;
    x = Math.max(margin, x);
    y = Math.max(margin, y);
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const movePreview = (e: PointerEvent) => {
    pointer.current = { x: e.clientX, y: e.clientY };
    placePreview();
  };

  useLayoutEffect(placePreview, [active]);

  return (
    <section ref={ref} id="expertise" data-theme="light" className="section-spacing grid-bg relative z-[1] overflow-hidden bg-white">
      <div className="section-container">
        <h2 data-reveal className="section-title">Expertise</h2>
        <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">
          Everything a real-time product needs — clean architecture, low-latency sync, and performance that holds under load.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2" onPointerMove={movePreview} onPointerLeave={() => setActive(null)}>
          {COMPETENCIES.map((c, i) => {
            const Icon = ICONS[c.icon];
            return (
              <article
                key={c.id}
                data-reveal
                data-reveal-delay={(i % 2) * 0.1}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(c)}
                className="group relative flex min-h-[200px] items-center justify-between gap-6 overflow-hidden rounded-2xl bg-lime p-7 transition-transform duration-300 hover:-translate-y-1 md:min-h-[210px] md:p-9"
              >
                <div className="max-w-[60%]">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{c.name}</h3>
                  <p className="tools-inline mt-3 text-sm leading-relaxed text-ink/70">{c.tools}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="h-1.5 w-28 overflow-hidden rounded-full bg-ink/15">
                      <div className="h-full rounded-full bg-ink" style={{ width: `${c.percentage}%` }} />
                    </div>
                    <span className="font-mono text-xs font-semibold">{c.percentage}%</span>
                  </div>
                </div>
                <Icon className="h-20 w-20 shrink-0 md:h-24 md:w-24" strokeWidth={1.1} />
                <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 transition-transform group-hover:rotate-45" />
              </article>
            );
          })}
        </div>
      </div>

      <div
        ref={previewRef}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-50 hidden w-72 rounded-2xl bg-ink p-5 text-white shadow-2xl transition-opacity duration-200 lg:block ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {active && (
          <>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-lime">Toolkit</span>
            <p className="mt-2 text-sm leading-relaxed text-white/80">{active.tools}</p>
          </>
        )}
      </div>
    </section>
  );
};
