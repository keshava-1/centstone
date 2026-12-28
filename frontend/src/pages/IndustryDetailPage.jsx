import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Compass,
  Handshake,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import industries from '@/data/industries.json';
import { INDUSTRY_GALLERY } from '@/data/industryPhotos.js';
import jobs from '@data/jobs.json';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import IndustryIcon from '../components/IndustryIcon.jsx';
import JobCard from '../components/JobCard.jsx';

export default function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    return (
      <>
        <Seo
          title="Industry Not Found"
          description="The requested industry page could not be found."
        />
        <section className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="font-display text-[32px] lg:text-[40px] font-medium text-ink-950 mb-3">
            Industry not found
          </h1>
          <p className="text-muted mb-8">
            We could not find that industry page. Explore all nine sectors below.
          </p>
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-ink-950 text-white text-sm font-semibold hover:bg-ink-800 active:scale-[0.98] transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            View all industries
          </Link>
        </section>
      </>
    );
  }

  const gallery = INDUSTRY_GALLERY[industry.slug] || [];
  const [heroImage, expertiseImage, deliveryImage] = gallery;

  const sectorJobs = jobs.filter(
    (job) =>
      job.industrySlug === industry.slug ||
      (industry.slug === 'information-technology' && job.industrySlug === 'it')
  );
  const otherIndustries = industries.filter((item) => item.slug !== industry.slug);

  const approachCards = [
    {
      title: 'Talent network',
      description: industry.talentNetwork,
      Icon: Users,
    },
    {
      title: 'Tailored search',
      description: industry.tailoredSearch,
      Icon: Compass,
    },
    {
      title: 'Screening',
      description: industry.screening,
      Icon: ShieldCheck,
    },
  ];

  const deliveryPoints = [
    {
      title: 'Flexible staffing',
      description: industry.flexibleStaffing,
      Icon: Layers,
    },
    {
      title: 'Faster hiring',
      description: industry.fasterHiring,
      Icon: Clock,
    },
    {
      title: 'After placement',
      description: industry.afterPlacement,
      Icon: Handshake,
    },
  ];

  return (
    <>
      <Seo
        title={`${industry.name} Staffing`}
        description={industry.intro}
      />

      {/* 1. Hero: headline, intro, image 1, "Hire talent" button */}
      <PageHeader
        eyebrow={industry.name}
        title={industry.headline}
        description={industry.intro}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: industry.name },
        ]}
        image={heroImage}
      >
        <Link
          to="/employers#enquiry"
          className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] text-white font-semibold text-sm transition-all duration-200"
        >
          Hire talent
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </PageHeader>

      {/* 2. Expertise: text left, image 2 right */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-3">
                  <IndustryIcon name={industry.icon} className="w-4 h-4" />
                  <span>Sector Expertise</span>
                </div>
                <h2 className="font-display text-[30px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950 mb-4">
                  {industry.name} hiring insight
                </h2>
                <p className="text-[17px] text-muted leading-[1.65] max-w-[48ch]">
                  {industry.expertise}
                </p>
              </div>

              {expertiseImage && (
                <div className="lg:col-span-6">
                  <div className="group rounded-xl overflow-hidden border border-border bg-surface aspect-[16/10] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] transition-shadow duration-300">
                    <img
                      src={expertiseImage.src}
                      alt={expertiseImage.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Typical roles as chips */}
      <section className="bg-surface border-y border-border py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                  Typical Roles
                </p>
                <h2 className="font-display text-[26px] sm:text-[30px] font-medium tracking-[-0.02em] leading-[1.15] text-ink-950">
                  Roles we recruit in {industry.name}
                </h2>
              </div>
              <ul className="flex flex-wrap gap-2.5" aria-label={`Typical ${industry.name} roles`}>
                {industry.typicalRoles.map((role) => (
                  <li
                    key={role}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border text-sm font-medium text-ink-950 shadow-xs hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Three cards: Talent network, Tailored search, Screening */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Our Approach
              </p>
              <h2 className="font-display text-[30px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                How we find the right fit
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approachCards.map((card, index) => {
              const Icon = card.Icon;
              return (
                <Reveal key={card.title} delay={index * 60} className="h-full">
                  <article className="h-full bg-surface border border-border rounded-xl p-7 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] hover:border-ink-950/20 transition-all duration-200 flex flex-col">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent-light text-accent mb-5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-medium text-ink-950 mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                      {card.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Image 3 beside: Flexible staffing, Faster hiring, After placement */}
      <section className="bg-surface border-y border-border py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {deliveryImage && (
                <div className="lg:col-span-6">
                  <div className="group rounded-xl overflow-hidden border border-border bg-white aspect-[16/10] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] transition-shadow duration-300">
                    <img
                      src={deliveryImage.src}
                      alt={deliveryImage.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              )}

              <div className={deliveryImage ? 'lg:col-span-6 space-y-6' : 'lg:col-span-12 space-y-6'}>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                    Delivery &amp; Support
                  </p>
                  <h2 className="font-display text-[30px] sm:text-[34px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                    Support before and after placement
                  </h2>
                </div>

                <div className="space-y-4">
                  {deliveryPoints.map((point) => {
                    const Icon = point.Icon;
                    return (
                      <div
                        key={point.title}
                        className="bg-white border border-border rounded-xl p-5 flex items-start gap-4 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
                      >
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-accent-light text-accent shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-medium text-ink-950 mb-1">
                            {point.title}
                          </h3>
                          <p className="text-sm text-muted leading-relaxed">
                            {point.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6a. Related sample jobs */}
      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                  Open Roles
                </p>
                <h2 className="font-display text-[30px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                  Related {industry.name} roles
                </h2>
              </div>
              <Link
                to={`/jobs?industry=${industry.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
              >
                Browse all jobs
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {sectorJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sectorJobs.map((job, index) => (
                <Reveal key={job.id} delay={(index % 2) * 60} className="h-full">
                  <JobCard job={job} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="bg-surface border border-border rounded-xl p-8 text-center">
              <p className="text-sm text-muted">
                No roles are currently listed for {industry.name}. Check back soon or explore all open positions.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6b. Other industries */}
      <section className="bg-surface border-t border-border py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                  More Sectors
                </p>
                <h2 className="font-display text-[28px] sm:text-[32px] font-medium tracking-[-0.02em] leading-[1.15] text-ink-950">
                  Other industries we serve
                </h2>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-950 hover:text-accent transition-colors"
              >
                All nine industries
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherIndustries.map((other, index) => (
              <Reveal key={other.slug} delay={(index % 4) * 40} className="h-full">
                <Link
                  to={`/industries/${other.slug}`}
                  className="group h-full bg-white border border-border rounded-xl p-5 flex items-center justify-between gap-3 hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-accent-light text-accent shrink-0">
                      <IndustryIcon name={other.icon} className="w-4 h-4" />
                    </span>
                    <span className="font-display text-base font-medium text-ink-950 group-hover:text-accent transition-colors truncate">
                      {other.name}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6c. Call to action */}
      <section className="bg-white border-t border-border py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-[560px]">
                <h2 className="font-display text-[32px] lg:text-[42px] font-medium tracking-[-0.02em] leading-[1.1] text-ink-950">
                  Hiring in {industry.name}?
                </h2>
                <p className="mt-3 text-[17px] text-muted leading-relaxed">
                  Tell us about your team, timeline, and open roles to start a tailored search.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to="/employers#enquiry"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] text-white font-semibold text-[15px] transition-all duration-200"
                >
                  Hire talent
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  to="/jobs"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-ink-950/25 text-ink-950 hover:border-ink-950 hover:bg-ink-950/5 active:scale-[0.98] font-semibold text-[15px] transition-all duration-200"
                >
                  Find jobs
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
