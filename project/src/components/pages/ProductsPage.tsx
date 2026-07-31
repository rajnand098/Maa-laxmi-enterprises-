import { useEffect, useMemo, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Search, SlidersHorizontal, MessageCircle, Eye, PackageCheck,
  Ear, Cable, Headphones, Zap, Smartphone, Shield, BatteryCharging,
  Watch, Speaker, Car, Laptop, Gamepad2, Camera, Plane, Grip, Package,
  ChevronLeft, ChevronRight, X, BadgeCheck, Tags,
} from 'lucide-react';
import {
  COMPANY, WHATSAPP_CTA, PRODUCT_CATALOG, PRODUCT_CATEGORIES,
  PRODUCT_BRANDS, PRODUCT_STOCK_OPTIONS, PRODUCT_SORTS,
  type CatalogProduct,
} from '@/data/site';
import { useReveal } from '@/hooks/useReveal';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Ear, Cable, Headphones, Zap, Smartphone, Shield, BatteryCharging, Watch, Speaker,
  Car, Laptop, Gamepad2, Camera, Plane, Grip, Package,
};

const INQUIRY_MESSAGE =
  'Hello MAA LAXMI ENTERPRISES,\nI am interested in wholesale pricing for this product.\nPlease share details.';

const PAGE_SIZE = 12;

const STOCK_STYLES: Record<CatalogProduct['stock'], string> = {
  'In Stock': 'bg-emerald-50 text-emerald-700',
  'Low Stock': 'bg-amber-50 text-amber-700',
  'Out of Stock': 'bg-rose-50 text-rose-700',
};

type Filters = {
  category: string;
  brand: string;
  availability: string;
  sort: string;
};

const DEFAULT_FILTERS: Filters = {
  category: 'All',
  brand: 'All',
  availability: 'All',
  sort: 'Newest',
};

