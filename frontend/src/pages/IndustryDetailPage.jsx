import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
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

const INDUSTRY_META_DESCRIPTIONS = {
  'information-technology':
    'Hire software developers, DevOps, cloud, data, and cybersecurity talent with Centstone. Contract, contract-to-direct, and permanent IT staffing support.',
  healthcare:
    'Healthcare staffing for hospitals and clinics. Centstone places RNs, LPNs, medical assistants, therapists, and allied health staff for short and long terms.',
  'pharma-scientific':
    'Pharmaceutical and scientific staffing from lab to production. Centstone places research scientists, QC analysts, QA specialists, and clinical trial talent.',
  engineering:
    'Engineering staffing for mechanical, electrical, civil, process, and CAD roles. Centstone supports specialist hires and project-based engineering teams.',
  finance:
    'Finance and accounting staffing for daily operations, month-end close, and audits. Hire accountants, financial analysts, controllers, and risk specialists.',
  'executive-staffing':
    'Confidential executive search for CEO, CFO, CTO, COO, VP, and director appointments. Centstone runs focused leadership searches aligned to your goals.',
  aerospace:
    'Aerospace staffing for aviation, space, and defence programmes. Hire aerospace engineers, avionics technicians, quality inspectors, and systems specialists.',
  manufacturing:
    'Manufacturing staffing for automotive, electronics, and industrial plants. Hire CNC machinists, maintenance technicians, quality inspectors, and supervisors.',
  'federal-state':
    'Federal and state government staffing for programme analysts, contract specialists, IT specialists, and compliance officers who follow formal public processes.',
};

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
        title={industry.slug === 'executive-staffing' ? 'Executive Staffing' : `${industry.name} Staffing`}
        description={INDUSTRY_META_DESCRIPTIONS[industry.slug]}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: industry.name },
        ]}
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
          className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] text-white font-semibold text-[16px] transition-all duration-200"
        >
          Hire talent
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </PageHeader>

      {/* 2. Overview & Expertise: text left, image 2 right */}
      <section className="bg-white py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-3">
                  <IndustryIcon name={industry.icon} className="w-4 h-4" />
                  <span>Overview</span>
                </div>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950 mb-4">
                  {industry.name} hiring insight
                </h2>
                <p className="text-[16px] lg:text-[17px] text-muted leading-[1.65] max-w-[52ch] mb-4">
                  {industry.overview}
                </p>
                <p className="text-[16px] lg:text-[17px] text-muted leading-[1.65] max-w-[52ch]">
                  {industry.expertise}
                </p>

                <div className="mt-6 rounded-[6px] bg-accent-light/60 border border-accent/20 p-5 flex items-start gap-3.5">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-white text-accent shrink-0 mt-0.5 shadow-xs">
                    <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[24px] font-medium text-ink-950 mb-1">
                      The hiring challenge
                    </h3>
                    <p className="text-[16px] lg:text-[17px] text-ink-950/80 leading-relaxed">
                      {industry.challenge}
                    </p>
                  </div>
                </div>
              </div>

              {expertiseImage && (
                <div className="lg:col-span-6">
                  <div className="group rounded-[6px] overflow-hidden border border-border bg-surface aspect-[16/10] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] transition-shadow duration-300">
                    <img
                      src={expertiseImage.src}
                      alt={expertiseImage.alt}
                      width={800}
                      height={500}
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

      {/* 3. Roles we hire for as chips */}
      <section className="bg-surface border-y border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-12">
              <div className="lg:max-w-sm shrink-0">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                  Roles
                </p>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                  Roles we hire for
                </h2>
              </div>
              <ul className="flex flex-wrap gap-2.5" aria-label={`Roles we hire for in ${industry.name}`}>
                {industry.roles.map((role) => (
                  <li
                    key={role}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border text-[15px] font-medium text-ink-950 shadow-xs hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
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

      {/* 3b. Skills we look for & Common certifications */}
      <section className="bg-white border-b border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-6 bg-surface border border-border rounded-[6px] p-6 sm:p-8">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                  Capabilities
                </p>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950 mb-5">
                  Skills we look for
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" aria-label={`Skills we look for in ${industry.name}`}>
                  {industry.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-[16px] lg:text-[17px] text-ink-950 leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 bg-surface border border-border rounded-[6px] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                    <Award className="w-4 h-4" aria-hidden="true" />
                    <span>Credentials</span>
                  </div>
                  <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950 mb-5">
                    Common certifications
                  </h2>
                  <ul className="flex flex-wrap gap-2.5" aria-label={`Common certifications in ${industry.name}`}>
                    {industry.certifications.map((cert) => (
                      <li
                        key={cert}
                        className="inline-flex items-center px-3.5 py-2 rounded-[6px] bg-white border border-border text-[15px] font-medium text-ink-950 shadow-xs hover:border-accent/40 transition-colors duration-200"
                      >
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-[13px] text-muted mt-6 pt-4 border-t border-border">
                  Requirements vary by role and location.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Three cards: Talent network, Tailored search, Screening */}
      <section className="bg-white py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Our Approach
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                How we find the right fit
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approachCards.map((card, index) => {
              const Icon = card.Icon;
              return (
                <Reveal key={card.title} delay={index * 60} className="h-full">
                  <article className="h-full bg-surface border border-border rounded-[6px] p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] hover:border-ink-950/20 transition-all duration-200 flex flex-col">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-[6px] bg-accent-light text-accent mb-5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-[24px] font-medium text-ink-950 mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">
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
      <section className="bg-surface border-y border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {deliveryImage && (
                <div className="lg:col-span-6">
                  <div className="group rounded-[6px] overflow-hidden border border-border bg-white aspect-[16/10] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] transition-shadow duration-300">
                    <img
                      src={deliveryImage.src}
                      alt={deliveryImage.alt}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              )}

              <div className={deliveryImage ? 'lg:col-span-6 space-y-6' : 'lg:col-span-12 space-y-6'}>
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                    Delivery &amp; Support
                  </p>
                  <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                    Support before and after placement
                  </h2>
                </div>

                <div className="space-y-4">
                  {deliveryPoints.map((point) => {
                    const Icon = point.Icon;
                    return (
                      <div
                        key={point.title}
                        className="bg-white border border-border rounded-[6px] p-5 flex items-start gap-4 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
                      >
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-accent-light text-accent shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-[24px] font-medium text-ink-950 mb-1">
                            {point.title}
                          </h3>
                          <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">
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
      <section className="bg-white py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                  Open Roles
                </p>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                  Related {industry.name} roles
                </h2>
              </div>
              <Link
                to={`/jobs?industry=${industry.slug}`}
                className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-accent hover:text-accent-hover transition-colors"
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
            <div className="bg-surface border border-border rounded-[6px] p-8 text-center">
              <p className="text-[16px] lg:text-[17px] text-muted">
                No roles are currently listed for {industry.name}. Check back soon or explore all open positions.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6b. Other industries */}
      <section className="bg-surface border-t border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                  More Sectors
                </p>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.15] text-ink-950">
                  Other industries we serve
                </h2>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-ink-950 hover:text-accent transition-colors"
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
                  className="group h-full bg-white border border-border rounded-[6px] p-5 flex items-center justify-between gap-3 hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-accent-light text-accent shrink-0">
                      <IndustryIcon name={other.icon} className="w-4 h-4" />
                    </span>
                    <span className="font-display text-[20px] font-medium text-ink-950 group-hover:text-accent transition-colors truncate">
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
      <section className="bg-white border-t border-border py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-[600px]">
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.1] text-ink-950">
                  Hiring in {industry.name}?
                </h2>
                <p className="mt-3 text-[16px] lg:text-[17px] text-muted leading-relaxed">
                  Tell us about your team, timeline, and open roles to start a tailored search.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to="/employers#enquiry"
                  className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] text-white font-semibold text-[16px] transition-all duration-200"
                >
                  Hire talent
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  to="/jobs"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-[6px] border border-ink-950/25 text-ink-950 hover:border-ink-950 hover:bg-ink-950/5 active:scale-[0.98] font-semibold text-[16px] transition-all duration-200"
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
