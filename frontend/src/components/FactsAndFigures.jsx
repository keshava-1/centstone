import { useEffect, useRef, useState } from 'react';
import stats from '@data/stats.json';
import AmbientBackground from './AmbientBackground.jsx';

const DURATION_MS = 1400;

function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function FactsAndFigures() {
  const sectionRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  const [counts, setCounts] = useState(() =>
    prefersReducedMotion() ? stats.map((item) => item.value) : stats.map(() => 0)
  );

  useEffect(() => {
    if (prefersReducedMotion()) {
      setCounts(stats.map((item) => item.value));
      return undefined;
    }

    const node = sectionRef.current;
    if (!node || hasAnimatedRef.current) return undefined;

    let frameId = 0;

    const startCountUp = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(stats.map((item) => Math.round(item.value * eased)));

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          setCounts(stats.map((item) => item.value));
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startCountUp();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="facts-and-figures-heading"
      className="relative overflow-hidden bg-[#F2101C] text-white py-12 sm:py-14 lg:py-24"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-14">
          <h2
            id="facts-and-figures-heading"
            className="font-display text-[32px] lg:text-[40px] font-medium tracking-[-0.02em] leading-[1.12] text-white"
          >
            Facts &amp; Figures
          </h2>
          <div className="mt-4 flex flex-col items-center gap-2" aria-hidden="true">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
            </div>
            <span className="w-12 h-[3px] rounded-full bg-white/90" />
          </div>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((item, index) => {
            const finalText = `${item.value}${item.suffix ?? ''}`;
            const animatedText = `${counts[index] ?? 0}${item.suffix ?? ''}`;

            return (
              <div
                key={item.label}
                className="group rounded-xl px-4 py-8 sm:px-6 sm:py-10 text-center border border-white/25 bg-black/15 hover:bg-black/25 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] transition-all duration-300"
              >
                <dt className="sr-only">{item.label}</dt>
                <dd className="m-0">
                  <span className="sr-only">{finalText}</span>
                  <span
                    aria-hidden="true"
                    className="block font-display text-[40px] sm:text-[48px] lg:text-[54px] font-bold leading-none tracking-[-0.02em] tabular-nums text-white"
                  >
                    {animatedText}
                  </span>
                </dd>
                <dd
                  aria-hidden="true"
                  className="mt-3 text-[15px] sm:text-[16px] font-semibold leading-snug text-white/95"
                >
                  {item.label}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
