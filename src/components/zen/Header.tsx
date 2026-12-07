import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { RollText } from './RollText';

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export const Header = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const probe = 36;
      const sections = document.querySelectorAll<HTMLElement>('[data-theme]:not(header)');
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) {
          setTheme(s.dataset.theme === 'light' ? 'light' : 'dark');
          return;
        }
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const light = theme === 'light' && !open;

  return (
    <header className="zen-header fixed top-0 z-40 w-full" data-theme={light ? 'light' : 'dark'}>
      <div className="section-container flex h-16 items-center justify-between md:h-[72px]">
        <a href="#top" aria-label="Vikas Mishra home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo className={`h-6 w-auto md:h-7 ${light ? 'text-lime-deep' : 'text-lime'}`} />
          <span className="hidden text-sm font-semibold tracking-tight sm:block">Vikas Mishra</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="group text-[15px] font-medium opacity-90 hover:opacity-100">
              <RollText text={item.label} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className={`group hidden items-center gap-5 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors sm:inline-flex ${
              light ? 'border-lime-deep/60 text-ink hover:bg-lime' : 'border-lime text-lime hover:bg-lime hover:text-ink'
            }`}
          >
            <RollText text="Let's talk" />
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain bg-ink px-6 py-10 lg:hidden" aria-label="Mobile">
          <ul className="space-y-6">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className="text-4xl font-bold tracking-tight text-white hover:text-lime">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
