import company from '@/data/company.json';
import { INDUSTRY_PHOTOS } from '@/data/industryPhotos.js';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';

const SECTIONS = [
  {
    title: 'What information is collected',
    body: 'When you submit a form on this website, you may provide details such as your name, company name, email address, phone number, role preferences, message text, and (for job or career applications) an uploaded resume file (PDF or DOCX). Submitted form details are stored in Google Sheets, and uploaded resumes are stored privately in Google Drive.',
  },
  {
    title: 'Why it is collected',
    body: 'Submitted details are used solely to review employer hiring enquiries, evaluate candidate applications for open roles, or respond to general contact requests.',
  },
  {
    title: 'Who sees it',
    body: 'Access to submitted information is limited to authorized Centstone recruiting and account-management staff handling your enquiry or application.',
  },
  {
    title: 'How to request deletion',
    body: `If you submitted information and would like it updated or removed, email ${company.contact.email} with your name and the approximate date of your submission.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy Notice"
        description="Read the Centstone Privacy Notice for plain-language details on what enquiry and resume data is collected, why it is used, and how to request removal."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Privacy' },
        ]}
      />

      <PageHeader
        eyebrow="Legal"
        title="Privacy Notice"
        description="Plain-language summary of how enquiry and application data is handled."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Privacy' },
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
