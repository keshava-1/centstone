import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowDown, CheckCircle2, ChevronDown, RotateCcw, Search } from 'lucide-react';
import industries from '@/data/industries.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import jobs from '@data/jobs.json';
import { MAX_SEARCH_LENGTH } from '@/utils/formHelpers.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import JobCard from '../components/JobCard.jsx';
import TalentPoolForm from '../components/forms/TalentPoolForm.jsx';

const WHY_APPLY = [
  {
    title: 'Guidance that fits you',
    description: 'We consider your skills, experience and goals.',
  },
  {
    title: 'Resume and interview help',
    description: 'Practical advice before you meet an employer.',
  },
  {
    title: 'Clear updates',
    description: 'Know where your application stands.',
  },
  {
    title: 'Continued support',
    description: 'Help with settling in and your next move.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Apply',
    description: 'Apply directly to an open client role or send your resume to our talent pool.',
  },
  {
    step: '02',
    title: 'Talk to a recruiter',
    description: 'Discuss your experience, preferred industries, and what you want next.',
  },
  {
    step: '03',
    title: 'Meet the employer',
    description: 'Interview with the hiring team with practical preparation from our recruiters.',
  },
  {
    step: '04',
    title: 'Start work',
    description: 'Complete onboarding smoothly with ongoing check-ins from Centstone.',
  },
];

