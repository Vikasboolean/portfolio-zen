import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data';
import type { Project } from '../../types';
import { useReveal } from './useReveal';

interface WorkProps {
  onOpen: (project: Project) => void;
}

const offsetOf = (i: number, active: number, n: number) => {
  let o = (i - active + n) % n;
  if (o > n / 2) o -= n;
  return o;
};

export const Work = ({ onOpen }: WorkProps) => {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const dragX = useRef<number | null>(null);
  const dragged = useRef(false);
  const n = PROJECTS.length;
  useReveal(ref);

  const go = (dir: number) => setActive((a) => (a + dir + n) % n);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'Enter') onOpen(PROJECTS[active]);
    else return;
    e.preventDefault();
  };

  return (
    <section ref={ref} id="work" data-theme="light" className="section-spacing relative overflow-hidden bg-white">
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 data-reveal className="section-title">Selected work</h2>
            <p data-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-ink/65">
              High-performance real-time applications — adaptive sync protocols, optimized memory management and robust offline architectures.
            </p>
          </div>
          <span data-reveal className="font-mono text-sm text-ink/50">
            {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
        </div>

        <div
          data-reveal
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects carousel. Use arrow keys to browse, Enter to view."
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={(e) => {
            dragX.current = e.clientX;
            dragged.current = false;
          }}
          onPointerUp={(e) => {
            if (dragX.current === null) return;
            const dx = e.clientX - dragX.current;
            dragX.current = null;
            if (Math.abs(dx) > 50) {
              dragged.current = true;
              go(dx < 0 ? 1 : -1);
            }
          }}
          className="relative mt-14 h-[460px] touch-pan-y touch-pinch-zoom select-none outline-none [perspective:1600px] focus-visible:ring-2 focus-visible:ring-lime md:h-[520px]"
        >
          {PROJECTS.map((p, i) => {
            const o = offsetOf(i, active, n);
            const isActive = o === 0;
            return (
              <article
                key={p.id}
                className="glass-card absolute left-1/2 top-0 h-full w-[82%] max-w-[420px] overflow-hidden rounded-3xl p-3 transition-all duration-700 [transition-timing-function:cubic-bezier(0.7,0,0.2,1)]"
                style={{
                  transform: `translateX(calc(-50% + ${o * 78}%)) rotateY(${o * -32}deg) scale(${isActive ? 1 : 0.84})`,
                  zIndex: 10 - Math.abs(o),
                  opacity: Math.abs(o) > 1 ? 0 : isActive ? 1 : 0.6,
                }}
                aria-hidden={!isActive}
                onClick={() => {
                  if (dragged.current) return;
                  if (isActive) onOpen(p);
                  else setActive(i);
                }}
              >
                <div className="group relative h-[62%] cursor-pointer overflow-hidden rounded-2xl bg-ink">
                  <img
                    src={p.imageUrl}
                    alt={`${p.title} preview`}
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-lime backdrop-blur">
                    {p.category}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-xs font-semibold text-ink opacity-0 transition-opacity group-hover:opacity-100">
                      View <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <div className="px-3 pt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-bold tracking-tight">{p.title}</h3>
                    <span className="font-mono text-[11px] text-ink/50">{p.duration}</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/65">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.techStack.slice(0, 4).map((t) => (
                      <span key={t} className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-[11px] font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous project"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 transition-colors hover:border-lime hover:bg-lime"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpen(PROJECTS[active])}
            className="group inline-flex items-center gap-4 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-lime hover:text-ink"
          >
            Explore architecture
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next project"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 transition-colors hover:border-lime hover:bg-lime"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
