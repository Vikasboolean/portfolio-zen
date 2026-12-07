import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_IMAGES } from '../../data';
import { gsap, prefersReducedMotion } from './gsap';

const HeroBackground = lazy(() => import('./HeroBackground').then((m) => ({ default: m.HeroBackground })));

const TILE_CUTS = [
  'M0 100 L100 30 L100 52 L28 100 Z',
  'M0 0 L50 72 L100 0 L100 18 L50 100 L0 18 Z',
  'M0 100 L30 0 L42 0 L50 40 L58 0 L70 0 L100 100 L86 100 L64 30 L50 85 L36 30 L14 100 Z',
];

const TITLE = [
  { word: 'Engineering', accent: true },
  { word: 'scalable', accent: false },
  { word: 'digital', accent: false },
  { word: 'solutions', accent: false },
];

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-tile', { y: 60, opacity: 0, scale: 0.92, duration: 1.1, stagger: 0.12 })
        .from('.hero-title-word', { yPercent: 110, duration: 1, stagger: 0.07 }, '-=0.7')
        .from('.hero-caption', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
        .from('.hero-actions > *', { y: 20, opacity: 0, duration: 0.7, stagger: 0.08 }, '-=0.55')
        .from('.hero-side', { x: -20, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.8');
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      data-theme="dark"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-white"
    >
      <Suspense fallback={null}>
        <HeroBackground />
      </Suspense>

      <ul className="absolute left-6 top-36 z-10 hidden space-y-2 font-mono text-[10px] uppercase tracking-[0.35em] text-white/60 md:left-16 md:block">
        {['Real-time', 'WebRTC', 'Full-stack'].map((label) => (
          <li key={label} className="hero-side">
            {label}
          </li>
        ))}
      </ul>

      <div className="section-container relative z-10 flex flex-col items-center pb-16 pt-32 text-center">
        <div className="mb-10 grid grid-cols-3 gap-3 sm:gap-4">
          {HERO_IMAGES.map((src, i) => (
            <div
              key={src}
              className="hero-tile duotone aspect-square w-[26vw] max-w-[240px] rounded-2xl border border-lime/25 shadow-[0_20px_60px_-20px_rgba(166,255,61,0.35)] sm:w-[22vw]"
            >
              <img
                src={src}
                alt=""
                className="tile-drift h-full w-full object-cover"
                style={{ animationDelay: `${i * -4}s` }}
                referrerPolicy="no-referrer"
              />
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 z-10 h-full w-full">
                <path d={TILE_CUTS[i]} fill="#0b0b0b" fillOpacity="0.92" />
              </svg>
            </div>
          ))}
        </div>

        <h1 className="hero-title max-w-5xl text-[clamp(2.4rem,6.4vw,5.4rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.045em]">
          {TITLE.map(({ word, accent }) => (
            <span key={word} className="inline-block overflow-hidden pb-1 align-bottom">
              <span className={`hero-title-word inline-block ${accent ? 'text-lime' : ''}`}>{word}</span>
              <span>&nbsp;</span>
            </span>
          ))}
          <span className="text-lime">.</span>
        </h1>

        <p className="hero-caption mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
          Hi, I&rsquo;m Vikas. I build high-performance, real-time multimedia watch-parties, synchronized
          multi-streams, and offline-first messaging grids.
        </p>

        <div className="hero-actions mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-6 rounded-full bg-lime px-7 py-4 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            View my work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-lime hover:text-lime"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-black" />
    </section>
  );
};
