import { MessageCircle, Phone, ArrowRight, Star, ShieldCheck, Truck, BadgeCheck, Zap, Ear, Watch, Speaker } from 'lucide-react';
import { COMPANY, WHATSAPP_CTA } from '@/data/site';

const TRUST_BADGES = [
  { icon: BadgeCheck, label: '100% Original' },
  { icon: Truck, label: '24-Hour Dispatch' },
  { icon: ShieldCheck, label: 'GST Billing' },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink-950">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-600/30 blur-[120px] animate-float" />
        <div className="absolute -right-32 top-20 h-[28rem] w-[28rem] rounded-full bg-brand-400/20 blur-[120px] animate-float [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-brand-500/20 blur-[120px] animate-float [animation-delay:4s]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="container-x relative px-5 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-36 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy */}
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-100 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              India's Trusted Mobile Accessories Wholesale Supplier
            </span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[3.75rem]">
              Wholesale{' '}
              <span className="gradient-text">Mobile Accessories</span>
              <br />
              India's No.1 Wholesale
Mobile Accessories Distributor
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-100/80 sm:text-lg">
              {COMPANY.name} is your reliable B2B partner for{' '}
              <span className="font-semibold text-white">Original mobile accessories at wholesale prices.
1000+ products, 25+ brands, GST billing, fast delivery across India.</span> —
              earbuds, chargers, tempered glass, smart watches and more. Genuine stock,
              wholesale pricing, and 24-hour dispatch.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I am a dealer and want wholesale pricing for mobile accessories.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-95"
              >
                <MessageCircle className="h-5 w-5" />
                Order on WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={COMPANY.telUrl}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10 active:scale-95"
              >
                <Phone className="h-5 w-5" />
                {COMPANY.phone}
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm font-medium text-brand-100/90">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10">
                    <Icon className="h-4 w-4 text-brand-200" />
                  </span>
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <div className="relative animate-fade-in [animation-delay:200ms]">
            <div className="glass-dark relative overflow-hidden rounded-3xl p-6 shadow-glass-lg">
              {/* Rating strip */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[
                      { icon: Ear, label: 'E' },
                      { icon: Zap, label: 'C' },
                      { icon: Watch, label: 'W' },
                    ].map(({ icon: Icon }, i) => (
                      <span
                        key={i}
                        className="grid h-8 w-8 place-items-center rounded-full border-2 border-white/20 bg-brand-600/40 text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-brand-100/80">500+ dealers</span>
                </div>
                <div className="flex items-center gap-1 text-amber-300">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>

              {/* Product collage */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { src: '/categories/earbuds.jpg', alt: 'Wireless Earbuds' },
                  { src: '/categories/charger-product.jpg', alt: 'Fast Charger' },
                  { src: '/categories/smart-watches.jpg', alt: 'Smart Watch' },
                  { src: '/categories/bluetooth-speakers.jpg', alt: 'Bluetooth Speaker' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 to-transparent" />
                  </div>
                ))}
              </div>

              {/* Stats row */}
              <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-white/5 p-3 text-center">
                {[
                  ['1000+', 'Products'],
                  ['25+', 'Brands'],
                  ['24h', 'Dispatch'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <div className="font-display text-lg font-bold text-white">{v}</div>
                    <div className="text-[11px] font-medium uppercase tracking-wide text-brand-100/70">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -right-4 -top-4 hidden rotate-6 rounded-2xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-glow sm:block animate-float">
              Bulk Deals
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="relative">
        <svg
          className="block w-full"
          viewBox="0 0 1440 80"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 80H1440V40C1140 0 900 0 720 20C540 40 300 40 0 60V80Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
