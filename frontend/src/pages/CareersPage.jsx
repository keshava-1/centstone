import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, ChevronDown, MapPin } from 'lucide-react';
import { HERO_PHOTO } from '@/data/industryPhotos.js';
import careerOpenings from '@data/careers.json';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import CareersApplicationForm from '../components/forms/CareersApplicationForm.jsx';

const WHY_WORK_HERE = [
  {
    title: 'Meaningful work',
    description: 'Help employers build dependable teams and help candidates take their next career step.',
  },
  {
    title: 'Learn the staffing business',
    description: 'Build practical skills across recruiting, sourcing, candidate screening, and account management.',
  },
  {
    title: 'Work with teams across industries',
    description: 'Support hiring across healthcare, technology, engineering, finance, aerospace, manufacturing, and public-sector teams.',
  },
];

const ROLE_HIGHLIGHTS = {
  'internal-recruiter': 'Find, screen and support candidates. Needs clear communication and follow-through.',
  'internal-account-manager': 'Understand client needs and keep hiring on track. Needs relationship and planning skills.',
  'internal-sourcing-specialist': 'Search for and shortlist candidates. Needs research and attention to detail.',
};

const HIRING_STEPS = [
  {
    step: '01',
    title: 'Apply',
    description: 'Choose an internal opening and submit your resume and details.',
  },
  {
    step: '02',
    title: 'Phone screen',
    description: 'A short introductory call to discuss your background and interest.',
  },
  {
    step: '03',
    title: 'Interview',
    description: 'Meet with the hiring team to talk through role expectations and workflow.',
  },
  {
    step: '04',
    title: 'Decision',
    description: 'Clear follow-up and next steps after your final conversation.',
  },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState('');
  const [expandedId, setExpandedId] = useState('');

  const handleSelectRole = (title) => {
    setSelectedRole(title);
    const applySection = document.getElementById('apply');
    if (applySection) {
      applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleDetails = (id) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      <Seo
        title="Careers — Build Your Career at Centstone"
        description="Help employers build teams and help people find work. Explore internal roles at Centstone."
      />

      {/* 1. Hero */}
      <PageHeader
        eyebrow="Internal Careers at Centstone"
        title="Build your career at Centstone"
        description="Help employers build teams and help people find work."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Careers' },
        ]}
        image={HERO_PHOTO}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href="#apply"
            className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(227,24,43,0.45)] active:scale-[0.98] text-white font-semibold text-sm transition-all duration-200 w-fit"
          >
            Apply to join Centstone
          </a>
          <Link
            to="/jobs"
            className="group inline-flex items-center gap-1.5 text-sm text-white/85 hover:text-white underline decoration-white/35 underline-offset-4 transition-colors w-fit"
          >
            <span>Looking for a job with our clients? Go to Job Seekers</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </PageHeader>

      {/* 2. Why work here */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-20">
        <Reveal>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              Why Work Here
            </p>
            <h2 className="font-display text-[30px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
              Life on the Centstone team
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_WORK_HERE.map((item, index) => (
            <Reveal key={item.title} delay={index * 60} className="h-full">
              <div className="h-full bg-white border border-border rounded-xl p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200">
                <CheckCircle2 className="w-5 h-5 text-accent mb-3" aria-hidden="true" />
                <h3 className="font-display text-xl font-medium text-ink-950 mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Open internal roles with expandable details */}
      <section className="bg-surface border-y border-border py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Internal Openings
              </p>
              <h2 className="font-display text-[30px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                Open roles at Centstone
              </h2>
            </div>
          </Reveal>

          <div className="space-y-5">
            {careerOpenings.map((opening, index) => {
              const isExpanded = expandedId === opening.id;
              const highlight = ROLE_HIGHLIGHTS[opening.id] || opening.summary;

              return (
                <Reveal key={opening.id} delay={index * 60}>
                  <article className="bg-white border border-border rounded-xl p-6 sm:p-8 hover:shadow-[var(--shadow-soft)] transition-all duration-200">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                            {opening.department}
                          </span>
                          {opening.sample && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-surface text-ink-800 border border-border">
                              Sample
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-2xl font-medium text-ink-950">{opening.title}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-muted mt-2">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            {opening.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                            {opening.type}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleDetails(opening.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`role-details-${opening.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-border text-ink-950 text-sm font-semibold hover:bg-surface active:scale-[0.98] transition-all duration-200 cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide details' : 'Role details'}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectRole(opening.title)}
                          className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-hover active:scale-[0.98] transition-all duration-200 cursor-pointer"
                        >
                          Apply now
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-ink-800 leading-relaxed">
                      {highlight}
                    </p>

                    {isExpanded && (
                      <div
                        id={`role-details-${opening.id}`}
                        className="mt-6 pt-6 border-t border-border space-y-6"
                      >
                        <p className="text-sm text-muted leading-relaxed">{opening.summary}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-sm font-bold text-ink-950 mb-3">Responsibilities</h4>
                            <ul className="space-y-2 text-sm text-muted">
                              {opening.responsibilities.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-ink-950 mb-3">Requirements</h4>
                            <ul className="space-y-2 text-sm text-muted">
                              {opening.requirements.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Hiring steps */}
      <section className="bg-navy-900 bg-grid-navy text-white py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/75 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                Hiring Process
              </p>
              <h2 className="font-display text-[30px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.12]">
                Hiring steps
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {HIRING_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="pt-6 border-t border-white/20 hover:border-accent transition-colors duration-200"
                >
                  <span className="font-display text-[24px] text-white/45 leading-none block mb-3">
                    {item.step}
                  </span>
                  <h3 className="font-display text-xl font-medium text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-navy-100/80 leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 5. Application Form Section */}
      <section id="apply" className="bg-surface border-t border-border py-14 lg:py-20 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Internal Application
              </p>
              <h2 className="font-display text-[30px] sm:text-[34px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950 mb-2">
                Apply to join Centstone
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Select one of our internal openings and submit your details, LinkedIn profile, and resume.
              </p>
            </div>
            <CareersApplicationForm selectedRole={selectedRole} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
