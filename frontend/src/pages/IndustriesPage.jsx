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
        description="Explore Centstone staffing across IT, healthcare, pharma, engineering, finance, executive search, aerospace, manufacturing, and government agencies."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries' },
        ]}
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

      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {industries.map((industry, index) => {
            const photo = INDUSTRY_PHOTOS[industry.slug];
            const isLarge = index < 2;
            const colSpanClass = isLarge
              ? 'lg:col-span-6'
              : index < 5
                ? 'lg:col-span-4'
                : index === 8
                  ? 'md:col-span-2 lg:col-span-3'
                  : 'lg:col-span-3';
            const cardHeightClass = isLarge ? 'lg:min-h-[420px]' : 'lg:min-h-[260px]';
            const imageHeightClass = isLarge
              ? 'aspect-[16/10] lg:aspect-auto lg:h-[220px]'
              : 'aspect-[16/10] lg:aspect-auto lg:h-[130px]';

            return (
              <Reveal key={industry.slug} delay={(index % 3) * 60} className={`h-full ${colSpanClass}`}>
                <Link
                  to={`/industries/${industry.slug}`}
                  className={`group h-full ${cardHeightClass} bg-white border border-border rounded-[6px] overflow-hidden hover:border-accent/40 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200 flex flex-col`}
                >
                  <div className={`relative ${imageHeightClass} bg-ink-950 overflow-hidden`}>
                    {photo && (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={800}
                        height={500}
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
                    <h2 className="font-display text-[24px] font-medium text-ink-950 group-hover:text-accent transition-colors duration-200 mb-2">
                      {industry.name}
                    </h2>
                    <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed mb-5 flex-1">
                      {industry.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {industry.typicalRoles.slice(0, 3).map((role) => (
                        <span
                          key={role}
                          className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-surface border border-border text-[13px] text-ink-900"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent">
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
