import { useEffect, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY, WHATSAPP_CTA } from '@/data/site';

export function FloatingActions() {
  const [show, setShow] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 transition-all duration-500 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      {/* Expanded mini-card */}
      {expanded && (
        <div className="glass max-w-[15rem] rounded-2xl p-4 shadow-glass-lg">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-sm font-bold text-ink-900">Chat with us</p>
              <p className="text-xs text-ink-500">We reply to dealers fast.</p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close"
              className="grid h-7 w-7 place-items-center rounded-full bg-ink-100 text-ink-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 grid gap-2">
            <a
              href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I want to know about wholesale mobile accessories.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={COMPANY.telUrl}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-700 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              Call {COMPANY.phone}
            </a>
            <a
              href={COMPANY.telUrlAlt}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 transition-all hover:bg-brand-50 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              Alt {COMPANY.phoneAlt}
            </a>
          </div>
        </div>
      )}

      {/* Floating buttons */}
      <div className="flex items-center gap-3">
        <a
          href={COMPANY.telUrl}
          aria-label="Call us"
          className="relative grid h-12 w-12 place-items-center rounded-full bg-brand-600 text-white shadow-glow transition-all hover:bg-brand-700 active:scale-95"
        >
          <Phone className="h-5 w-5" />
        </a>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label="WhatsApp"
          className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition-all hover:brightness-110 active:scale-95"
        >
          {!expanded && (
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
          )}
          {expanded ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>
      </div>
    </div>
  );
}
