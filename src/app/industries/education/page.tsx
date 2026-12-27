import type { Metadata } from 'next';
import Link from 'next/link';
import IndustryGuide from '@/components/IndustryGuide';
import { Bars } from '@/components/figures';
import { inr } from '@/data/click-prices';
import { ArrowRight, GraduationCap, School, BookOpen, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: "Digital Marketing for Schools & Colleges | R.K Digital Media",
  description: "Digital marketing for schools, colleges and coaching centres: student lead generation, Google Ads, local SEO and admission follow-up automation.",
  alternates: { canonical: 'https://rkdigitalmedia.in/industries/education' },
  openGraph: {
    images: ['/og-image.jpg'],
    title: 'Digital Marketing for Schools & Colleges | R.K Digital Media',
    description: 'Digital marketing for schools, colleges and coaching centres: student lead generation, Google Ads, local SEO and admission-funnel automation.',
    type: 'website',
    url: 'https://rkdigitalmedia.in/industries/education',
    siteName: 'R.K Digital Media',
  },
};

/** Google Keyword Planner, India, pulled 26 December 2026. */
const schoolSearches: [string, number][] = [['Dec 2025', 9900], ['Jan 2026', 18100], ['Feb 2026', 12100], ['Mar 2026', 12100], ['Apr 2026', 12100], ['May 2026', 8100], ['Jun 2026', 8100], ['Jul 2026', 9900], ['Aug 2026', 9900], ['Sep 2026', 8100], ['Oct 2026', 5400], ['Nov 2026', 6600]];

