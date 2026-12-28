import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import company from '@/data/company.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import EmployerEnquiryForm from '../components/forms/EmployerEnquiryForm.jsx';

export default function EmployersPage() {
  return (
    <>
      <Seo
        title="Employers — Hire Talent"
        description="Partner with Centstone to hire vetted contract, contract-to-direct, and permanent talent across nine specialized industries. Submit a hiring enquiry."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Employers' },
        ]}
      />

      <PageHeader
        eyebrow="For Employers"
        title={company.employers.headline}
        description={company.employers.subtext}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Employers' },
        ]}
        image={INDUSTRY_PHOTOS['executive-staffing']}
      >
        <a
          href="#enquiry"
          className="inline-flex items-center justify-center h-12 px-6 rounded-[6px] bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] text-white font-semibold text-[16px] transition-all duration-200"
        >
          Submit a hiring requirement
        </a>
      </PageHeader>

      {/* What You Get */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <Reveal>
          <div className="max-w-2xl mb-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              What You Get
            </p>
            <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
              Practical support at every step
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {company.employers.whatYouGet.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 60} className="h-full">
              <div className="h-full bg-white border border-border rounded-[6px] p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] hover:border-ink-950/20 transition-all duration-200">
                <CheckCircle2 className="w-5 h-5 text-accent mb-3" aria-hidden="true" />
                <h3 className="font-display text-[24px] font-medium text-ink-950 mb-2">{item.title}</h3>
                <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Hiring Model Comparison Table */}
      <section className="bg-surface border-y border-border py-14 lg:py-[120px]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Compare Models
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
                Hiring model comparison
              </h2>
            </div>

            <div className="bg-white border border-border rounded-[6px] overflow-x-auto shadow-[var(--shadow-soft)]">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-ink-950 text-white text-[13px] uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Model</th>
                    <th className="py-4 px-6 font-semibold">Best for</th>
                    <th className="py-4 px-6 font-semibold">Commitment</th>
                    <th className="py-4 px-6 font-semibold">When to choose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {company.employers.hiringComparison.map((row) => (
                    <tr key={row.slug} className="hover:bg-surface transition-colors">
                      <td className="py-4 px-6 font-bold text-ink-950">
                        <Link
                          to={`/services/${row.slug}`}
                          className="text-accent hover:underline"
                        >
                          {row.model}
                        </Link>
                      </td>
                      <td className="py-4 px-6 text-ink-800">{row.bestFor}</td>
                      <td className="py-4 px-6 text-ink-800">{row.commitment}</td>
                      <td className="py-4 px-6 text-muted leading-relaxed">{row.whenToChoose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <Reveal>
          <div className="max-w-2xl mb-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
              How We Work
            </p>
            <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950">
              Four-step hiring process
            </h2>
          </div>
        </Reveal>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {company.home.howItWorks.map((item, index) => (
            <Reveal key={item.step} delay={index * 60} className="h-full">
              <li className="h-full bg-surface border border-border rounded-[6px] p-5 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition-all duration-200">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] bg-ink-950 text-white text-[13px] font-bold mb-3">
                  {item.step}
                </span>
                <h3 className="font-display text-[24px] font-medium text-ink-950 mb-2">{item.title}</h3>
                <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">{item.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Enquiry Form Section */}
      <section id="enquiry" className="bg-surface border-t border-border py-14 lg:py-[120px] scroll-mt-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12">
          <Reveal>
            <div className="mb-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                Hiring Enquiry
              </p>
              <h2 className="font-display text-[32px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.12] text-ink-950 mb-2">
                Tell us what you are hiring for
              </h2>
              <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">
                Share your role details and preferred hiring model so our team can follow up with a clear plan.
              </p>
            </div>
            <EmployerEnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
