import { useState, type FormEvent } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  MessageCircle, Send, Loader2, CheckCircle2, Store, User, Phone,
  MapPin, PackageSearch, Boxes, PencilLine, BadgeCheck, Tags, Package,
  Truck, Headphones, MapPin as MapPinIcon,
} from 'lucide-react';
import { COMPANY, WHATSAPP_CTA } from '@/data/site';
import { supabase } from '@/lib/supabase';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const WHATSAPP_QUOTE_MSG =
  'Hello MAA LAXMI ENTERPRISES,\nI need a wholesale quotation for bulk purchase.\nPlease contact me.';

const TRUST_BADGES: { icon: LucideIcon; label: string }[] = [
  { icon: BadgeCheck, label: 'Original Products' },
  { icon: Tags, label: 'Wholesale Pricing' },
  { icon: Package, label: 'Bulk Orders' },
  { icon: Headphones, label: 'Fast Response' },
  { icon: MapPinIcon, label: 'Pan India Supply' },
];

type FormState = {
  businessName: string;
  ownerName: string;
  mobile: string;
  city: string;
  productRequirement: string;
  quantity: string;
  message: string;
};

const EMPTY: FormState = {
  businessName: '',
  ownerName: '',
  mobile: '',
  city: '',
  productRequirement: '',
  quantity: '',
  message: '',
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function BulkQuotation() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update = (key: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    try {
      const { error } = await supabase.from('quote_requests').insert({
        business_name: form.businessName.trim(),
        owner_name: form.ownerName.trim(),
        mobile: form.mobile.trim(),
        city: form.city.trim(),
        product_requirement: form.productRequirement.trim(),
        quantity: form.quantity.trim(),
        message: form.message.trim() || null,
      });
      if (error) throw error;
      setStatus('success');
      setForm(EMPTY);
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    }
  };

  return (
    <section id="bulk-quote" className="section-pad bg-ink-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Bulk Quotation"
          title={<>Need <span className="gradient-text">Bulk Pricing?</span></>}
          subtitle="Get the Best Wholesale Deals Directly from MAA LAXMI ENTERPRISES."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Form */}
          <div className="reveal is-visible rounded-3xl border border-ink-100 bg-white p-6 shadow-glass-lg sm:p-8">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  icon={Store}
                  label="Business Name"
                  required
                  value={form.businessName}
                  onChange={(v) => update('businessName', v)}
                  placeholder="e.g. Sharma Mobile Corner"
                />
                <Field
                  icon={User}
                  label="Owner Name"
                  required
                  value={form.ownerName}
                  onChange={(v) => update('ownerName', v)}
                  placeholder="e.g. Rajesh Sharma"
                />
                <Field
                  icon={Phone}
                  label="Mobile Number"
                  required
                  type="tel"
                  value={form.mobile}
                  onChange={(v) => update('mobile', v)}
                  placeholder="e.g. +91 98xxxxxxxx"
                />
                <Field
                  icon={MapPin}
                  label="City"
                  required
                  value={form.city}
                  onChange={(v) => update('city', v)}
                  placeholder="e.g. New Delhi"
                />
                <Field
                  icon={PackageSearch}
                  label="Product Requirement"
                  required
                  value={form.productRequirement}
                  onChange={(v) => update('productRequirement', v)}
                  placeholder="e.g. Earbuds, Chargers, Tempered Glass"
                />
                <Field
                  icon={Boxes}
                  label="Approximate Quantity"
                  required
                  value={form.quantity}
                  onChange={(v) => update('quantity', v)}
                  placeholder="e.g. 500 pcs"
                />
              </div>

              <TextArea
                icon={PencilLine}
                label="Message"
                value={form.message}
                onChange={(v) => update('message', v)}
                placeholder="Tell us about your requirement, target price, delivery location, etc."
              />

              {/* Buttons */}
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:bg-brand-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Requesting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Request Quote
                    </>
                  )}
                </button>
                <a
                  href={WHATSAPP_CTA(WHATSAPP_QUOTE_MSG)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Quote
                </a>
              </div>

              {/* Status messages */}
              {status === 'success' && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>
                    Thank you! Your quotation request has been received. Our team will
                    contact you shortly on the number you provided.
                  </p>
                </div>
              )}
              {status === 'error' && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                  <p>{errorMsg}</p>
                </div>
              )}
            </form>
          </div>

          {/* Side panel */}
          <SidePanel />
        </div>

        {/* Trust badges */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_BADGES.map((b, i) => (
            <TrustBadge key={b.label} item={b} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- side panel ---------- */

function SidePanel() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
      <div className="glass-dark relative overflow-hidden rounded-3xl p-7 shadow-glass-lg">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/30 blur-[60px]" />
        <div className="relative">
          <h3 className="font-display text-xl font-bold text-white">
            Why Request a Bulk Quote?
          </h3>
          <ul className="mt-5 space-y-3.5">
            {[
              'Direct wholesale rates from MAA LAXMI ENTERPRISES',
              'Pricing tailored to your order quantity',
              'Original, quality-checked mobile accessories',
              'Bulk order support with fast dispatch',
              'Pan India delivery for retailers & resellers',
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm text-brand-100/90">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl bg-white/5 p-4 backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-200">
              Prefer to talk directly?
            </p>
            <a
              href={COMPANY.telUrl}
              className="mt-1 block font-display text-lg font-bold text-white transition-colors hover:text-brand-200"
            >
              {COMPANY.phone}
            </a>
            <p className="mt-1 text-xs text-brand-100/70">
              {COMPANY.hours.openDays} · {COMPANY.hours.openTime}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- trust badge ---------- */

function TrustBadge({
  item,
  delay,
}: {
  item: { icon: LucideIcon; label: string };
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = item.icon;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal group flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-glass transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glass-lg ${
        visible ? 'is-visible' : ''
      }`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-brand-800 group-hover:text-white">
        <Icon className="h-5 w-5" />
      </span>
      <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-800">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        {item.label}
      </span>
    </div>
  );
}

/* ---------- form fields ---------- */

function Field({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
  required,
  type = 'text',
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-500">
        <Icon className="h-3.5 w-3.5 text-brand-600" />
        {label}
        {required && <span className="text-rose-500">*</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm font-medium text-ink-800 placeholder:text-ink-300 transition-colors focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
      />
    </label>
  );
}

function TextArea({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-500">
        <Icon className="h-3.5 w-3.5 text-brand-600" />
        {label}
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full resize-none rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm font-medium text-ink-800 placeholder:text-ink-300 transition-colors focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
      />
    </label>
  );
}
