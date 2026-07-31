import {
  MessageCircle, FileText, CreditCard, Truck, type LucideIcon,
} from 'lucide-react';
import { ORDER_STEPS, WHATSAPP_CTA } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const ICONS: Record<string, LucideIcon> = {
  MessageCircle, FileText, CreditCard, Truck,
};

export function BulkOrderProcess() {
  return (
    <section id="process" className="section-pad bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="How It Works"
          title={<>Bulk Ordering in <span className="gradient-text">4 Simple Steps</span></>}
          subtitle="From enquiry to delivery — a transparent process designed for wholesale buyers. No portals, no friction."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ORDER_STEPS.map((s, i) => (
            <StepCard key={s.step} step={s} delay={i * 90} isLast={i === ORDER_STEPS.length - 1} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 rounded-3xl bg-gradient-to-br from-brand-700 to-ink-950 p-8 text-center shadow-glass-lg sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Ready to place your first bulk order?
            </h3>
            <p className="mt-1 text-sm text-brand-100/80">
              Message us now — we confirm stock and send a quotation the same day.
            </p>
          </div>
          <a
            href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I want to place a bulk order. Please share stock and pricing.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-95"
          >
            <MessageCircle className="h-5 w-5" />
            Start on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  delay,
  isLast,
}: {
  step: (typeof ORDER_STEPS)[number];
  delay: number;
  isLast: boolean;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = ICONS[step.icon] ?? MessageCircle;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal relative ${visible ? 'is-visible' : ''}`}
    >
      <div className="group relative h-full rounded-2xl border border-ink-100 bg-ink-50 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:bg-white hover:shadow-glass-lg">
        {/* Step number */}
        <span className="absolute right-4 top-4 font-display text-4xl font-bold text-brand-100 transition-colors group-hover:text-brand-200">
          {step.step}
        </span>
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-glow">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.desc}</p>
      </div>
      {/* Connector arrow (desktop) */}
      {!isLast && (
        <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white shadow-glow">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      )}
    </div>
  );
}
