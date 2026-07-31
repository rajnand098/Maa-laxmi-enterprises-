import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { COMPANY, WHATSAPP_CTA } from '@/data/site';
import { useReveal } from '@/hooks/useReveal';

export function DealerCTA() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div
          ref={ref}
          className={`reveal relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-ink-950 px-6 py-14 shadow-glow-lg sm:px-12 md:py-16 ${
            visible ? 'is-visible' : ''
          }`}
        >
          {/* decorative glows */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-400/30 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-brand-500/20 blur-[90px]" />
          <div className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-100 backdrop-blur">
              Dealer Enquiries
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.6rem]">
              Looking for Wholesale Mobile Accessories?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-100/85 sm:text-lg">
              Contact Maa Laxmi Enterprises today for wholesale prices, bulk orders and dealership inquiries.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={COMPANY.telUrl}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-800 shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-95 sm:w-auto"
              >
                <Phone className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                Call Now
              </a>
              <a
                href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I am interested in wholesale mobile accessories. Please share pricing and details.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:scale-95 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                WhatsApp Inquiry
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
