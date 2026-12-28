import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import industries from '@/data/industries.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';

export default function IndustriesPage() {
  return (
    <>
      <Seo
        title="Industries We Serve"
        description="Explore Centstone staffing coverage across Healthcare, IT, Pharma & Scientific, Engineering, Finance, Executive Staffing, Aerospace, Manufacturing, and Federal & State."
      />

      <PageHeader
        eyebrow="Industries"
        title="Specialized staffing across nine sectors"
        description="Each sector comes with its own role expectations, certifications, and screening criteria. Select an industry to explore typical roles and sample openings."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries' },
        ]}
        image={INDUSTRY_PHOTOS.manufacturing}
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const photo = INDUSTRY_PHOTOS[industry.slug];
            return (
              <Reveal key={industry.slug} delay={(index % 3) * 60} className="h-full">
                <Link
                  to={`/industries/${industry.slug}`}
                  className="group h-full bg-white border border-border rounded-xl overflow-hidden hover:border-accent/40 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200 flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-ink-950 overflow-hidden">
                    {photo && (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-ink-950/15 to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="font-display text-2xl font-medium text-ink-950 group-hover:text-accent transition-colors duration-200 mb-2">
                      {industry.name}
                    </h2>
                    <p className="text-sm text-muted leading-relaxed mb-5 flex-1">
                      {industry.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {industry.typicalRoles.slice(0, 3).map((role) => (
                        <span
                          key={role}
                          className="inline-flex items-center px-2.5 py-1 rounded-md bg-surface border border-border text-xs text-ink-900"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      Explore sector
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
