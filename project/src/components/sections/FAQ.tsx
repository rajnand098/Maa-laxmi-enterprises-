import { useState } from 'react';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import { FAQS, WHATSAPP_CTA } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-ink-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Answers for <span className="gradient-text">Wholesale Buyers</span></>}
          subtitle="Common questions from dealers. Have a different question? Message us on WhatsApp — we reply fast."
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="grid gap-3">
            {FAQS.map((item, i) => (
              <FaqRow
                key={item.q}
                item={item}
                index={i}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            ))}
          </div>

          {/* Still have questions */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-100 bg-white p-6 sm:flex-row">
            <div>
              <p className="font-display text-base font-semibold text-ink-900">
                Still have questions?
              </p>
              <p className="text-sm text-ink-500">
                Our team is on WhatsApp to help dealers like you.
              </p>
            </div>
            <a
              href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I have a question about wholesale supply.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqRow({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: (typeof FAQS)[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 50}ms` }}
      className={`reveal overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        isOpen ? 'border-brand-200 shadow-glass' : 'border-ink-100'
      } ${visible ? 'is-visible' : ''}`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-display text-base font-semibold text-ink-900">{item.q}</span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
            isOpen ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700'
          }`}
        >
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-ink-500">{item.a}</p>
        </div>
      </div>
    </div>
  );
}
