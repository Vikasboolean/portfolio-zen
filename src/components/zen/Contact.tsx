import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowUpRight, Github, Globe, Mail, MapPin } from 'lucide-react';
import { CONTACT } from '../../data';
import { Logo } from './Logo';
import { useReveal } from './useReveal';

const fieldClass =
  'w-full rounded-xl border border-ink/15 bg-white/70 px-4 py-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-lime-deep focus:bg-white';

export const Contact = () => {
  const ref = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [opened, setOpened] = useState(false);
  useReveal(ref);

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <footer ref={ref} id="contact" data-theme="light" className="grid-bg relative overflow-hidden border-t border-ink/10 bg-mint">
      <section className="section-container section-spacing relative grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 data-reveal className="section-title">Let&rsquo;s talk.</h2>
          <p data-reveal className="mt-6 max-w-sm text-lg leading-relaxed text-ink/65">
            Open to contracting and full-time roles. Have a project or integration challenge in mind? Drop me a line.
          </p>
          <ul data-reveal className="mt-10 space-y-4 text-ink/80">
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-lime-deep" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-lime-deep">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-lime-deep" />
              {CONTACT.location} · {CONTACT.timezone}
            </li>
          </ul>
        </div>

        <form data-reveal onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2 text-sm font-semibold">
            <span>Name</span>
            <input required value={form.name} onChange={update('name')} placeholder="Your name" className={fieldClass} />
          </label>
          <label className="space-y-2 text-sm font-semibold">
            <span>Email</span>
            <input required type="email" value={form.email} onChange={update('email')} placeholder="you@company.com" className={fieldClass} />
          </label>
          <label className="space-y-2 text-sm font-semibold sm:col-span-2">
            <span>Message</span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={update('message')}
              placeholder="Tell me what you have in mind"
              className={`${fieldClass} resize-y`}
            />
          </label>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button
              type="submit"
              className="group inline-flex items-center gap-6 rounded-full bg-lime px-7 py-4 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
            >
              Send message
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </button>
            {opened && <span className="text-sm text-ink/60">Your email app should open with the message ready to send.</span>}
          </div>
        </form>
      </section>

      <div className="section-container">
        <div className="flex flex-col gap-8 border-t border-ink/10 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            <a href="#top" aria-label="Back to top" className="text-lime-deep">
              <Logo className="h-10 w-auto" />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-ink/60">
              Vikas Mishra — software engineer. Real-time systems, streaming and interfaces in one place.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm font-medium md:items-end">
            <a href={CONTACT.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-lime-deep">
              <Github className="h-4 w-4" /> github.com/Vikasboolean
            </a>
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-lime-deep">
              <Globe className="h-4 w-4" /> {CONTACT.email}
            </a>
            <span className="text-xs text-ink/40">© {new Date().getFullYear()} Vikas Mishra</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
