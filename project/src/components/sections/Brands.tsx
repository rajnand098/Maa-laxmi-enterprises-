import { Info } from 'lucide-react';
import { BRANDS } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

export function Brands() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="brands" className="section-pad bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Brands We Deal In"
          title={<>Leading <span className="gradient-text">Brands Available</span></>}
          subtitle="Compatible accessories available for leading brands."
        />

        {/* Marquee for visual interest */}
        <div className="relative mt-12 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="flex w-max animate-marquee gap-4">
            {[...BRANDS, ...BRANDS].map((brand, i) => (
              <div
                key={`${brand}-${i}`}
                className="grid h-20 w-44 place-items-center rounded-2xl border border-ink-100 bg-ink-50 px-6 transition-colors hover:border-brand-200 hover:bg-brand-50"
              >
                <span className="font-display text-xl font-bold tracking-tight text-ink-700 transition-colors hover:text-brand-700">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Static grid (visible on reduced motion / SEO) */}
        <div
          ref={ref}
          className={`reveal mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 ${
            visible ? 'is-visible' : ''
          }`}
        >
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="group grid h-16 place-items-center rounded-xl border border-ink-100 bg-ink-50 text-center font-display text-base font-bold text-ink-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 hover:shadow-glass"
            >
              {brand}
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-ink-400">
          <Info className="h-3.5 w-3.5 text-brand-400" />
          Compatible accessories available for leading brands. Trademarks belong to their respective owners.
        </p>
      </div>
    </section>
  );
}
