import type { Metadata } from 'next';
import Link from 'next/link';
import VisualFramework from '@/components/VisualFramework';
import { ArrowRight, GraduationCap, School, BookOpen, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: "Digital Marketing for Schools & Colleges | R.K Digital Media",
  description: "Digital marketing for schools, colleges and coaching centres: student lead generation, Google Ads, local SEO and admission follow-up automation.",
  alternates: { canonical: 'https://rkdigitalmedia.in/industries/education' },
  openGraph: {
    title: 'Digital Marketing for Schools & Colleges | R.K Digital Media',
    description: 'Digital marketing for schools, colleges and coaching centres: student lead generation, Google Ads, local SEO and admission-funnel automation.',
    type: 'website',
    url: 'https://rkdigitalmedia.in/industries/education',
    siteName: 'R.K Digital Media',
  },
};

export default function EducationIndustryPage() {
  return (
    <>
      <main className="pt-16">
        <section className="relative min-h-[60vh] flex items-center justify-center bg-[var(--rkd-bg)] grid-pattern">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6 text-center">
            <p className="section-label mb-4">// INDUSTRY</p>
            <h1 className="font-montserrat font-black text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: '1.1' }}>
              Education <span className="text-red-italic">Student Acquisition</span>
            </h1>
            <p className="text-body-lg text-[var(--rkd-fg-muted)] max-w-2xl mx-auto" style={{ lineHeight: '1.7' }}>
              Coaching centres, ed-tech companies, schools and colleges. Help prospective students and parents compare the right course, campus or batch and make a clear enquiry.
            </p>
          </div>
        </section>

        <section className="py-10 md:py-14 bg-[var(--rkd-bg)]"><div className="max-w-[80rem] mx-auto px-4 md:px-6"><VisualFramework kind="industry" /></div></section>

        <section className="py-20 md:py-32 bg-[var(--rkd-bg-secondary)] border-y border-[var(--rkd-border)]">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6">
            <div className="card-base max-w-3xl mx-auto">
              <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
                What We Deliver for Education
              </h2>
              <div className="space-y-6 text-body text-[var(--rkd-fg-muted)]" style={{ lineHeight: '1.8' }}>
                <p>Keep school, college and coaching profiles accurate for their real campus locations, programmes, hours and admissions contact details. Build local pages only for campuses that actually exist.</p>
                <p>Separate campaigns by course, age group, campus and admissions period. Make the ad and landing page answer the same questions about eligibility, fees, schedule and next steps.</p>
                <p>Use course pages to explain the curriculum, faculty, delivery format and verified outcomes. Offer an enquiry, counselling call or demo booking rather than implying admission is instant.</p>
                <p>Route enquiries to the right admissions team and track meaningful stages such as qualified enquiry, counselling attended and application submitted, subject to the institution's consent and data practices.</p>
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

        <section className="py-20 md:py-32 bg-[var(--rkd-bg)]">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6 text-center">
            <p className="section-label mb-4">// READY TO SCALE?</p>
            <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
              Fill Your Batches
            </h2>
            <a href="/contact" className="btn-primary group inline-flex">
              Book Free Audit
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </section>
      <section className="py-16 md:py-20 bg-[var(--rkd-bg)] border-t border-[var(--rkd-border)]" aria-labelledby="related-services-heading">
        <div className="max-w-[80rem] mx-auto px-4 md:px-6">
          <p className="section-label mb-4">// RELATED RESOURCES</p>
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
