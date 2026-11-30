import type { Metadata } from 'next';
import Link from 'next/link';
import VisualFramework from '@/components/VisualFramework';
import { ArrowRight, Stethoscope, HeartPulse, Pill, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: "Digital Marketing for Doctors & Clinics | R.K Digital Media",
  description: "Digital marketing for doctors, clinics and healthcare providers in Noida and Delhi NCR: local SEO, Google Ads, website optimisation and enquiry tracking.",
  alternates: { canonical: 'https://rkdigitalmedia.in/industries/healthcare' },
  openGraph: {
    title: 'Digital Marketing for Doctors & Clinics | R.K Digital Media',
    description: 'Digital marketing for doctors, clinics and hospitals in Noida and Delhi NCR: local SEO, Google Ads, website optimisation and patient enquiry tracking.',
    type: 'website',
    url: 'https://rkdigitalmedia.in/industries/healthcare',
    siteName: 'R.K Digital Media',
  },
};

export default function HealthcareIndustryPage() {
  return (
    <>
      <main className="pt-16">
        <section className="relative min-h-[60vh] flex items-center justify-center bg-[var(--rkd-bg)] grid-pattern">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6 text-center">
            <p className="section-label mb-4">// INDUSTRY</p>
            <h1 className="font-montserrat font-black text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: '1.1' }}>
              Digital Marketing for <span className="text-red-italic">Doctors &amp; Clinics</span>
            </h1>
            <p className="text-body-lg text-[var(--rkd-fg-muted)] max-w-2xl mx-auto" style={{ lineHeight: '1.7' }}>
              Clinics, hospitals, and specialty practices. Help nearby patients find accurate service information and contact the right location, with enquiry tracking planned around your clinic's privacy practices.
            </p>
          </div>
        </section>

        <section className="py-10 md:py-14 bg-[var(--rkd-bg)]"><div className="max-w-[80rem] mx-auto px-4 md:px-6"><VisualFramework kind="industry" /></div></section>

        <section className="py-20 md:py-32 bg-[var(--rkd-bg-secondary)] border-y border-[var(--rkd-border)]">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6">
            <div className="card-base max-w-3xl mx-auto">
              <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
                What We Deliver for Healthcare
              </h2>
              <div className="space-y-6 text-body text-[var(--rkd-fg-muted)]" style={{ lineHeight: '1.8' }}>
                <p>Keep each Google Business Profile accurate for its real clinic location, services, hours, contact details and appointment options. Avoid creating profiles or location pages for places where the clinic does not operate.</p>
                <p>Organise Google Ads around the treatments and locations the clinic actually serves. Track calls, forms and booking actions, and review whether enquiries become attended appointments.</p>
                <p>Give each genuine clinic location a useful page with provider information, available treatments, directions, accessibility details and a clear way to request an appointment.</p>
                <p>Make review requests neutral and open to all patients. Do not offer incentives, suppress negative feedback or promise a particular rating.</p>
                <p>Plan analytics and CRM fields with the clinic's privacy requirements in mind. Avoid sending sensitive health details to advertising or analytics platforms.</p>
                <p>For multi-location clinics, compare calls and appointment enquiries by location and treatment. This helps identify where the journey breaks without treating every form fill as a successful patient acquisition.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-[var(--rkd-border)] grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Google Business Profiles', 'Clinic Location Pages', 'Call & Form Tracking', 'Review Workflow'].map((tech) => (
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
            <p className="section-label mb-4">// CASE STUDY</p>
            <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
              3,500+ Appointments, 9× ROAS
            </h2>
            <p className="text-body-lg text-[var(--rkd-fg-muted)] mb-8 max-w-2xl mx-auto" style={{ lineHeight: '1.7' }}>
              Dental & skin clinic chain with 3 locations across Noida & Ghaziabad. Unified GMB, location pages, geo-targeted ads. Full case study available.
            </p>
            <a href="/case-studies/healthcare-clinic" className="btn-primary group inline-flex">
              Read Case Study
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </section>
      <section className="py-16 md:py-20 bg-[var(--rkd-bg)] border-t border-[var(--rkd-border)]" aria-labelledby="related-services-heading">
        <div className="max-w-[80rem] mx-auto px-4 md:px-6">
          <p className="section-label mb-4">// RELATED RESOURCES</p>
          <h2 id="related-services-heading" className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', lineHeight: '1.25' }}>Explore relevant services and guides</h2>
          <nav aria-label="Related services and guides" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link href="/services/seo" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Local SEO and SEO Services<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/google-ads" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Ads Management<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/gmb" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Business Profile Management<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/case-studies/healthcare-clinic" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Healthcare Clinic Case Study<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/contact" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Discuss Healthcare Marketing<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>
      </main>
    </>
  );
}
