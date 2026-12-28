import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import services from '@/data/services.json';
import { HERO_PHOTO, INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';

const SERVICE_PHOTOS = {
  'contract-hiring': INDUSTRY_PHOTOS.engineering,
  'contract-to-direct': INDUSTRY_PHOTOS.it,
  'direct-hiring': INDUSTRY_PHOTOS['executive-staffing'],
};

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Staffing Services"
        description="Explore Centstone contract hiring, contract-to-direct, and direct hiring models tailored to your project timeline, budget, and long-term team goals."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
      />

      <PageHeader
        eyebrow="Services"
        title="Flexible hiring models for every stage of growth"
        description="Choose contract, contract-to-direct, or direct hiring based on project scope, timeline, and long-term workforce plans."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
        image={HERO_PHOTO}
      />

      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const photo = SERVICE_PHOTOS[service.slug];
            return (
              <Reveal key={service.slug} delay={index * 60} className="h-full">
                <article className="group h-full bg-white border border-border rounded-[6px] overflow-hidden flex flex-col hover:border-accent/40 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200">
                  {photo && (
                    <div className="relative aspect-[16/10] bg-ink-950 overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={800}
                        height={500}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="font-display text-[24px] font-medium text-ink-950 mb-2">
                      {service.name}
                    </h2>
                    <p className="text-[15px] font-semibold text-accent mb-4">
                      {service.summary}
                    </p>
                    <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed mb-5">
                      {service.description}
                    </p>

                    <div className="bg-surface rounded-[6px] p-4 mb-6 border border-border">
                      <p className="text-[13px] font-semibold uppercase tracking-wide text-ink-800 mb-1">
                        Best for
                      </p>
                      <p className="text-[16px] text-ink-950">{service.bestFor}</p>
                    </div>

                    <ul className="space-y-2.5 mb-8 flex-1">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2 text-[16px] text-ink-900">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] bg-ink-950 text-white text-[16px] font-semibold hover:bg-ink-800 hover:shadow-[var(--shadow-soft)] active:scale-[0.98] transition-all duration-200"
                    >
                      Explore {service.shortName}
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
