import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import AmbientBackground from './AmbientBackground.jsx';

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  image,
  children,
}) {
  return (
    <section className="relative bg-ink-950 bg-grid-navy text-white border-b border-ink-800 overflow-hidden min-h-[240px] sm:min-h-[300px] lg:min-h-[360px] flex items-center">
      {image && (
        <>
          <img
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/60 to-ink-950/25"
            aria-hidden="true"
          />
        </>
      )}
      <AmbientBackground variant="navy" showBubbles={false} />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/85">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    {index > 0 && (
                      <ChevronRight className="w-3.5 h-3.5 text-white/55" aria-hidden="true" />
                    )}
                    {crumb.to && !isLast ? (
                      <Link
                        to={crumb.to}
                        className="hover:text-white transition-colors duration-200"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className={isLast ? 'text-white font-semibold' : ''}>
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p className="hero-enter hero-enter-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(242,16,28,0.28)]" aria-hidden="true" />
            {eyebrow}
          </p>
        )}

        <h1 className="hero-enter hero-enter-2 font-display text-[36px] sm:text-[46px] lg:text-[56px] font-medium tracking-[-0.02em] leading-[1.06] max-w-2xl drop-shadow-[0_2px_12px_rgba(6,6,6,0.45)]">
          {title}
        </h1>

        {description && (
          <p className="hero-enter hero-enter-3 mt-4 text-[17px] text-white/90 leading-[1.6] max-w-xl drop-shadow-[0_1px_8px_rgba(6,6,6,0.45)]">
            {description}
          </p>
        )}

        {children && <div className="hero-enter hero-enter-4 mt-7">{children}</div>}
      </div>
    </section>
  );
}
