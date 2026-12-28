import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Clock, MapPin } from 'lucide-react';

export default function JobCard({ job }) {
  return (
    <article className="group h-full bg-white border border-border rounded-[6px] p-5 hover:border-accent/40 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200 flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <span className="text-[13px] font-semibold uppercase tracking-wide text-accent">
          {job.industry}
        </span>
      </div>

      <h3 className="font-display text-[24px] font-medium text-ink-950 group-hover:text-accent transition-colors leading-snug mb-2">
        <Link to={`/jobs/${job.id}`} className="focus:outline-none">
          {job.title}
        </Link>
      </h3>

      <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed mb-4 line-clamp-2">
        {job.summary}
      </p>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[13px] text-ink-800 mt-auto pt-3.5 border-t border-border">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-muted shrink-0" aria-hidden="true" />
          <dt className="sr-only">Location</dt>
          <dd className="truncate">{job.location}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <Briefcase className="w-3.5 h-3.5 text-muted shrink-0" aria-hidden="true" />
          <dt className="sr-only">Type</dt>
          <dd className="truncate">{job.type}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-muted shrink-0" aria-hidden="true" />
          <dt className="sr-only">Experience</dt>
          <dd className="truncate">{job.experience}</dd>
        </div>
      </dl>

      <div className="mt-4">
        <Link
          to={`/jobs/${job.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
        >
          View and apply
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
