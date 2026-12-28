import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import clients from '@data/clients.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import ClientLogo from '../components/ClientLogo.jsx';

const CATEGORIES = [
  'All',
  'Government and education',
  'Healthcare',
  'Business and technology',
];

export default function ClientsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredClients = useMemo(() => {
    if (activeCategory === 'All') return clients;
    return clients.filter((client) => client.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <Seo
        title="Our Clients"
        description="View organisations listed as clients on centstone.com across government and education, healthcare, and business and technology staffing engagements."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Clients' },
        ]}
      />

      <PageHeader
        eyebrow="Clients"
        title="Our clients"
        description="Organisations listed as clients on centstone.com."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Clients' },
        ]}
        image={INDUSTRY_PHOTOS.finance}
      />

      <section className="bg-surface py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          {/* Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filter clients by category"
            className="flex flex-wrap items-center gap-2.5 mb-10"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? clients.length
                  : clients.filter((item) => item.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold active:scale-[0.98] transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-ink-950 text-white border-ink-950'
                      : 'bg-white text-ink-950 border-border hover:border-ink-950/40'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-white/15 text-white' : 'bg-surface text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-muted mb-6" aria-live="polite">
            Showing <span className="font-semibold text-ink-950">{filteredClients.length}</span>{' '}
            {filteredClients.length === 1 ? 'organisation' : 'organisations'}
          </p>

          {/* Responsive Grid: 4 columns desktop, 2 mobile */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredClients.map((client, index) => (
              <Reveal key={client.name} delay={(index % 4) * 40} className="h-full">
                <article className="group h-full bg-white border border-border rounded-[6px] p-5 sm:p-6 min-h-[156px] flex flex-col justify-between transition-all duration-200 hover:border-ink-950/30 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
                  <div className="flex items-start justify-between gap-3">
                    <ClientLogo
                      client={client}
                      className="transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5">
                    <span className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-muted group-hover:text-accent transition-colors duration-200">
                      {client.category}
                    </span>
                    <h2 className="font-display text-[24px] font-medium text-ink-950 leading-snug mt-1.5">
                      {client.name}
                    </h2>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="bg-white py-14 lg:py-16 border-t border-border">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-[540px]">
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.1] text-ink-950">
                  Looking to build your team?
                </h2>
                <p className="mt-3 text-[16px] lg:text-[17px] text-muted leading-relaxed">
                  Share your open role details and preferred hiring model to start a search.
                </p>
              </div>
              <Link
                to="/employers#enquiry"
                className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] text-white font-semibold text-[16px] transition-all duration-200 shrink-0"
              >
                Hire talent
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