const FAQS = [
  {
    question: 'Do I need to see a matching job to apply?',
    answer: 'No, send your resume using the form.',
  },
  {
    question: 'What is contract-to-direct?',
    answer: 'You start on contract and may move to a permanent role.',
  },
  {
    question: 'Which files can I upload?',
    answer: 'PDF or DOCX, up to 5 MB.',
  },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState((searchParams.get('q') || '').slice(0, MAX_SEARCH_LENGTH));
  const [selectedIndustry, setSelectedIndustry] = useState(searchParams.get('industry') || 'all');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || 'all');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || 'all');

  const locations = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.location))).sort(),
    []
  );
  const jobTypes = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.type))).sort(),
    []
  );

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (selectedIndustry !== 'all') {
        const matchesIndustry =
          job.industrySlug === selectedIndustry ||
          (selectedIndustry === 'information-technology' && job.industrySlug === 'it');
        if (!matchesIndustry) return false;
      }
      if (selectedLocation !== 'all' && job.location !== selectedLocation) return false;
      if (selectedType !== 'all' && job.type !== selectedType) return false;
      if (!q) return true;
      const haystack = `${job.title} ${job.industry} ${job.location} ${job.type} ${job.summary}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedIndustry, selectedLocation, selectedType]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedIndustry('all');
    setSelectedLocation('all');
    setSelectedType('all');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedIndustry !== 'all' ||
    selectedLocation !== 'all' ||
    selectedType !== 'all';

  return (
    <>
      <Seo
        title="Job Seekers — Open Roles"
        description="Browse contract, contract-to-direct, and direct-hire job openings across nine industries with Centstone, or send your resume to our talent pool."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Job Seekers' },
        ]}
      />

      {/* 1. Hero */}
      <PageHeader
        eyebrow="For Job Seekers — Client Opportunities"
        title="Find your next role"
        description="Explore contract, contract-to-direct and permanent opportunities across nine industries."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Job Seekers' },
        ]}
        image={INDUSTRY_PHOTOS['information-technology']}
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToSection('job-list')}
            className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(227,24,43,0.45)] active:scale-[0.98] text-white font-semibold text-[16px] transition-all duration-200 cursor-pointer"
          >
            <span>Browse jobs</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('talent-pool')}
            className="inline-flex items-center justify-center h-12 px-6 rounded-[6px] bg-white text-navy-900 hover:bg-surface active:scale-[0.98] font-semibold text-[16px] transition-all duration-200 cursor-pointer"
          >
            Send your resume
          </button>
        </div>
      </PageHeader>

      {/* 2 & 3. Job Search + Job Cards */}
      <section id="job-list" className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px] scroll-mt-20">
        <h2 className="sr-only">Open client roles</h2>
        <div className="bg-surface border border-border rounded-[6px] p-5 sm:p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="job-search" className="block text-[13px] font-semibold text-ink-950 mb-1.5">
                Search roles
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="job-search"
                  type="search"
                  value={query}
                  maxLength={MAX_SEARCH_LENGTH}
                  autoComplete="off"
                  onChange={(e) => {
                    const nextQuery = e.target.value.slice(0, MAX_SEARCH_LENGTH);
                    setQuery(nextQuery);
                    updateParam('q', nextQuery);
                  }}
                  placeholder="Title, keyword, skill..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-border text-sm text-ink-950 placeholder:text-muted/80 focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label htmlFor="filter-location" className="block text-[13px] font-semibold text-ink-950 mb-1.5">
                Location
              </label>
              <select
                id="filter-location"
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value);
                  updateParam('location', e.target.value);
                }}
                className="w-full px-3 py-2.5 rounded-lg bg-white border border-border text-sm text-ink-950 focus:border-accent"
              >
                <option value="all">All locations</option>
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-industry" className="block text-[13px] font-semibold text-ink-950 mb-1.5">
                Industry
              </label>
              <select
                id="filter-industry"
                value={selectedIndustry}
                onChange={(e) => {
                  setSelectedIndustry(e.target.value);
                  updateParam('industry', e.target.value);
                }}
                className="w-full px-3 py-2.5 rounded-lg bg-white border border-border text-sm text-ink-950 focus:border-accent"
              >
                <option value="all">All industries</option>
                {industries.map((industry) => (
                  <option key={industry.slug} value={industry.slug}>
                    {industry.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-type" className="block text-[13px] font-semibold text-ink-950 mb-1.5">
                Job type
              </label>
              <select
                id="filter-type"
                value={selectedType}
                onChange={(e) => {
                  setSelectedType(e.target.value);
                  updateParam('type', e.target.value);
                }}
                className="w-full px-3 py-2.5 rounded-lg bg-white border border-border text-sm text-ink-950 focus:border-accent"
              >
                <option value="all">All types</option>
                {jobTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-800 font-medium" aria-live="polite">
              Showing <span className="font-bold text-ink-950">{filteredJobs.length}</span>{' '}
              {filteredJobs.length === 1 ? 'role' : 'roles'}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Job Results or Empty State */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job, index) => (
              <Reveal key={job.id} delay={(index % 2) * 60} className="h-full">
                <JobCard job={job} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="bg-surface border border-border rounded-xl p-10 text-center">
            <h2 className="font-display text-2xl font-medium text-ink-950 mb-2">
              No matching jobs. Send your resume and tell us what you are looking for.
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('talent-pool')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-hover active:scale-[0.98] text-white text-sm font-semibold transition-all duration-200 cursor-pointer"
              >
                Send your resume
              </button>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-white text-ink-950 text-sm font-semibold hover:bg-surface active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 4. Why apply through Centstone */}
      <section className="bg-surface border-y border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Candidate Support
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                Why apply through Centstone
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_APPLY.map((item, index) => (
              <Reveal key={item.title} delay={index * 60} className="h-full">
                <div className="h-full bg-white border border-border rounded-[6px] p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200">
                  <CheckCircle2 className="w-5 h-5 text-accent mb-3" aria-hidden="true" />
                  <h3 className="font-display text-[24px] font-medium text-ink-950 mb-2">{item.title}</h3>
                  <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="bg-navy-900 bg-grid-navy text-white py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-white/75 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                Process
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12]">
                How it works
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {HOW_IT_WORKS.map((item) => (
                <li
                  key={item.step}
                  className="pt-4 border-t border-white/20 hover:border-accent transition-colors duration-200"
                >
                  <span className="font-display text-[24px] text-white/45 leading-none block mb-3">
                    {item.step}
                  </span>
                  <h3 className="font-display text-[24px] font-medium text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[16px] lg:text-[17px] text-navy-100/80 leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 6. Can't find the right job? Resume Form */}
      <section id="talent-pool" className="bg-surface border-b border-border py-14 lg:py-[120px] scroll-mt-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="mb-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Talent Pool
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950 mb-2">
                Can&apos;t find the right job?
              </h2>
              <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">
                Send your resume and tell us the role, industry, and location you are looking for.
              </p>
            </div>
            <TalentPoolForm />
          </Reveal>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="bg-white py-14 lg:py-[120px]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-12">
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
              {FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="group bg-white border border-border rounded-[6px] open:border-accent/50 hover:border-ink-950/25 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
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
        </div>
      </section>
    </>
  );
}
