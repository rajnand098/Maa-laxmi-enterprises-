import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

export function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-ink-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Dealer Testimonials"
          title={<>What Our <span className="gradient-text">Retail Partners Say</span></>}
          subtitle="500+ dealers across India trust us for their daily accessory supply. Here is what a few of them have to say."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  t,
  delay,
}: {
  t: (typeof TESTIMONIALS)[number];
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal relative flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glass-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Quote className="h-8 w-8 text-brand-200" />
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">"{t.quote}"</p>
      <div className="mt-4 flex items-center gap-1 text-amber-400">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <div className="mt-4 border-t border-ink-100 pt-4">
        <p className="font-display text-sm font-semibold text-ink-900">{t.name}</p>
        <p className="text-xs text-ink-500">{t.role}</p>
      </div>
    </div>
  );
}
