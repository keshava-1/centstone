import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import services from '@/data/services.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';

const SERVICE_PHOTOS = {
  'contract-hiring': INDUSTRY_PHOTOS.engineering,
  'contract-to-direct': INDUSTRY_PHOTOS.it,
  'direct-hiring': INDUSTRY_PHOTOS['executive-staffing'],
};

const SERVICE_META_DESCRIPTIONS = {
  'contract-hiring':
    'Contract hiring with Centstone brings vetted professionals into your team for fixed-term projects, seasonal peaks, and leave cover with controlled cost.',
  'contract-to-direct':
    'Contract-to-direct hiring lets you evaluate performance and team fit on the job before extending a permanent offer, reducing hiring risk for key roles.',
  'direct-hiring':
    'Direct hiring with Centstone connects you with permanent specialists and senior leaders through targeted outreach, structured screening, and onboarding.',
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <>
        <Seo
          title="Service Not Found"
          description="The requested staffing service page could not be found."
        />
        <section className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="font-display text-[32px] lg:text-[40px] font-medium text-ink-950 mb-3">
            Service not found
          </h1>
          <p className="text-muted mb-8">
            We could not find that service page. Explore our three core hiring models below.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-ink-950 text-white text-sm font-semibold hover:bg-ink-800 active:scale-[0.98] transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            View all services
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo
        title={service.name}
        description={SERVICE_META_DESCRIPTIONS[service.slug]}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.name },
        ]}
      />

      <PageHeader
        eyebrow="Staffing Service"
        title={service.name}
        description={service.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.name },
        ]}
        image={SERVICE_PHOTOS[service.slug]}
      >
        <Link
          to="/employers#enquiry"
          className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] text-white font-semibold text-[16px] transition-all duration-200"
        >
          Hire talent
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </PageHeader>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium text-ink-950 mb-4">Overview</h2>
              <p className="text-[16px] lg:text-[17px] text-ink-800 leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="bg-surface border border-border rounded-[6px] p-6">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                  Best for
                </p>
                <p className="text-[18px] font-semibold text-ink-950">{service.bestFor}</p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-ink-950 text-white rounded-[6px] p-7 shadow-[var(--shadow-soft)]">
              <h2 className="font-display text-[24px] font-medium mb-5">Key benefits</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-[16px] lg:text-[17px]">
                    <CheckCircle2 className="w-5 h-5 text-accent-soft shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-ink-800">
                <Link
                  to="/employers#enquiry"
                  className="group inline-flex items-center justify-center gap-2 w-full h-12 px-6 rounded-[6px] bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] text-white font-semibold text-[16px] transition-all duration-200"
                >
                  Hire talent
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* How It Works (4 Steps) */}
      <section className="bg-surface border-y border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Process
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                How {service.shortName.toLowerCase()} works
              </h2>
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.howItWorks.map((item, index) => (
              <Reveal key={item.step} delay={index * 60} className="h-full">
                <li className="h-full bg-white border border-border rounded-[6px] p-5 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-ink-950 text-white text-[13px] font-bold mb-3">
                    {item.step}
                  </span>
                  <h3 className="font-display text-[24px] font-medium text-ink-950 mb-2">{item.title}</h3>
                  <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">{item.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 3 FAQs */}
      <section className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <Reveal>
          <div className="mb-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              FAQ
            </p>
            <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
              Common questions
            </h2>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group bg-white border border-border rounded-xl open:border-accent/50 hover:border-ink-950/25 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none font-semibold text-ink-950">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="w-4 h-4 text-muted shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-6 pb-5 text-sm text-muted leading-relaxed border-t border-border/60 pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
