import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';

const NAV_LINKS = [
  { to: '/employers', label: 'Employers' },
  { to: '/jobs', label: 'Job Seekers' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const navLinkClass = ({ isActive }) =>
    `relative whitespace-nowrap text-[15px] font-medium transition-colors duration-200 px-1 py-2 after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-[2px] after:bg-accent after:rounded-full after:origin-left after:transition-transform after:duration-200 ${
      isActive
        ? 'text-ink-950 after:scale-x-100'
        : 'text-muted hover:text-ink-950 after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white border-b border-[#EAEAEA] transition-all duration-200 ${
          scrolled ? 'shadow-[var(--shadow-header)]' : ''
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-ink-950 focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-200 ${
              scrolled ? 'h-[72px]' : 'h-[84px]'
            }`}
          >
            <Logo variant="dark" />

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden min-[1100px]:flex items-center gap-6">
              {NAV_LINKS.map((item) => (
                <NavLink key={item.to} to={item.to} className={navLinkClass}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden min-[1100px]:flex items-center gap-3 shrink-0">
              <Link
                to="/employers#enquiry"
                className="inline-flex items-center justify-center whitespace-nowrap px-4 py-2 text-[14px] font-semibold rounded-lg bg-accent text-white hover:bg-accent-hover active:scale-[0.98] transition-all duration-200"
              >
                Hire talent
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="min-[1100px]:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-ink-950 hover:bg-ink-950/5 border border-border active:scale-[0.98] transition-all duration-200 cursor-pointer"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 min-[1100px]:hidden bg-white text-navy-900 flex flex-col"
        >
          <div className="flex items-center justify-between px-5 h-[76px] border-b border-border shrink-0">
            <Logo variant="dark" />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-border text-navy-900 hover:bg-surface active:scale-[0.98] transition-all duration-200 cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6 flex flex-col justify-between">
            <ul className="divide-y divide-border">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 px-2 font-sans text-[18px] transition-colors duration-200 ${
                        isActive ? 'font-semibold text-accent' : 'font-medium text-navy-900 hover:text-accent'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="w-2.5 h-2.5 rounded-full bg-accent" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="w-4 h-4 text-muted" aria-hidden="true" />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="pt-8 pb-4 grid grid-cols-1 gap-3">
              <Link
                to="/employers#enquiry"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-accent hover:bg-accent-hover active:scale-[0.98] text-white font-semibold text-base transition-all duration-200"
              >
                Hire talent
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/jobs"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-navy-900/25 text-navy-900 hover:bg-surface active:scale-[0.98] font-semibold text-base transition-all duration-200"
              >
                Find jobs
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
