import { useLayoutEffect, type RefObject } from 'react';
import { gsap, prefersReducedMotion } from './gsap';

/** Fades up every `[data-reveal]` element inside `scope` as it scrolls into view. */
export const useReveal = (scope: RefObject<HTMLElement | null>) => {
  useLayoutEffect(() => {
    if (!scope.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: Number(el.dataset.revealDelay ?? 0),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }, scope);
    return () => ctx.revert();
  }, [scope]);
};
