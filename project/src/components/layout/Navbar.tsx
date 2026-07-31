import { useEffect, useState } from 'react';
import { Menu, X, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { COMPANY, NAV_LINKS, WHATSAPP_CTA } from '@/data/site';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-glass'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5" aria-label={COMPANY.name}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-900 text-white shadow-glow">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink-900 sm:text-base">
              MAA LAXMI
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-600 sm:text-[11px]">
              Enterprises
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={COMPANY.telUrl}
            className="btn-ghost !px-4 !py-2.5"
            aria-label="Call us"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <a
            href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I want to know about wholesale mobile accessories.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-95"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl bg-white/70 text-ink-800 shadow-glass backdrop-blur lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden ${
          open ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div
          className={`absolute inset-x-0 top-16 origin-top px-5 transition-all duration-300 ${
            open ? 'opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          <div className="glass rounded-2xl p-4 shadow-glass-lg">
            <ul className="grid gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <a
                href={COMPANY.telUrl}
                onClick={() => setOpen(false)}
                className="btn-ghost !w-full"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
              <a
                href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I want to know about wholesale mobile accessories.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
