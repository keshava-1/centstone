import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import company from '@/data/company.json';
import offices from '@/data/offices.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';

export default function ContactPage() {
  const hq = offices.find((office) => office.isHq) || offices[0];

  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact Centstone by phone, email, or online form. View our Hazlet, New Jersey headquarters map and office locations in New York, Virginia, and India."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
      />

      <PageHeader
        eyebrow="Contact"
        title="Get in touch with Centstone"
        description="Questions about hiring talent, applying for a role, or working together? Reach out using the form below or contact any of our offices."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
        image={INDUSTRY_PHOTOS['federal-state']}
      />

      {/* Form + Direct Contact */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium text-ink-950 mb-2">Send a message</h2>
              <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed mb-6">
                Tell us whether you are an employer or a job seeker and how we can help.
              </p>
              <ContactForm />
            </Reveal>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={60}>
              <div className="bg-ink-950 text-white rounded-[6px] p-7 shadow-[var(--shadow-soft)]">
                <h2 className="font-display text-[24px] font-medium mb-5">Direct contact</h2>
                <div className="space-y-4 text-[16px]">
                  <a
                    href={company.contact.phoneHref}
                    className="flex items-start gap-3 text-ink-100 hover:text-white transition-colors"
                  >
                    <Phone className="w-4.5 h-4.5 text-accent-soft shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[13px] uppercase tracking-wider text-ink-100/65 mb-0.5">Phone</p>
                      <p className="font-semibold text-white">{company.contact.phone}</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${company.contact.email}`}
                    className="flex items-start gap-3 text-ink-100 hover:text-white transition-colors"
                  >
                    <Mail className="w-4.5 h-4.5 text-accent-soft shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[13px] uppercase tracking-wider text-ink-100/65 mb-0.5">Email</p>
                      <p className="font-semibold text-white">{company.contact.email}</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-3 text-ink-100">
                    <MapPin className="w-4.5 h-4.5 text-accent-soft shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[13px] uppercase tracking-wider text-ink-100/65 mb-0.5">Headquarters</p>
                      <p className="text-white leading-relaxed">{hq.fullAddress}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* HQ Map */}
            {hq.mapEmbedUrl && (
              <Reveal delay={120}>
                <div className="bg-white border border-border rounded-[6px] overflow-hidden shadow-[var(--shadow-soft)]">
                  <div className="aspect-[4/3] w-full bg-surface">
                    <iframe
                      title="Map of Centstone Headquarters in Hazlet, New Jersey"
                      src={hq.mapEmbedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-t border-border">
                    <p className="text-[13px] font-medium text-ink-800">{hq.shortLabel}</p>
                    {hq.mapLinkUrl && (
                      <a
                        href={hq.mapLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-accent hover:text-accent-hover transition-colors"
                      >
                        Open map
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Office Cards */}
      <section className="bg-surface border-t border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Locations
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                Our offices
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <Reveal key={office.id} delay={(index % 3) * 60} className="h-full">
                <article
                  className={`h-full rounded-[6px] p-6 border hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200 ${
                    office.isHq
                      ? 'bg-white border-accent/50 shadow-[var(--shadow-soft)]'
                      : 'bg-white border-border'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-display text-[24px] font-medium text-ink-950">{office.label}</h3>
                    {office.isHq && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[13px] font-semibold bg-accent-light text-accent">
                        HQ
                      </span>
                    )}
                  </div>
                  <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">
                    {office.addressLine1}
                    <br />
                    {office.addressLine2}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
