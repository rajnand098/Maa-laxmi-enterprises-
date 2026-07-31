import { MapPin, Phone, MessageCircle, Clock, Mail, Navigation } from 'lucide-react';
import { COMPANY, PHONES, WHATSAPP_CTA } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

export function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(COMPANY.mapsQuery)}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapsQuery)}`;

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Visit / Contact"
          title={<>Come See Us in <span className="gradient-text">Karol Bagh</span></>}
          subtitle="Our store is in Prasad Nagar, right in the heart of Karol Bagh's mobile accessory market. Walk in, call, or message — we are ready to supply."
        />

        <div ref={ref} className={`reveal mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr] ${visible ? 'is-visible' : ''}`}>
          {/* Contact details */}
          <div className="flex flex-col gap-4">
            <ContactCard
              icon={Phone}
              title="Call Us"
              lines={PHONES.map((p) => p.display)}
              actions={PHONES.map((p, i) => ({
                label: i === 0 ? 'Call Primary' : 'Call Alternate',
                href: p.tel,
              }))}
            />
            <ContactCard
              icon={MessageCircle}
              title="WhatsApp"
              lines={[COMPANY.phone]}
              action={{
                label: 'Open WhatsApp',
                href: WHATSAPP_CTA('Hello MAA LAXMI ENTERPRISES, I want to enquire about wholesale mobile accessories.'),
                external: true,
              }}
              accent
            />
            <ContactCard
              icon={Clock}
              title="Business Hours"
              lines={[COMPANY.hours.openDays, COMPANY.hours.openTime, `${COMPANY.hours.closedDay}: Closed`]}
            />
            <ContactCard
              icon={MapPin}
              title="Our Address"
              lines={[
                COMPANY.address.line1,
                COMPANY.address.line2,
                COMPANY.address.line3,
                COMPANY.address.line4,
                COMPANY.address.line5,
              ]}
              action={{ label: 'Get Directions', href: mapsLink, external: true }}
            />
            <ContactCard icon={Mail} title="Email" lines={[COMPANY.email]} />
          </div>

          {/* Map */}
          <div className="relative overflow-hidden rounded-3xl border border-ink-100 shadow-glass-lg">
            <iframe
              title="MAA LAXMI ENTERPRISES location map"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[22rem] w-full"
              style={{ border: 0 }}
              allowFullScreen
            />
            {/* Map info card */}
            <div className="absolute left-4 top-4 max-w-[16rem] rounded-2xl bg-white/90 p-4 shadow-glass backdrop-blur">
              <p className="font-display text-sm font-bold text-ink-900">{COMPANY.name}</p>
              <p className="mt-1 text-xs leading-snug text-ink-500">{COMPANY.address.full}</p>
              <div className="mt-2 space-y-0.5 text-xs font-medium text-ink-700">
                <p>{COMPANY.hours.openDays}</p>
                <p>{COMPANY.hours.openTime}</p>
                <p className="text-ink-400">{COMPANY.hours.closedDay}: Closed</p>
              </div>
              <p className="mt-2 text-xs font-semibold text-brand-700">{COMPANY.phone}</p>
            </div>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-semibold text-brand-700 shadow-glass backdrop-blur transition-colors hover:bg-white"
            >
              <Navigation className="h-4 w-4" />
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  title,
  lines,
  action,
  actions,
  accent,
}: {
  icon: typeof MapPin;
  title: string;
  lines: string[];
  action?: { label: string; href: string; external?: boolean };
  actions?: { label: string; href: string }[];
  accent?: boolean;
}) {
  return (
    <div
      className={`flex items-start gap-4 rounded-2xl border p-5 transition-all hover:shadow-glass ${
        accent ? 'border-brand-200 bg-brand-50' : 'border-ink-100 bg-ink-50'
      }`}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
          accent ? 'bg-[#25D366] text-white' : 'bg-white text-brand-700 shadow-glass'
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{title}</p>
        {lines.map((l) => (
          <p key={l} className="text-sm font-medium leading-snug text-ink-800">{l}</p>
        ))}
        {action && (
          <a
            href={action.href}
            target={action.external ? '_blank' : undefined}
            rel={action.external ? 'noopener noreferrer' : undefined}
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 underline-offset-2 hover:underline"
          >
            {action.label}
          </a>
        )}
        {actions && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {actions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 underline-offset-2 hover:underline"
              >
                {a.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
