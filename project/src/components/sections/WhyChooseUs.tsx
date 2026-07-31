import {
  Boxes, Tags, BadgeCheck, Store, PackageCheck, Truck, Layers, Headphones,
  type LucideIcon,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const ICONS: Record<string, LucideIcon> = {
  Boxes,
  Tags,
  BadgeCheck,
  Store,
  PackageCheck,
  Truck,
  Layers,
  Headphones,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad bg-ink-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={<>Why Choose <span className="gradient-text">Maa Laxmi Enterprises?</span></>}
          subtitle="We are not a retail shop. Everything about our operation is tuned for wholesale buyers — pricing, packaging, billing and support."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, i) => (
            <FeatureCard key={item.title} item={item} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  item,
  delay,
}: {
  item: (typeof WHY_CHOOSE_US)[number];
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = ICONS[item.icon] ?? BadgeCheck;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group relative overflow-hidden rounded-2xl border border-ink-100 bg-white p-6 shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-glow-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-150" />
      <div className="relative">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-glow transition-transform duration-500 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-4 font-display text-base font-semibold leading-snug text-ink-900">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.desc}</p>
      </div>
    </div>
  );
}