export function ProductsPage() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = PRODUCT_CATALOG.filter((p) => {
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      if (filters.brand !== 'All' && p.brand !== filters.brand) return false;
      if (filters.availability !== 'All' && p.stock !== filters.availability) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${p.name} ${p.brand} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filters.sort === 'Newest') {
      list = [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    } else if (filters.sort === 'Popular') {
      list = [...list].sort((a, b) => Number(!!b.isPopular) - Number(!!a.isPopular));
    }
    return list;
  }, [filters, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // Reset to page 1 when filters/search change.
  useEffect(() => {
    setPage(1);
  }, [filters, query]);

  // Scroll to top of page section on mount.
  useEffect(() => {
    const el = document.getElementById('products-page');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const updateFilter = (key: keyof Filters, value: string) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setQuery('');
  };

  const activeCount =
    (filters.category !== 'All' ? 1 : 0) +
    (filters.brand !== 'All' ? 1 : 0) +
    (filters.availability !== 'All' ? 1 : 0) +
    (filters.sort !== 'Newest' ? 1 : 0) +
    (query.trim() ? 1 : 0);

  return (
    <div id="products-page" className="bg-white">
      {/* Header */}
      <div className="relative overflow-hidden bg-ink-950 pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-brand-600/30 blur-[120px] animate-float" />
          <div className="absolute -right-32 top-10 h-[24rem] w-[24rem] rounded-full bg-brand-400/20 blur-[120px] animate-float [animation-delay:2s]" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="container-x relative px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-100 backdrop-blur">
              <PackageCheck className="h-4 w-4" />
              B2B Wholesale Catalogue
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Wholesale <span className="gradient-text">Mobile Accessories</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-100/80 sm:text-lg">
              Browse Our Collection of Original Mobile Accessories for Retailers &amp; Bulk Buyers
            </p>

            {/* Search bar */}
            <div className="group mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 pl-5 backdrop-blur transition-all focus-within:border-brand-400/60 focus-within:bg-white/10">
              <Search className="h-5 w-5 shrink-0 text-brand-200" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands or categories..."
                aria-label="Search products"
                className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-brand-100/50 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="relative">
          <svg className="block w-full" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 80H1440V40C1140 0 900 0 720 20C540 40 300 40 0 60V80Z" fill="#ffffff" />
          </svg>
        </div>
      </div>

      {/* Category cards */}
      <div className="section-pad pb-0">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {PRODUCT_CATEGORIES.map((cat, i) => (
              <CategoryPill
                key={cat.name}
                name={cat.name}
                icon={CATEGORY_ICONS[cat.icon] ?? Package}
                active={filters.category === cat.name}
                delay={i * 35}
                onClick={() =>
                  updateFilter('category', filters.category === cat.name ? 'All' : cat.name)
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* Filters + grid */}
      <div className="section-pad pt-8">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            {/* Sidebar filters */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="flex items-center justify-between lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="btn-ghost"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeCount > 0 && (
                    <span className="ml-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">
                      {activeCount}
                    </span>
                  )}
                </button>
                <span className="text-sm text-ink-400">{filtered.length} products</span>
              </div>

              <div className="hidden lg:block">
                <FilterPanel
                  filters={filters}
                  onFilter={updateFilter}
                  onReset={resetFilters}
                  activeCount={activeCount}
                />
              </div>
            </aside>

            {/* Mobile filter drawer */}
            {mobileFiltersOpen && (
              <div className="fixed inset-0 z-[60] lg:hidden">
                <div
                  className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
                  onClick={() => setMobileFiltersOpen(false)}
                />
                <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-glass-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-ink-900">Filters</h3>
                    <button
                      type="button"
                      onClick={() => setMobileFiltersOpen(false)}
                      aria-label="Close filters"
                      className="grid h-9 w-9 place-items-center rounded-xl bg-ink-100 text-ink-700"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-4">
                    <FilterPanel
                      filters={filters}
                      onFilter={updateFilter}
                      onReset={resetFilters}
                      activeCount={activeCount}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="btn-primary mt-5 w-full"
                  >
                    Show {filtered.length} Products
                  </button>
                </div>
              </div>
            )}

            {/* Grid */}
            <div>
              <div className="mb-5 hidden items-center justify-between lg:flex">
                <p className="text-sm text-ink-500">
                  Showing <span className="font-semibold text-ink-800">{pageItems.length}</span> of{' '}
                  <span className="font-semibold text-ink-800">{filtered.length}</span> products
                </p>
                <label className="flex items-center gap-2 text-sm text-ink-500">
                  <SlidersHorizontal className="h-4 w-4" />
                  Sort
                  <select
                    value={filters.sort}
                    onChange={(e) => updateFilter('sort', e.target.value)}
                    className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-800 focus:border-brand-400 focus:outline-none"
                  >
                    {PRODUCT_SORTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>

              {pageItems.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {pageItems.map((p, i) => (
                    <ProductCard key={p.id} product={p} delay={i * 50} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination
                  page={safePage}
                  totalPages={totalPages}
                  onChange={(p) => {
                    setPage(p);
                    document.getElementById('products-page')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- category pill ---------- */

function CategoryPill({
  name,
  icon: Icon,
  active,
  delay,
  onClick,
}: {
  name: string;
  icon: LucideIcon;
  active: boolean;
  delay: number;
  onClick: () => void;
}) {
  const { ref, visible } = useReveal<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group flex flex-col items-center gap-2.5 rounded-2xl border p-4 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-glass ${
        active
          ? 'border-brand-300 bg-brand-50 shadow-glass'
          : 'border-ink-100 bg-white shadow-glass hover:border-brand-200'
      } ${visible ? 'is-visible' : ''}`}
    >
      <span
        className={`grid h-11 w-11 place-items-center rounded-xl transition-all duration-500 ${
          active
            ? 'bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-glow'
            : 'bg-brand-50 text-brand-700 group-hover:from-brand-500 group-hover:to-brand-800 group-hover:text-white'
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="text-xs font-semibold leading-snug text-ink-800">{name}</span>
    </button>
  );
}

/* ---------- filter panel ---------- */

function FilterPanel({
  filters,
  onFilter,
  onReset,
  activeCount,
}: {
  filters: Filters;
  onFilter: (key: keyof Filters, value: string) => void;
  onReset: () => void;
  activeCount: number;
}) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-ink-50 p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm font-bold uppercase tracking-wide text-ink-800">
          Filters
        </h3>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-brand-700 hover:underline"
          >
            Reset all
          </button>
        )}
      </div>

      <FilterGroup label="Category">
        <select
          value={filters.category}
          onChange={(e) => onFilter('category', e.target.value)}
          className="filter-select"
        >
          <option value="All">All Categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup label="Brand">
        <select
          value={filters.brand}
          onChange={(e) => onFilter('brand', e.target.value)}
          className="filter-select"
        >
          <option value="All">All Brands</option>
          {PRODUCT_BRANDS.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup label="Availability">
        <select
          value={filters.availability}
          onChange={(e) => onFilter('availability', e.target.value)}
          className="filter-select"
        >
          <option value="All">All</option>
          {PRODUCT_STOCK_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup label="Sort by">
        <select
          value={filters.sort}
          onChange={(e) => onFilter('sort', e.target.value)}
          className="filter-select"
        >
          {PRODUCT_SORTS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </FilterGroup>

      <style>{`
        .filter-select {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid #e7ebf5;
          background: #ffffff;
          padding: 0.6rem 0.75rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #222b40;
          transition: border-color .2s;
        }
        .filter-select:focus { outline: none; border-color: #588bff; }
      `}</style>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-400">{label}</p>
      {children}
    </div>
  );
}

/* ---------- product card ---------- */

function ProductCard({
  product,
  delay,
}: {
  product: CatalogProduct;
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-glass transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-glass-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-ink-100">
        <img
          src={product.image}
          alt={`${product.name} - ${product.brand} ${product.category} wholesale`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-glow">
            <BadgeCheck className="h-3 w-3" />
            Original Product
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-ink-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            <Tags className="h-3 w-3" />
            Wholesale
          </span>
        </div>
        {product.isNew && (
          <span className="absolute right-3 top-3 rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-semibold text-white">
            New
          </span>
        )}
        {product.isPopular && !product.isNew && (
          <span className="absolute right-3 top-3 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-white">
            Popular
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
            {product.category}
          </span>
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${STOCK_STYLES[product.stock]}`}>
            {product.stock}
          </span>
        </div>

        <h3 className="mt-3 font-display text-base font-semibold leading-snug text-ink-900">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-ink-500">
          Brand: <span className="font-semibold text-ink-700">{product.brand}</span>
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500">
          <PackageCheck className="h-4 w-4 text-brand-600" />
          MOQ: <span className="font-semibold text-ink-700">{product.moq}</span>
        </p>

        <div className="mt-3 rounded-xl bg-ink-50 px-3 py-2 text-center text-sm font-semibold text-brand-700">
          Contact for Wholesale Price
        </div>

        {/* Actions */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-2 text-xs font-semibold text-ink-700 transition-all hover:border-brand-300 hover:text-brand-700 active:scale-95"
          >
            <Eye className="h-3.5 w-3.5" />
            View Details
          </button>
          <a
            href={WHATSAPP_CTA(`${INQUIRY_MESSAGE}\n\nProduct: ${product.name}\nBrand: ${product.brand}\nCategory: ${product.category}\nMOQ: ${product.moq}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3 py-2 text-xs font-semibold text-white transition-all hover:brightness-110 active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Inquiry
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---------- empty state ---------- */

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-ink-200 bg-ink-50 px-6 py-16 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-ink-400 shadow-glass">
        <Search className="h-8 w-8" />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-ink-900">No products found</h3>
      <p className="mt-2 max-w-md text-sm text-ink-500">
        Please try another category or contact us on WhatsApp.
      </p>
      <a
        href={WHATSAPP_CTA(INQUIRY_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-95"
      >
        <MessageCircle className="h-4 w-4" />
        Chat on WhatsApp
      </a>
    </div>
  );
}

/* ---------- pagination ---------- */

function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  const pages = useMemo(() => {
    let arr: (number | '…')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) arr.push(i);
    } else {
      arr = [1];
      if (page > 3) arr.push('…');
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);
      for (let i = start; i <= end; i++) arr.push(i);
      if (page < totalPages - 2) arr.push('…');
      arr.push(totalPages);
    }
    return arr;
  }, [page, totalPages]);

  return (
    <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Previous page"
        className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 bg-white text-ink-700 transition-all hover:border-brand-300 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`e-${i}`} className="grid h-10 w-10 place-items-center text-sm text-ink-400">…</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`grid h-10 min-w-10 place-items-center rounded-full px-3 text-sm font-semibold transition-all ${
              p === page
                ? 'bg-brand-600 text-white shadow-glow'
                : 'border border-ink-200 bg-white text-ink-700 hover:border-brand-300 hover:text-brand-700'
            }`}
          >
            {p}
          </button>
        )
      )}
      <button
        type="button"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label="Next page"
        className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 bg-white text-ink-700 transition-all hover:border-brand-300 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </nav>
  );
}
