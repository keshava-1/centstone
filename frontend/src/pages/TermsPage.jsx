import company from '@/data/company.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';

const SECTIONS = [
  {
    title: 'Purpose of this site',
    body: 'This website provides information about Centstone staffing services, industry coverage, and current career opportunities for employers and job seekers.',
  },
  {
    title: 'Acceptable use',
    body: 'Use this site only for lawful purposes—browsing open roles, submitting hiring enquiries, or applying for positions with accurate information. Do not submit malicious files, automated spam, or misleading information.',
  },
  {
    title: 'Engagements and offers',
    body: 'Submitting an enquiry or application does not create a binding employment offer or staffing contract. Formal engagements and offers are governed by separate written agreements.',
  },
  {
    title: 'External links',
    body: 'Links to third-party sites (such as LinkedIn or map services) are provided for convenience. Those external services operate under their own terms and privacy practices.',
  },
  {
    title: 'Questions',
    body: `For questions about these terms, please contact ${company.contact.email}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms of Use"
        description="Review the Centstone Terms of Use covering acceptable website use, job applications, employer enquiries, external links, and engagement agreements."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Terms' },
        ]}
      />

      <PageHeader
        eyebrow="Legal"
        title="Terms of Use"
        description="Terms governing the use of the Centstone website and enquiry forms."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Terms' },
        ]}
        image={INDUSTRY_PHOTOS.finance}
      />

      <section className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-12 py-14 lg:py-[120px]">
        <div className="space-y-8">
          {SECTIONS.map((section) => (
            <div key={section.title} className="border-b border-border pb-6 last:border-b-0">
              <h2 className="font-display text-[24px] font-medium text-ink-950 mb-2">{section.title}</h2>
              <p className="text-[16px] lg:text-[17px] text-muted leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
