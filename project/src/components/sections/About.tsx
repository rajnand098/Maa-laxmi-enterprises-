import type { LucideIcon } from 'lucide-react';
import {
  Ear, Cable, Headphones, Zap, Smartphone, Shield, Watch, BatteryCharging,
  Speaker, Car, Laptop, Gamepad2, Camera, Plane, Package, BadgeCheck, Tags, PackageCheck,
  RefreshCw, Truck, MapPin, HeartHandshake, Target, Eye, Sparkles, Smile,
  Handshake, Award, Store, ShieldCheck, Building2,
} from 'lucide-react';
import { COMPANY } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal, useCountUp } from '@/hooks/useReveal';

/* ---------- data ---------- */

const PRODUCT_RANGE: { name: string; icon: LucideIcon }[] = [
  { name: 'Chargers', icon: Zap },
  { name: 'Data Cables', icon: Cable },
  { name: 'Earbuds', icon: Ear },
  { name: 'Neckbands', icon: Cable },
  { name: 'Earphones', icon: Headphones },
  { name: 'Headphones', icon: Headphones },
  { name: 'Phone Covers', icon: Smartphone },
  { name: 'Tempered Glass', icon: Shield },
  { name: 'Power Banks', icon: BatteryCharging },
  { name: 'Bluetooth Speakers', icon: Speaker },
  { name: 'Smart Watches', icon: Watch },
  { name: 'Mobile Holders', icon: Smartphone },
  { name: 'Car Accessories', icon: Car },
  { name: 'Laptop Accessories', icon: Laptop },
  { name: 'Gaming Accessories', icon: Gamepad2 },
  { name: 'Camera Accessories', icon: Camera },
  { name: 'Travel Accessories', icon: Plane },
];

const WHY_CHOOSE: { icon: LucideIcon; title: string }[] = [
  { icon: PackageCheck, title: '1000+ Original Products' },
  { icon: Tags, title: 'Wholesale Pricing' },
  { icon: BadgeCheck, title: 'Original & Quality Products' },
  { icon: Package, title: 'Bulk Order Support' },
  { icon: RefreshCw, title: 'Reliable Supply' },
  { icon: Truck, title: 'Fast Dispatch' },
  { icon: MapPin, title: 'Pan India Delivery Support' },
  { icon: Headphones, title: 'Dedicated Customer Assistance' },
];

const PILLARS: { icon: LucideIcon; title: string; label: string; desc: string }[] = [
  {
    icon: HeartHandshake,
    title: 'Our Commitment',
    label: 'Commitment',
    desc: 'Our commitment is to provide quality products, transparent business practices, competitive wholesale pricing, and dependable customer support that helps retailers grow their business confidently.',
  },
  {
    icon: Target,
    title: 'Our Mission',
    label: 'Mission',
    desc: 'To become a trusted wholesale partner for retailers by delivering original mobile accessories, reliable service, and long-term business value.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    label: 'Vision',
    desc: 'To build a strong wholesale distribution network that connects retailers with quality mobile accessories through trust, consistency, and customer-focused service.',
  },
];

const HIGHLIGHTS: { value: string; label: string; icon: LucideIcon; count?: number; suffix?: string }[] = [
  { value: '1000+', label: 'Products Available', icon: Package, count: 1000, suffix: '+' },
  { value: 'Original', label: 'Quality Products', icon: BadgeCheck },
  { value: 'Wholesale', label: 'Business Support', icon: Store },
  { value: 'Pan India', label: 'Supply Support', icon: MapPin },
];

const VALUES: { icon: LucideIcon; title: string }[] = [
  { icon: ShieldCheck, title: 'Integrity' },
  { icon: Sparkles, title: 'Quality' },
  { icon: RefreshCw, title: 'Reliability' },
  { icon: Smile, title: 'Customer Satisfaction' },
  { icon: Handshake, title: 'Long-Term Partnership' },
  { icon: Award, title: 'Professional Service' },
];

/* ---------- section ---------- */

export function About() {
  return (
    <section id="about" className="bg-white">
      <CompanyProfile />
      <ProductRange />
      <WhyChoose />
      <Pillars />
      <Highlights />
      <Values />
    </section>
  );
}

/* ---------- 1. company profile ---------- */

function CompanyProfile() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div className="section-pad pb-0">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          {/* Copy */}
          <div>
            <SectionHeading
              eyebrow="About Us"
              align="left"
              title={<>About <span className="gradient-text">MAA LAXMI ENTERPRISES</span></>}
              subtitle="Trusted Wholesale Supplier of Original Mobile Accessories"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
              <p>
                {COMPANY.name} is a wholesale supplier of original mobile accessories, located
                in the heart of Karol Bagh, New Delhi.
              </p>
              <p>
                We supply a wide range of quality mobile accessories to retailers, shop owners,
                resellers, and distributors across India.
              </p>
              <p>
                Our product portfolio includes more than 1000+ original mobile accessories from
                leading brands, covering everyday market demand with reliable quality and
                competitive wholesale pricing.
              </p>
              <p>
                Our focus is to build long-term business relationships by providing genuine
                products, dependable service, and a smooth buying experience for every customer.
              </p>
            </div>
          </div>

          {/* Image */}
          <div ref={ref} className={`reveal relative ${visible ? 'is-visible' : ''}`}>
            <div className="relative overflow-hidden rounded-3xl shadow-glass-lg">
              <img
                src="/categories/about-display.jpg"
                alt="MAA LAXMI ENTERPRISES wholesale mobile accessories store in Karol Bagh"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white/85 p-3 backdrop-blur">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                  <Building2 className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Our Store</p>
                  <p className="truncate text-sm font-medium text-ink-800">{COMPANY.address.full}</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-3 -top-3 hidden rotate-3 rounded-2xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-glow sm:block animate-float">
              Original Only
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. product range ---------- */

