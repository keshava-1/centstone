import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Briefcase, Check, Clock, MapPin, Search } from 'lucide-react';
import company from '@/data/company.json';
import services from '@/data/services.json';
import industries from '@/data/industries.json';
import jobs from '@data/jobs.json';
import clients from '@data/clients.json';
import { HERO_PHOTO, INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import { MAX_SEARCH_LENGTH } from '@/utils/formHelpers.js';
import Seo from '../components/Seo.jsx';
import Reveal from '../components/Reveal.jsx';
import ClientLogo from '../components/ClientLogo.jsx';
import FactsAndFigures from '../components/FactsAndFigures.jsx';
import AmbientBackground from '../components/AmbientBackground.jsx';

export default function HomePage() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  const latestJobs = jobs.slice(0, 4);
  const locations = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.location))).sort(),
    []
  );

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    const trimmedKeyword = keyword.trim().slice(0, MAX_SEARCH_LENGTH);
    if (trimmedKeyword) params.set('q', trimmedKeyword);
    if (location && location !== 'all') params.set('location', location);
    const queryString = params.toString();
    navigate(queryString ? `/jobs?${queryString}` : '/jobs');
  };

  return (
    <>
      <Seo
        title="Staffing & Workforce Solutions"
        description="Centstone connects employers and job seekers across nine industries through contract, contract-to-direct, and direct hiring staffing solutions."
      />

      {/* 2. Hero — Charcoal (#141414) with Soft Red Glow, White Search Box & Red Highlights */}
      <section className="relative bg-[#141414] text-white border-b border-white/10 overflow-hidden lg:min-h-[640px] flex items-center">
        <AmbientBackground variant="navy" />
        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-[52fr_48fr] gap-10 lg:gap-16 items-center">
            <div>
              <p className="hero-enter hero-enter-1 inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#D6D6D6] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F2101C] shadow-[0_0_0_4px_rgba(242,16,28,0.22)]" aria-hidden="true" />
                Staffing &amp; Workforce Solutions
              </p>

              <h1 className="hero-enter hero-enter-2 font-display text-[42px] sm:text-[56px] lg:text-[76px] font-medium tracking-[-0.025em] leading-[1.02] text-white">
                <span className="block sm:whitespace-nowrap">The right people.</span>
                <span className="block sm:whitespace-nowrap">
                  The <span className="text-[#F2101C]">right roles.</span>
                </span>
              </h1>

              <p className="hero-enter hero-enter-3 mt-4 text-[16px] lg:text-[20px] text-[#D6D6D6] leading-[1.6] max-w-[46ch]">
                {company.home.hero.subtext}
              </p>

              {/* Job Search Section — White Box on Charcoal */}
              <form
                onSubmit={handleSearchSubmit}
                aria-label="Search open jobs"
                className="hero-enter hero-enter-4 mt-6 w-full bg-white border border-white/20 rounded-[6px] p-2 shadow-xl lg:h-16 flex items-center"
              >
                <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-2 items-stretch">
                  <div className="sm:col-span-5 relative flex items-center">
                    <label htmlFor="hero-keyword" className="sr-only">
                      Job title or keyword
                    </label>
                    <Search
                      className="w-4 h-4 text-[#555555] absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-keyword"
                      type="text"
                      value={keyword}
                      maxLength={MAX_SEARCH_LENGTH}
                      autoComplete="off"
                      onChange={(e) => setKeyword(e.target.value.slice(0, MAX_SEARCH_LENGTH))}
                      placeholder="Role or keyword"
                      className="w-full h-12 pl-10 pr-3 rounded-[6px] bg-[#F7F7F7] border border-transparent text-[15px] text-[#141414] placeholder:text-[#555555] focus:bg-white focus:border-[#F2101C] transition-colors duration-200"
                    />
                  </div>

                  <div className="sm:col-span-4 relative flex items-center">
                    <label htmlFor="hero-location" className="sr-only">
                      Location
                    </label>
                    <MapPin
                      className="w-4 h-4 text-[#555555] absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      id="hero-location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full h-12 pl-10 pr-3 rounded-[6px] bg-[#F7F7F7] border border-transparent text-[15px] text-[#141414] focus:bg-white focus:border-[#F2101C] transition-colors duration-200"
                    >
                      <option value="">Any location</option>
                      {locations.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-12 px-6 rounded-[6px] bg-[#F2101C] hover:bg-[#D00D17] hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.55)] active:scale-[0.98] text-white font-semibold text-[16px] transition-all duration-200 cursor-pointer whitespace-nowrap"
                    >
                      Search jobs
                    </button>
                  </div>
                </div>
              </form>

              <div className="hero-enter hero-enter-5 mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  to="/employers#enquiry"
                  className="inline-flex items-center justify-center gap-1.5 h-12 px-6 rounded-[6px] border border-white text-white hover:bg-white hover:text-[#141414] active:scale-[0.98] font-semibold text-[16px] transition-all duration-200"
                >
                  Hire talent
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="text-[15px] text-[#D6D6D6] hover:text-white underline decoration-white/35 underline-offset-4 hover:decoration-white transition-colors duration-200"
                >
                  Explore hiring models
                </Link>
              </div>

              {/* Industry Chips */}
              <div className="hero-enter hero-enter-5 mt-4 flex flex-wrap items-center gap-2">
                {[
                  { label: 'Healthcare', to: '/industries/healthcare' },
                  { label: 'IT', to: '/industries/information-technology' },
                  { label: 'Engineering', to: '/industries/engineering' },
                  { label: 'Finance', to: '/industries/finance' },
                ].map((chip) => (
                  <Link
                    key={chip.to}
                    to={chip.to}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[13px] font-medium text-white hover:bg-[#F2101C] hover:border-[#F2101C] transition-colors duration-200"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Column — Larger Square Photo with Offset Red Block & Floating Cards */}
            <div className="relative pr-4 pb-4">
              {/* Soft red glow behind the photo */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-[#F2101C]/20 blur-3xl pointer-events-none"
              />
              {/* Subtle soft white dot pattern only around the photo */}
              <div
                aria-hidden="true"
                className="absolute -top-6 -right-4 w-40 h-40 bg-[radial-gradient(rgba(255,255,255,0.22)_1.2px,transparent_1.2px)] [background-size:16px_16px] pointer-events-none"
              />
              {/* Offset Red Block (16px down and right) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 right-4 bottom-4 rounded-[6px] bg-[#F2101C]"
              />
              <div className="relative group rounded-[6px] overflow-hidden border border-white/15 bg-[#141414] aspect-square max-h-[500px] lg:aspect-auto lg:h-[520px] lg:max-h-[520px] w-full shadow-[var(--shadow-lift)]">
                <img
                  src={HERO_PHOTO.src}
                  alt={HERO_PHOTO.alt}
                  width={800}
                  height={800}
                  loading="eager"
                  fetchPriority="high"
                  className="hero-bg-settle w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Floating White Cards */}
              <div className="animate-float-card absolute top-5 -left-3 sm:-left-6 z-20 bg-white/95 backdrop-blur-xs border border-[#EAEAEA] rounded-[6px] px-4 py-2.5 shadow-[var(--shadow-lift)] flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F2101C] shrink-0" aria-hidden="true" />
                <span className="text-[14px] font-semibold text-[#141414] whitespace-nowrap">
                  9 industries
                </span>
              </div>

              <div className="animate-float-card-delayed absolute bottom-8 right-0 sm:-right-3 z-20 bg-white/95 backdrop-blur-xs border border-[#EAEAEA] rounded-[6px] px-4 py-2.5 shadow-[var(--shadow-lift)] flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#141414] shrink-0" aria-hidden="true" />
                <span className="text-[14px] font-semibold text-[#141414] whitespace-nowrap">
                  3 hiring models
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hiring / Looking for Work Panels — Light Warm Grey (#F4F2F0) */}
      <section className="bg-[#F4F2F0] py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {company.home.audienceCards.map((card, index) => {
              const isEmployer = index === 0;
              return (
                <Reveal key={card.id} delay={index * 80} className="h-full">
                  <article
                    className="group h-full rounded-[6px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between sm:min-h-[360px] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] bg-white text-[#252A32] border border-[#E5E1DC] shadow-[var(--shadow-soft)] hover:border-[#141414]/25"
                  >
                    <div>
                      <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-4">
                        {card.eyebrow}
                      </p>
                      <h2 className="font-display text-[24px] font-medium tracking-[-0.02em] leading-[1.15] text-navy-900 mb-4">
                        {card.title}
                      </h2>
                      <p className="text-[16px] lg:text-[17px] text-muted leading-[1.6] max-w-[40ch] mb-8">
                        {card.description}
                      </p>

                      <ul className="space-y-3.5 mb-10">
                        {card.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-[16px] lg:text-[17px] leading-relaxed"
                          >
                            <Check
                              className="w-4 h-4 shrink-0 mt-1 text-accent"
                              aria-hidden="true"
                            />
                            <span className="text-[#252A32]">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={card.ctaTo}
                      className={`group/cta inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] text-[16px] font-semibold active:scale-[0.98] transition-all duration-200 w-fit ${
                        isEmployer
                          ? 'bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(227,24,43,0.45)] text-white'
                          : 'bg-navy-900 hover:bg-navy-800 hover:shadow-[var(--shadow-soft)] text-white'
                      }`}
                    >
                      {card.ctaLabel}
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-1" aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Services — White Section */}
      <section className="bg-white border-y border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-[600px]">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-3">
                  Hiring Models
                </p>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-navy-900">
                  Three ways to build your team
                </h2>
              </div>
              <Link
                to="/services"
                className="group inline-flex items-center gap-1.5 text-[16px] font-semibold text-navy-900 hover:text-accent transition-colors duration-200 shrink-0"
              >
                Compare all services
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="border-t border-border-strong">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 60}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group relative block border-b border-border-strong py-7 lg:py-8 px-4 -mx-4 rounded-[6px] hover:bg-[#F7F7F7] hover:shadow-[var(--shadow-soft)] transition-all duration-200 before:absolute before:left-0 before:top-4 before:bottom-4 before:w-[3px] before:rounded-full before:bg-accent before:scale-y-0 group-hover:before:scale-y-100 hover:before:scale-y-100 before:transition-transform before:duration-200"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center">
                    <span className="md:col-span-2 font-display text-[28px] lg:text-[34px] text-navy-900/35 group-hover:text-accent transition-colors duration-200 leading-none">
                      0{index + 1}
                    </span>

                    <div className="md:col-span-4">
                      <h3 className="font-display text-[24px] font-medium text-navy-900 leading-tight">
                        {service.name}
                      </h3>
                      <p className="mt-1.5 text-[16px] lg:text-[17px] text-muted">
                        {service.summary}
                      </p>
                    </div>

                    <div className="md:col-span-5">
                      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted mb-1">
                        Best for
                      </p>
                      <p className="text-[16px] lg:text-[17px] text-[#252A32] font-medium">
                        {service.bestFor}
                      </p>
                      <p className="mt-2 text-[14px] text-muted opacity-90 md:opacity-75 md:group-hover:opacity-100 md:group-hover:translate-x-1 transition-all duration-200">
                        {service.benefits.join(' · ')}
                      </p>
                    </div>

                    <div className="md:col-span-1 flex md:justify-end">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-border bg-white text-navy-900 group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-200">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Facts & Figures — Navy Background (#172B45) */}
      <FactsAndFigures />

      {/* 6. Industries — Light Warm Grey (#F4F2F0) */}
      <section className="bg-[#F4F2F0] py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-[600px]">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-3">
                  Sector Coverage
                </p>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-navy-900">
                  Industries we serve
                </h2>
              </div>
              <Link
                to="/industries"
                className="group inline-flex items-center gap-1.5 text-[16px] font-semibold text-navy-900 hover:text-accent transition-colors duration-200 shrink-0"
              >
                Explore all nine sectors
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
            {industries.map((industry, index) => {
              const photo = INDUSTRY_PHOTOS[industry.slug];
              const isLarge = index < 2;
              const colSpanClass = isLarge
                ? 'lg:col-span-6'
                : index < 5
                  ? 'lg:col-span-4'
                  : index === 8
                    ? 'sm:col-span-2 lg:col-span-3'
                    : 'lg:col-span-3';
              const heightClass = isLarge
                ? 'aspect-[4/3] lg:aspect-auto lg:h-[420px]'
                : 'aspect-[4/3] lg:aspect-auto lg:h-[260px]';

              return (
                <Reveal key={industry.slug} delay={(index % 3) * 60} className={colSpanClass}>
                  <Link
                    to={`/industries/${industry.slug}`}
                    className={`group relative block ${heightClass} rounded-[6px] overflow-hidden bg-navy-900 shadow-[var(--shadow-soft)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] transition-all duration-300`}
                  >
                    {photo && (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={800}
                        height={600}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/40 to-transparent group-hover:from-navy-950/95 group-hover:via-navy-900/50 transition-colors duration-200"
                      aria-hidden="true"
                    />
                    <div className="relative h-full p-6 flex flex-col justify-end text-white">
                      <h3 className="font-display text-[24px] font-medium leading-tight tracking-[-0.015em]">
                        {industry.name}
                      </h3>
                      <p className="mt-1.5 text-[15px] text-white/85 leading-snug line-clamp-2 max-w-[30ch]">
                        {industry.shortDescription}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-white group-hover:text-accent-soft transition-colors duration-200">
                        View roles
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Latest Jobs — White Section */}
      <section className="bg-white border-y border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-[600px]">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-3">
                  Open Roles
                </p>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-navy-900">
                  Latest opportunities
                </h2>
              </div>
              <Link
                to="/jobs"
                className="group inline-flex items-center gap-1.5 text-[16px] font-semibold text-navy-900 hover:text-accent transition-colors duration-200 shrink-0"
              >
                View all jobs
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>

            <div className="bg-white border border-border rounded-[6px] overflow-hidden shadow-[var(--shadow-soft)]">
              <ul className="divide-y divide-border">
                {latestJobs.map((job) => (
                  <li key={job.id}>
                    <Link
                      to={`/jobs/${job.id}`}
                      className="group relative flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-5 py-4 sm:px-6 sm:py-4 bg-white hover:bg-surface/70 transition-all duration-200 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-accent before:scale-y-0 hover:before:scale-y-100 before:transition-transform before:duration-200"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">
                            {job.industry}
                          </span>
                        </div>
                        <h3 className="font-display text-[24px] lg:text-[26px] font-medium text-navy-900 group-hover:text-accent transition-colors duration-200 leading-snug">
                          {job.title}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[14px] text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {job.type}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            {job.experience}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-navy-900 group-hover:text-accent transition-colors duration-200 shrink-0">
                        View role
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. How It Works — Navy Section (#172B45) */}
      <section className="relative overflow-hidden bg-navy-900 bg-grid-navy text-white py-14 lg:py-[120px]">
        <AmbientBackground variant="navy" />
        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="max-w-[600px] mb-12 lg:mb-14">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-white/75 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                Process
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12]">
                How it works
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {company.home.howItWorks.map((item) => (
                <li key={item.step} className="pt-4 border-t border-white/20 hover:border-accent transition-colors duration-200">
                  <span className="font-display text-[26px] text-white/45 leading-none block mb-3">
                    {item.step}
                  </span>
                  <h3 className="font-display text-[24px] font-medium text-white leading-snug mb-2">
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

      {/* 9. Call to Action — Logo Red (#F2101C) */}
      <section className="relative overflow-hidden bg-[#F2101C] text-white py-14 lg:py-16">
        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-[600px]">
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.08] text-white">
                  Ready to start?
                </h2>
                <p className="mt-4 text-[16px] lg:text-[17px] text-white/90 leading-[1.6]">
                  Share a hiring need with our team or browse open roles to take your next step.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to="/employers#enquiry"
                  className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] bg-white hover:bg-[#F4F2F0] hover:shadow-[var(--shadow-lift)] active:scale-[0.98] text-[#141414] font-semibold text-[16px] transition-all duration-200"
                >
                  Hire talent
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  to="/jobs"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-[6px] border border-white text-white hover:bg-white hover:text-[#141414] active:scale-[0.98] font-semibold text-[16px] transition-all duration-200"
                >
                  Find jobs
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Our Clients — Light Warm Grey (#F4F2F0) Directly Above Footer */}
      <section className="bg-[#F4F2F0] border-t border-[#E5E1DC] py-14 lg:py-16 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-1.5">
                  Our Clients
                </p>
                <p className="text-[16px] lg:text-[17px] text-muted">
                  Organisations listed as clients on centstone.com.
                </p>
              </div>
              <Link
                to="/our-clients"
                className="group inline-flex items-center gap-1.5 text-[16px] font-semibold text-navy-900 hover:text-accent transition-colors duration-200 shrink-0"
              >
                View all clients
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="marquee-wrapper relative w-full overflow-hidden py-2">
          <div className="marquee-track gap-4 px-4">
            {clients.map((client) => (
              <div
                key={`marquee-a-${client.name}`}
                className="bg-white border border-[#E5E1DC] rounded-[6px] px-5 py-3.5 flex items-center gap-3 shrink-0 shadow-xs hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
              >
                <ClientLogo client={client} size="sm" />
                <span className="text-[14px] font-semibold text-navy-900 whitespace-nowrap">
                  {client.name}
                </span>
              </div>
            ))}
            {clients.map((client) => (
              <div
                key={`marquee-b-${client.name}`}
                aria-hidden="true"
                className="motion-reduce:hidden bg-surface border border-border rounded-[6px] px-5 py-3.5 flex items-center gap-3 shrink-0 shadow-xs hover:bg-white hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
              >
                <ClientLogo client={client} size="sm" />
                <span className="text-[14px] font-semibold text-navy-900 whitespace-nowrap">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
