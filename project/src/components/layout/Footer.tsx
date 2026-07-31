import {
  ShieldCheck, Phone, MessageCircle, MapPin, Mail, Clock, ArrowUp, Map,
} from 'lucide-react';
import { COMPANY, PHONES, NAV_LINKS, CATEGORIES, WHATSAPP_CTA } from '@/data/site';

export function Footer() {
  const year = new Date().getFullYear();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    COMPANY.mapsQuery
  )}`;

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-200">
      {/* glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[40rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[100px]" />

      <div className="container-x relative px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-900 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
                  MAA LAXMI
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-400">
                  Enterprises
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              {COMPANY.tagline}. Based in Karol Bagh, New Delhi — supplying genuine
              mobile accessories to dealers across India.
            </p>
            <address className="mt-4 not-italic text-sm leading-relaxed text-ink-300 whitespace-pre-line">
              {COMPANY.address.footerBlock}
            </address>
            <div className="mt-5 flex gap-2.5">
              <a
                href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I want to know about wholesale mobile accessories.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white transition-colors hover:bg-[#25D366]"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={COMPANY.telUrl}
                aria-label="Call"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white transition-colors hover:bg-brand-600"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                aria-label="Email"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white transition-colors hover:bg-brand-600"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white transition-colors hover:bg-brand-600"
              >
                <Map className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h4>
            <ul className="mt-4 grid gap-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ink-300 transition-colors hover:text-brand-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Categories
            </h4>
            <ul className="mt-4 grid gap-2.5">
              {CATEGORIES.slice(0, 7).map((c) => (
                <li key={c.slug}>
                  <a
                    href={WHATSAPP_CTA(`Hello MAA LAXMI ENTERPRISES, I want wholesale pricing for ${c.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-300 transition-colors hover:text-brand-300"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
              Get in Touch
            </h4>
            <ul className="mt-4 grid gap-3.5 text-sm text-ink-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{COMPANY.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span className="flex flex-col gap-0.5">
                  {PHONES.map((p) => (
                    <a key={p.tel} href={p.tel} className="transition-colors hover:text-brand-300">
                      {p.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand-300">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={`mailto:${COMPANY.email}`} className="transition-colors hover:text-brand-300">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  {COMPANY.hours.openTime}<br />
                  {COMPANY.hours.closedDay} : Closed
                </span>
              </li>
            </ul>

            {/* Action buttons */}
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I want to know about wholesale mobile accessories.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-400/40 bg-white/5 px-4 py-2.5 text-xs font-semibold text-brand-100 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white active:scale-95"
              >
                <Map className="h-4 w-4" />
                Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-xs text-ink-400 sm:text-left">
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-ink-400">
            <span>Wholesale Mobile Accessories Supplier</span>
            <span className="hidden sm:inline">·</span>
            <span>Karol Bagh, New Delhi - 110005</span>
            <span className="hidden sm:inline">·</span>
            <span>GST Compliant</span>
          </div>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-200 transition-colors hover:bg-brand-600 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
