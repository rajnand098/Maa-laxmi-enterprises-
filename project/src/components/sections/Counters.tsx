import { COUNTERS } from '@/data/site';
import { useReveal, useCountUp } from '@/hooks/useReveal';

export function Counters() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section className="relative overflow-hidden bg-ink-950 py-16 md:py-20">
      {/* glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-600/25 blur-[100px]" />
        <div className="absolute right-1/4 bottom-0 h-72 w-72 translate-x-1/2 rounded-full bg-brand-400/20 blur-[100px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div ref={ref} className="container-x relative px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {COUNTERS.map((c) => (
            <Counter key={c.label} item={c} start={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({
  item,
  start,
}: {
  item: (typeof COUNTERS)[number];
  start: boolean;
}) {
  const value = useCountUp(item.value, 1800, start);
  return (
    <div className="text-center">
      <div className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
        <span className="gradient-text">{value}</span>
        <span className="text-brand-300">{item.suffix}</span>
      </div>
      <div className="mt-2 text-sm font-medium uppercase tracking-wide text-brand-100/70">
        {item.label}
      </div>
    </div>
  );
}
