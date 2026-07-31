import { Star, ExternalLink, BadgeCheck } from 'lucide-react';
import { CUSTOMER_REVIEWS, COMPANY } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

export function CustomerReviews() {
  return (
    <section id="reviews" className="section-pad bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Customer Reviews"
          title={<>⭐ <span className="gradient-text">Customer Reviews</span></>}
          subtitle="Real feedback from verified Google customers who trust MAA LAXMI ENTERPRISES for their wholesale mobile accessory needs."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review, i) => (
            <ReviewCard key={review.name} review={review} delay={i * 70} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <a
            href={COMPANY.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:bg-brand-700 hover:shadow-glow-lg active:scale-95"
          >
            <Star className="h-4 w-4 fill-current" />
            Leave a Google Review
            <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <p className="flex items-center gap-1.5 text-xs font-medium text-ink-400">
            <BadgeCheck className="h-3.5 w-3.5 text-brand-500" />
            All reviews shown are from verified Google customers.
          </p>
        </div>
      </div>
    </section>
  );
}

type Review = (typeof CUSTOMER_REVIEWS)[number];

function ReviewCard({ review, delay }: { review: Review; delay: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glass-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-md">
            {review.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-ink-900">{review.name}</p>
            <p className="text-xs text-ink-400">{review.date}</p>
          </div>
        </div>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-50 text-brand-600" title="Verified Google customer">
          <BadgeCheck className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-1 text-amber-400">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">{review.text}</p>
    </div>
  );
}
