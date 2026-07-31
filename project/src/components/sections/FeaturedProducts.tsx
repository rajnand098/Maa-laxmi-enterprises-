import { PackageCheck, MessageCircle, Layers } from 'lucide-react';
import { FEATURED_PRODUCTS, WHATSAPP_CTA } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

export function FeaturedProducts() {
  return (
    <section id="products" className="section-pad bg-ink-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured Products"
          title={<>Bestsellers Ready for <span className="gradient-text">Bulk Supply</span></>}
          subtitle="A snapshot of our fast-moving wholesale stock. Connect on WhatsApp for the live price list and current availability."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 60} />
          ))}
        </div>

        {/* Full catalogue note */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-brand-200 bg-white p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <Layers className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-base font-semibold text-ink-900">
                1000+ products in our full catalogue
              </p>
              <p className="text-sm text-ink-500">
                Request the complete wholesale price list with stock & MOQ.
              </p>
            </div>
          </div>
          <a
            href={WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, please share your complete wholesale price list.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            Get Price List
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  delay,
}: {
  product: (typeof FEATURED_PRODUCTS)[number];
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glass-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="relative aspect-square overflow-hidden bg-ink-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"/>
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-glow">
            {product.tag}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-ink-600 backdrop-blur">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-base font-semibold leading-snug text-ink-900">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-1.5 text-sm text-ink-500">
          <PackageCheck className="h-4 w-4 text-brand-600" />
          MOQ: <span className="font-semibold text-ink-700">{product.moq}</span>
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="font-medium text-ink-400">Price on request</span>
          <a
            href={WHATSAPP_CTA(`Hello MAA LAXMI ENTERPRISES, I want wholesale pricing for ${product.name} (MOQ ${product.moq}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Enquire
          </a>
        </div>
      </div>
    </div>
  );
}