function ProductRange() {
  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Product Range"
          title={<>A Complete Range of <span className="gradient-text">Mobile Accessories</span></>}
          subtitle="Seventeen high-demand categories covering everyday market needs — all original, all wholesale-ready."
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {PRODUCT_RANGE.map((item, i) => (
            <RangeCard key={item.name} item={item} delay={i * 40} />
          ))}
        </div>
      </div>
    </div>
  );
}

function RangeCard({
  item,
  delay,
}: {
  item: { name: string; icon: LucideIcon };
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = item.icon;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-5 text-center shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-glass-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 transition-all duration-500 group-hover:from-brand-500 group-hover:to-brand-800 group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <span className="text-sm font-semibold leading-snug text-ink-800">{item.name}</span>
    </div>
  );
}

/* ---------- 3. why choose us ---------- */

function WhyChoose() {
  return (
    <div className="section-pad bg-ink-50 pt-0">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={<>Reasons Dealers <span className="gradient-text">Choose Us</span></>}
          subtitle="Built for wholesale buyers who need genuine stock, fair pricing, and dependable service."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((item, i) => (
            <WhyCard key={item.title} item={item} delay={i * 50} />
          ))}
        </div>
      </div>
    </div>
  );
}

function WhyCard({
  item,
  delay,
}: {
  item: { icon: LucideIcon; title: string };
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = item.icon;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal glass group flex items-center gap-3.5 rounded-2xl border border-white/60 p-5 shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glass-lg hover:shadow-brand-200/40 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-glow transition-transform duration-500 group-hover:scale-110">
        <Icon className="h-5 w-5" />
      </span>
      <span className="flex items-center gap-1.5 text-sm font-semibold leading-snug text-ink-800">
        <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-500" />
        {item.title}
      </span>
    </div>
  );
}

/* ---------- 4. commitment / mission / vision ---------- */

function Pillars() {
  return (
    <div className="section-pad bg-ink-50 pt-0">
      <div className="container-x">
        <div className="grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <PillarCard key={p.title} pillar={p} delay={i * 80} />
          ))}
        </div>
      </div>
    </div>
  );
}

function PillarCard({
  pillar,
  delay,
}: {
  pillar: (typeof PILLARS)[number];
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = pillar.icon;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-glass-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-150" />
      <div className="relative">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-900 text-white shadow-glow">
          <Icon className="h-7 w-7" />
        </span>
        <span className="mt-4 inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-700">
          {pillar.label}
        </span>
        <h3 className="mt-2 font-display text-xl font-bold text-ink-900">{pillar.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-500">{pillar.desc}</p>
      </div>
    </div>
  );
}

/* ---------- 5. business highlights (animated) ---------- */

function Highlights() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div className="relative overflow-hidden bg-ink-950 py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-600/25 blur-[100px]" />
        <div className="absolute right-1/4 bottom-0 h-72 w-72 translate-x-1/2 rounded-full bg-brand-400/20 blur-[100px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div ref={ref} className="container-x relative px-5 sm:px-8 lg:px-12">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-100">
            Business Highlights
          </span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            What Makes Us a <span className="gradient-text">Trusted Wholesale Partner</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <HighlightCard key={h.label} item={h} start={visible} delay={i * 100} />
          ))}
        </div>
      </div>
    </div>
  );
}

function HighlightCard({
  item,
  start,
  delay,
}: {
  item: (typeof HIGHLIGHTS)[number];
  start: boolean;
  delay: number;
}) {
  const count = useCountUp(item.count ?? 0, 1800, start && item.count !== undefined);
  const Icon = item.icon;
  return (
    <div
      style={{ transitionDelay: `${delay}ms` }}
      className="glass-dark flex flex-col items-center gap-2 rounded-2xl p-6 text-center transition-all duration-500 hover:-translate-y-1.5"
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-brand-200">
        <Icon className="h-6 w-6" />
      </span>
      <div className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {item.count !== undefined ? (
          <>
            <span className="gradient-text">{count}</span>
            <span className="text-brand-300">{item.suffix}</span>
          </>
        ) : (
          <span className="gradient-text">{item.value}</span>
        )}
      </div>
      <div className="text-sm font-medium uppercase tracking-wide text-brand-100/70">
        {item.label}
      </div>
    </div>
  );
}

/* ---------- 6. business values ---------- */

function Values() {
  return (
    <div className="section-pad bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Business Values"
          title={<>The Values That <span className="gradient-text">Guide Us</span></>}
          subtitle="Principles we bring to every wholesale relationship and every order we fulfil."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {VALUES.map((v, i) => (
            <ValueCard key={v.title} item={v} delay={i * 50} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ValueCard({
  item,
  delay,
}: {
  item: { icon: LucideIcon; title: string };
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = item.icon;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-ink-50 p-5 text-center shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:bg-white hover:shadow-glass-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-700 shadow-glass transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-brand-800 group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <span className="text-sm font-semibold leading-snug text-ink-800">{item.title}</span>
    </div>
  );
}
