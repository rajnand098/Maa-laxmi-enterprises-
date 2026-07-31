import {
  Ear, Cable, Headphones, Zap, Smartphone, Shield, Watch,
  BatteryCharging, Speaker, Car, Laptop, Gamepad2, Camera, Plane,
  ArrowRight, MessageCircle, Check,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CATEGORIES, WHATSAPP_CTA } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const ICONS: Record<string, LucideIcon> = {
  Ear,
  Cable,
  Headphones,
  Zap,
  Smartphone,
  Shield,
  Watch,
  BatteryCharging,
  Speaker,
  Car,
  Laptop,
  Gamepad2,
  Camera,
  Plane,
};

export function Categories() {
  return (
    <section id="categories" className="section-pad bg-ink-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Product Categories"
          title={<>Wholesale Mobile Accessories <span className="gradient-text">Catalogue</span></>}
          subtitle="Seventeen high-demand categories — all original, all in stock. Mix and match to build your wholesale order."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.slug} cat={cat} delay={i * 40} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  cat,
  delay,
}: {
  cat: (typeof CATEGORIES)[number];
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = ICONS[cat.icon] ?? Smartphone;
  const wa = WHATSAPP_CTA(
    `Hello MAA LAXMI ENTERPRISES, I want wholesale pricing for ${cat.name}. Please share the catalogue and rates.`
  );

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group relative flex flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-glass backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-glow-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={cat.image}
          alt={cat.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/15 to-transparent" />
        <span className="absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-2xl bg-white/90 text-brand-700 shadow-glass backdrop-blur transition-transform duration-500 group-hover:scale-110">
          <Icon className="h-5 w-5" />
        </span>
        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between">
          <h3 className="font-display text-xl font-bold text-white drop-shadow">{cat.name}</h3>
          <span className="grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-ink-500">{cat.blurb}</p>

        {/* Available products */}
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
            Available Products
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
            {cat.products.map((p) => (
              <li key={p} className="flex items-center gap-1.5 text-xs text-ink-600">
                <Check className="h-3.5 w-3.5 shrink-0 text-brand-500" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons */}
        <div className="mt-5 flex gap-2.5 pt-1">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-brand-800 px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-lg active:scale-95"
          >
            View Products
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp inquiry for ${cat.name}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-brand-200 bg-white px-4 py-2.5 text-xs font-semibold text-brand-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-white hover:shadow-glow active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Inquiry
          </a>
        </div>
      </div>
    </div>
  );
}
