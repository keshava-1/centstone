import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, CheckCircle2, Clock, MapPin } from 'lucide-react';
import jobs from '@data/jobs.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import JobApplicationForm from '../components/forms/JobApplicationForm.jsx';

function buildJobMetaDescription(job) {
  const base = `${job.type} ${job.title} in ${job.location} (${job.industry}). ${job.summary}`;
  if (base.length >= 140 && base.length <= 160) return base;
  if (base.length < 140) {
    const withCta = `${base} Apply online with Centstone.`;
    if (withCta.length <= 160) return withCta.length >= 140 ? withCta : `${withCta} Explore requirements and submit your resume.`.slice(0, 159).trimEnd() + '.';
  }
  const trimmed = base.slice(0, 157);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${lastSpace > 135 ? trimmed.slice(0, lastSpace) : trimmed}...`;
}

export default function JobDetailPage() {
  const { id } = useParams();
  const job = jobs.find((item) => item.id === id);

  if (!job) {
    return (
      <>
        <Seo
          title="Job Not Found"
          description="The requested job listing could not be found."
        />
        <section className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent mb-2">
            Role Unavailable
          </p>
          <h1 className="font-display text-[32px] lg:text-[40px] font-medium text-ink-950 mb-3">
            Job listing not found
          </h1>
          <p className="text-muted mb-8">
            This job may have been filled or moved. Browse all currently listed openings below.
          </p>
          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-ink-950 text-white text-sm font-semibold hover:bg-ink-800 active:scale-[0.98] transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to all jobs
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo
        title={job.title}
        description={buildJobMetaDescription(job)}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Job Seekers', to: '/jobs' },
          { label: job.title },
        ]}
      />

      <PageHeader
        eyebrow={job.industry}
        title={job.title}
        description={job.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Job Seekers', to: '/jobs' },
          { label: job.title },
        ]}
        image={INDUSTRY_PHOTOS[job.industrySlug]}
      >
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 text-ink-100">
            <MapPin className="w-4 h-4 text-accent-soft" aria-hidden="true" />
            {job.location}
          </span>
          <span className="inline-flex items-center gap-1.5 text-ink-100">
            <Briefcase className="w-4 h-4 text-accent-soft" aria-hidden="true" />
            {job.type}
          </span>
          <span className="inline-flex items-center gap-1.5 text-ink-100">
            <Clock className="w-4 h-4 text-accent-soft" aria-hidden="true" />
            {job.experience}
          </span>
        </div>
      </PageHeader>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Job Description Column */}
          <div className="lg:col-span-7 space-y-10">
            <Reveal>
              <div>
                <Link
                  to="/jobs"
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent hover:text-accent-hover mb-6 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to all jobs
                </Link>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium text-ink-950 mb-3">Role overview</h2>
                <p className="text-[16px] lg:text-[17px] text-ink-800 leading-relaxed">{job.description}</p>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium text-ink-950 mb-4">Responsibilities</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[16px] lg:text-[17px] text-ink-800 leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div>
                <h2 className="font-display text-[32px] lg:text-[48px] font-medium text-ink-950 mb-4">Requirements</h2>
                <ul className="space-y-3">
                  {job.requirements.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[16px] lg:text-[17px] text-ink-800 leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="bg-surface border border-border rounded-[6px] p-6">
              <p className="text-sm text-muted">
                Interested in similar opportunities? Explore our{' '}
                <Link
                  to={`/industries/${job.industrySlug}`}
                  className="font-semibold text-accent hover:underline"
                >
                  {job.industry} industry page
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Application Column */}
          <aside id="apply" className="lg:col-span-5 scroll-mt-24">
            <div className="lg:sticky lg:top-24">
              <JobApplicationForm jobId={job.id} jobTitle={job.title} />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
