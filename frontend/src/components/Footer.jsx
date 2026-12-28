import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Linkedin, Mail, Phone } from 'lucide-react';
import company from '@/data/company.json';
import Logo from './Logo.jsx';

const COMPANY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/employers', label: 'Employers' },
  { to: '/jobs', label: 'Job Seekers' },
  { to: '/our-clients', label: 'Our Clients' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

const SERVICE_LINKS = [
  { to: '/services/contract-hiring', label: 'Contract Hiring' },
  { to: '/services/contract-to-direct', label: 'Contract-to-Direct' },
  { to: '/services/direct-hiring', label: 'Direct Hiring' },
  { to: '/services', label: 'All services' },
];

const INDUSTRY_LINKS = [
  { to: '/industries/healthcare', label: 'Healthcare' },
  { to: '/industries/information-technology', label: 'Information Technology' },
  { to: '/industries/pharma-scientific', label: 'Pharma & Scientific' },
  { to: '/industries/engineering', label: 'Engineering' },
  { to: '/industries/finance', label: 'Finance' },
  { to: '/industries', label: 'All industries' },
];

const OFFICES = [
  {
    id: 'nj',
    title: 'New Jersey (HQ)',
    line1: (
      <>
        3400 State Route 35, <span className="whitespace-nowrap">Suite 9B</span>
      </>
    ),
    line2: 'Hazlet, NJ 07730',
  },
  {
    id: 'ny',
    title: 'New York',
    line1: (
      <>
        211 East 43rd Street, <span className="whitespace-nowrap">FL 7-100</span>
      </>
    ),
    line2: 'New York, NY 10017',
  },
  {
    id: 'va',
    title: 'Virginia',
    line1: (
      <>
        4445 Corporation Ln, <span className="whitespace-nowrap">Ste 264</span>
      </>
    ),
    line2: 'Virginia Beach, VA 23462',
  },
  {
    id: 'de',
    title: 'Delaware',
    line1: '16192 Coastal Hwy',
    line2: 'Lewes, DE 19958',
  },
  {
    id: 'in',
    title: 'India',
    line1: 'Hyderabad',
    line2: 'Telangana 500003',
  },
];

const FOOTER_LINK_CLASS =
  'inline-block py-0.5 text-[15px] text-white/75 hover:text-white hover:underline decoration-[#F2101C] decoration-2 underline-offset-4 transition-colors';

const HEADING_CLASS =
  'font-sans text-[13px] font-semibold uppercase tracking-[0.1em] text-white';

function FooterNavColumn({ id, title, links, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/15 pb-4 md:border-b-0 md:pb-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`footer-section-${id}`}
        className="md:hidden w-full flex items-center justify-between py-1 text-left"
      >
        <span className={HEADING_CLASS}>{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-white/75 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <h2 className={`hidden md:block mb-4 ${HEADING_CLASS}`}>{title}</h2>

      <ul
        id={`footer-section-${id}`}
        className={`${isOpen ? 'block mt-3' : 'hidden'} md:block space-y-2.5`}
      >
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className={FOOTER_LINK_CLASS}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <footer className="bg-[#141414] text-white border-t border-white/15">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-16">
        {/* Top CTA Strip */}
        <div className="pb-10 border-b border-white/15 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="font-display text-[22px] sm:text-[26px] font-semibold tracking-tight text-white leading-snug">
            Ready to build your team or find your next role?
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/employers#enquiry"
              className="inline-flex items-center justify-center h-12 px-6 text-[16px] font-semibold rounded-[6px] bg-[#F2101C] text-white hover:bg-[#D00D17] active:scale-[0.98] transition-all duration-200"
            >
              Hire talent
            </Link>
            <Link
              to="/jobs"
              className="inline-flex items-center justify-center h-12 px-6 text-[16px] font-semibold rounded-[6px] border border-white/25 text-white hover:border-white/60 hover:bg-white/10 active:scale-[0.98] transition-all duration-200"
            >
              Find jobs
            </Link>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-y-6 md:gap-x-10 md:gap-y-10 lg:gap-8">
          {/* Column 1 — Brand & Contact */}
          <div className="flex flex-col items-start pb-4 md:pb-0">
            <Logo variant="white" />
            <p className="mt-4 text-[15px] text-white/75 leading-relaxed max-w-xs">
              Connecting employers and job seekers through contract, contract-to-direct and direct hiring.
            </p>
            <div className="mt-5 flex flex-col items-start gap-2.5">
              <a href={company.contact.phoneHref} className={`inline-flex items-center gap-2.5 ${FOOTER_LINK_CLASS}`}>
                <Phone className="w-4 h-4 text-[#F2101C] shrink-0" aria-hidden="true" />
                <span>{company.contact.phone}</span>
              </a>
              <a href={`mailto:${company.contact.email}`} className={`inline-flex items-center gap-2.5 ${FOOTER_LINK_CLASS}`}>
                <Mail className="w-4 h-4 text-[#F2101C] shrink-0" aria-hidden="true" />
                <span>{company.contact.email}</span>
              </a>
              <a
                href={company.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 ${FOOTER_LINK_CLASS}`}
              >
                <Linkedin className="w-4 h-4 text-[#F2101C] shrink-0" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Column 2 — Company */}
          <FooterNavColumn
            id="company"
            title="Company"
            links={COMPANY_LINKS}
            isOpen={!!openSections.company}
            onToggle={() => toggleSection('company')}
          />

          {/* Column 3 — Services */}
          <FooterNavColumn
            id="services"
            title="Services"
            links={SERVICE_LINKS}
            isOpen={!!openSections.services}
            onToggle={() => toggleSection('services')}
          />

          {/* Column 4 — Industries */}
          <FooterNavColumn
            id="industries"
            title="Industries"
            links={INDUSTRY_LINKS}
            isOpen={!!openSections.industries}
            onToggle={() => toggleSection('industries')}
          />
        </div>

        {/* Offices Row */}
        <div className="mt-10 pt-10 border-t border-white/15">
          <h2 className={`mb-5 ${HEADING_CLASS}`}>Offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-y-6 md:gap-x-8 lg:gap-0 lg:divide-x lg:divide-white/15">
            {OFFICES.map((office, index) => (
              <div
                key={office.id}
                className={`lg:px-5 ${index === 0 ? 'lg:pl-0' : ''} ${
                  index === OFFICES.length - 1 ? 'lg:pr-0' : ''
                }`}
              >
                <p className="text-[14px] font-semibold text-white mb-1.5">
                  {office.title}
                </p>
                <address className="not-italic text-[14px] text-white/75 leading-relaxed">
                  <span className="block">{office.line1}</span>
                  <span className="block">{office.line2}</span>
                </address>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[14px] text-white/75">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="text-white font-medium">&copy; 2026 Centstone</span>
            <span className="text-white/35" aria-hidden="true">|</span>
            <span>Concept redesign, not the official site</span>
          </div>
          <div className="flex items-center gap-x-4">
            <Link to="/privacy" className={FOOTER_LINK_CLASS}>
              Privacy
            </Link>
            <span className="text-white/35" aria-hidden="true">|</span>
            <Link to="/terms" className={FOOTER_LINK_CLASS}>
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