export default function EducationIndustryPage() {
  return (
    <>
      <main>
        <section className="studio-service-hero"><div className="studio-wrap pillar-intro">
          <div><p className="studio-kicker"><span /> Industries</p><h1>Digital Marketing for <span className="text-red-italic">Schools &amp; Colleges</span></h1><p className="studio-intro">Coaching centres, ed-tech companies, schools and colleges. Help prospective students and parents compare the right course, campus or batch and make a clear enquiry.</p>
            <div className="studio-actions"><Link className="studio-primary" href="/contact">Discuss your project <ArrowRight size={16} /></Link><a className="studio-text-link" href="#related-services-heading">Explore services ↓</a></div>
          </div>
          <aside className="scope-sheet journey-sheet"><h2>The customer journey</h2>
            <ol><li><span>01</span>Compare courses</li><li><span>02</span>Check campus and fees</li><li><span>03</span>Send an admissions enquiry</li></ol>
          </aside>
        </div></section>

        <section className="paper py-16 md:py-24">
          <div className="studio-wrap industry-plan">
            <div>
              <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
                What We Deliver for Education
              </h2>
              <div className="space-y-6 text-body text-[var(--rkd-fg-muted)]" style={{ lineHeight: '1.8' }}>
                <p>Keep school, college and coaching profiles accurate for their real campus locations, programmes, hours and admissions contact details. Build local pages only for campuses that actually exist.</p>
                <p>Separate campaigns by course, age group, campus and admissions period. Make the ad and landing page answer the same questions about eligibility, fees, schedule and next steps.</p>
                <p>Use course pages to explain the curriculum, faculty, delivery format and verified outcomes. Offer an enquiry, counselling call or demo booking rather than implying admission is instant.</p>
                <p>Route enquiries to the right admissions team and track meaningful stages such as qualified enquiry, counselling attended and application submitted, subject to the institution&apos;s consent and data practices.</p>
                <p>Compare lead quality by course, campus and intake period. This helps teams focus on enquiries that match capacity instead of optimising only for form volume.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-[var(--rkd-border)] grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Campus Local SEO', 'Course Landing Pages', 'Counselling Enquiries', 'Admissions Tracking'].map((tech) => (
                  <div key={tech} className="text-center p-4 bg-[var(--rkd-bg)] rounded-xl">
                    <p className="font-montserrat font-semibold text-[var(--rkd-fg)] text-sm">{tech}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <IndustryGuide
          slug="education" service="Digital Marketing for Schools & Colleges"
          description="Google Ads, SEO, websites and admissions enquiry follow-up for schools, colleges and training institutes in Noida and Delhi NCR."
          prices={{
            title: 'What parents and students search, and what a click costs',
            rows: [['MBA colleges in Delhi NCR', 12100, 26, 121], ['schools in Noida', 9900, 17, 69], ['digital marketing course in Noida', 1300, 37, 149], ['data science course in Noida', 720, 33, 100], ['study abroad consultants in Noida', 590, 41, 156], ['IELTS coaching in Noida', 390, 15, 54]],
            after: ['Study abroad and digital marketing courses cost more than twice as much per click as “schools in Noida”, with far fewer people searching. Several institutes are bidding for a small group of students, so a vague page gets expensive quickly.'],
          }}
          blocks={[
            { title: 'The months when parents look for a school', paragraphs: ['Searches for “schools in Noida” reached 18,100 in January 2026 and fell to 5,400 in October. A budget split evenly over the year is thin in January and generous when hardly anyone is looking.'],
              visual: <Bars title="Google searches for “schools in Noida”, by month" rows={schoolSearches.map(([label, value]) => ({ label, value, display: inr(value), hot: value === 18100 }))} note="India, Google Keyword Planner. Google rounds these counts." />,
              after: ['Have the admissions page, fee details and phone line ready by December. MBA searches follow a different calendar: “MBA colleges in Delhi NCR” was highest in May and June, at 14,800 a month.'] },
            { title: 'What coaching ads can’t claim', paragraphs: [
              'India’s consumer protection authority issued [guidelines for coaching advertisements](https://pib.gov.in/PressReleasePage.aspx?PRID=2073013) on 13 November 2024. They bar false claims about courses, duration, faculty, fees, selection rates and guaranteed admission or selection.',
              'A student’s name, photo or testimonial needs written consent, and the consent must be taken after the student succeeds. The ad also has to state the rank, the course the student took and whether they paid for it. Check your old hoardings, website banners and reels against this before you put money behind them.',
            ] },
          ]}
          faqTitle="Questions schools and institutes ask"
          faqs={[
            ['When should a school start advertising for admissions?', 'Start in December, so the ads have some history before the January peak. Keep a small budget on the school’s own name through the year, and move the rest into December to April. Searches stayed above 12,000 a month from January to April 2026.'],
            ['How much does Google Ads cost for a training institute?', '“Digital marketing course in Noida” costs about ₹37 to ₹149 a click, and “IELTS coaching in Noida” about ₹15 to ₹54. A budget of ₹20,000 a month buys 130 to 540 clicks on the first, or 370 to 1,330 on the second.'],
            ['Should the page speak to parents or to students?', 'Pick whoever does the searching. Parents look for schools and want fees, transport, safety and results. Students look for IELTS or data science and want batch timings, trainers and the next start date. If you teach both groups, build two pages.'],
          ]}
        />

        <section className="py-16 md:py-24 bg-[var(--rkd-bg)]">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6 text-center">
            <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
              Fill Your Batches
            </h2>
            <a href="/contact" className="btn-primary group inline-flex">
              Book Free Audit
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </section>
      <section className="paper py-16 md:py-20" aria-labelledby="related-services-heading">
        <div className="max-w-[80rem] mx-auto px-4 md:px-6">
          <h2 id="related-services-heading" className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', lineHeight: '1.25' }}>Explore relevant services and guides</h2>
          <nav aria-label="Related services and guides" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link href="/services/google-ads" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Ads for Admissions<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/seo" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">SEO and Local Search<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/ai-automation" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Admissions Lead Follow-up Automation<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/insights/google-ads-for-lead-generation" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Ads Lead Generation Guide<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/contact" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Discuss Student Lead Generation<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>
      </main>
    </>
  );
}
