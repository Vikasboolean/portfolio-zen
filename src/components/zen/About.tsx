import { useLayoutEffect, useRef } from 'react';
import { Plus } from 'lucide-react';
import { SKILLS } from '../../data';
import { gsap, prefersReducedMotion } from './gsap';

const BIO =
  'I am Vikas Mishra, a software engineer crafting robust, high-performance interactive systems — ultra-low latency watch-parties, synchronized multi-streams and offline-first messaging, built on clean architecture and rigorous profiling.';

const DIM_WIDTHS = [96, 168, 128, 210, 140, 184, 112];
const ROWS = 5;

const buildRow = (row: number) => {
  const items: { label?: string; width?: number }[] = [];
  for (let i = 0; i < 9; i++) {
    const skill = SKILLS[(row * 5 + i * 3) % SKILLS.length];
    if ((i + row) % 3 === 0) items.push({ label: skill });
    else items.push({ width: DIM_WIDTHS[(i * 2 + row) % DIM_WIDTHS.length] });
  }
  return items;
};

export const About = () => {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-word',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '.about-copy', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );
      gsap.from('.about-title', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-title', start: 'top 85%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="about" data-theme="dark" className="section-spacing relative isolate overflow-hidden bg-black text-white">
      <div className="section-container">
        <h2 className="about-title section-title">About me</h2>
        <p className="about-copy mt-8 max-w-5xl text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.22] tracking-[-0.02em]">
          {BIO.split(' ').map((word, i) => (
            <span key={i} className="about-word">
              {word}{' '}
            </span>
          ))}
        </p>
      </div>

      <div className="marquee-mask mt-16 space-y-4" aria-label="Technical stack">
        {Array.from({ length: ROWS }, (_, row) => {
          const items = buildRow(row);
          return (
            <div key={row} className="overflow-hidden">
              <div
                className="marquee-track gap-4"
                data-direction={row % 2 ? 'right' : 'left'}
                style={{ ['--duration' as string]: `${46 + row * 7}s` }}
              >
                {[...items, ...items].map((item, i) =>
                  item.label ? (
                    <span
                      key={i}
                      aria-hidden={i >= items.length}
                      className="inline-flex h-14 shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-lime px-7 text-lg font-semibold text-ink"
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                      {item.label}
                    </span>
                  ) : (
                    <span key={i} aria-hidden className="h-14 shrink-0 rounded-full bg-lime-dim" style={{ width: item.width }} />
                  ),
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
