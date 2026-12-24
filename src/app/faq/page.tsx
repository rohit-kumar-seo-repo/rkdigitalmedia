import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | R.K Digital Media',
  description: 'Answers about R.K Digital Media services, project process, pricing, Google Ads suspension reviews, SEO, websites and AI automation.',
  alternates: { canonical: 'https://rkdigitalmedia.in/faq' },
  openGraph: {
    images: ['/og-image.jpg'],
    title: 'Frequently Asked Questions | R.K Digital Media',
    description: 'Answers about our services, process, pricing, Google Ads suspension reviews, SEO, websites and AI automation.',
    type: 'website',
    url: 'https://rkdigitalmedia.in/faq',
    siteName: 'R.K Digital Media',
  },
};

const faqs = [
  {
    q: 'Do you work with businesses outside Greater Noida?',
    a: 'Yes — we serve clients across Noida, Greater Noida, Ghaziabad, Faridabad, Gurugram, and Delhi. For businesses outside NCR, we evaluate fit on a case-by-case basis.',
  },
  {
    q: 'What\'s the minimum commitment?',
    a: 'No long-term lock-ins. Most engagements start with a 3-month pilot so both sides can validate the partnership. After that, month-to-month with 30-day notice.',
  },
  {
    q: 'Can you recover a suspended Google Ads account?',
    a: 'Yes. We review the suspension reason, account history, website, billing and relevant policy signals, correct issues that can be addressed, and prepare the account for a compliant appeal. Reinstatement is ultimately decided by Google, so no legitimate provider should guarantee a particular outcome.',
  },
  {
    q: 'How do you report results?',
    a: 'Reporting depends on the engagement. We can track agreed KPIs such as leads, conversions, rankings, qualified enquiries, ad spend and other business metrics relevant to the project.',
  },
  {
    q: 'Do you build websites from scratch?',
    a: 'Yes — Next.js, WordPress, or Webflow. Performance-tuned, CRO-focused, SEO-ready from day one. We also redesign and migrate existing sites.',
  },
  {
    q: 'What\'s your typical response time?',
    a: 'Inbound enquiries are reviewed directly by the business. Response time can vary by day and workload; WhatsApp is available for direct project enquiries.',
  },
  {
    q: 'Do you offer AI automation for small businesses?',
    a: 'Yes. AI automation can cover lead capture, qualification, routing, CRM updates, follow-up and repetitive internal workflows, with human handoff where appropriate.',
  },
  {
    q: 'How much do your services cost?',
    a: 'Pricing depends on scope. We don\'t do generic packages. After a discovery call, you get a scoped proposal with clear deliverables and pricing.',
  },
  {
    q: 'Can you help with Google Business Profile optimization?',
    a: 'Yes. Google Business Profile management can include profile setup, categories, services, business information, review workflows, local content and supporting local SEO work.',
  },
  {
    q: 'What industries do you specialize in?',
    a: 'We work across Healthcare, E-commerce, Real Estate, Education, Hospitality, Manufacturing, Professional Services, and Home Services.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main id="top">
        <section className="studio-service-hero"><div className="studio-wrap">
          <p className="studio-kicker"><span /> Working with us</p><h1 className="studio-index-title">Frequently asked questions.</h1>
          <p className="studio-intro">Find answers about services, pricing, project timelines and working with R.K Digital Media.</p>
        </div></section>
        <section className="studio-paper studio-section"><div className="studio-wrap faq-layout">
          <div><h2>Before you enquire.</h2><a href="/contact" className="studio-text-link mt-5">Ask us a question ↗</a></div>
          <div>{faqs.map(faq => <details className="studio-faq" key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div>
        </div></section>
      </main>
    </>
  );
}