import { Link } from 'react-router-dom';
import { ArrowLeft, Briefcase } from 'lucide-react';
import Seo from '../components/Seo.jsx';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you requested on Centstone could not be found. Return to the home page, explore our staffing services, or browse current open job listings."
      />
      <section className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px] text-center">
        <p className="text-[13px] font-bold uppercase tracking-widest text-accent mb-3">
          404
        </p>
        <h1 className="font-display text-[42px] lg:text-[76px] leading-[1.02] font-medium tracking-[-0.02em] text-ink-950 mb-4">
          Page not found
        </h1>
        <p className="text-[16px] lg:text-[17px] text-muted max-w-md mx-auto leading-relaxed mb-8">
          The page you are looking for does not exist or may have moved. Head back home or browse open jobs.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] bg-ink-950 text-white text-[16px] font-semibold hover:bg-ink-800 active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Go to Home
          </Link>
          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[6px] border border-border bg-white text-ink-950 text-[16px] font-semibold hover:bg-surface active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
          >
            <Briefcase className="w-4 h-4" aria-hidden="true" />
            Browse Jobs
          </Link>
        </div>
      </section>
    </>
  );
}
