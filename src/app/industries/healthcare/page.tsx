import type { Metadata } from 'next';
import Link from 'next/link';
import IndustryGuide from '@/components/IndustryGuide';
import { ArrowRight, Stethoscope, HeartPulse, Pill, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: "Digital Marketing for Doctors & Clinics | R.K Digital Media",
  description: "Digital marketing for doctors, clinics and healthcare providers in Noida and Delhi NCR: local SEO, Google Ads, website optimisation and enquiry tracking.",
  alternates: { canonical: 'https://rkdigitalmedia.in/industries/healthcare' },
  openGraph: {
    images: ['/og-image.jpg'],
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
      <main>
        <section className="studio-service-hero"><div className="studio-wrap pillar-intro">
          <div><p className="studio-kicker"><span /> Industries</p><h1>Digital Marketing for <span className="text-red-italic">Doctors &amp; Clinics</span></h1><p className="studio-intro">Clinics, hospitals, and specialty practices. Help nearby patients find accurate service information and contact the right location, with enquiry tracking planned around your clinic&apos;s privacy practices.</p>
            <div className="studio-actions"><Link className="studio-primary" href="/contact">Discuss your project <ArrowRight size={16} /></Link><a className="studio-text-link" href="#related-services-heading">Explore services ↓</a></div>
          </div>
          <aside className="scope-sheet journey-sheet"><h2>The customer journey</h2>
            <ol><li><span>01</span>Find a nearby clinic</li><li><span>02</span>Check the speciality</li><li><span>03</span>Book an appointment</li></ol>
          </aside>
        </div></section>

        <section className="paper py-16 md:py-24">
          <div className="studio-wrap industry-plan">
            <div>
              <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
                What We Deliver for Healthcare
              </h2>
              <div className="space-y-6 text-body text-[var(--rkd-fg-muted)]" style={{ lineHeight: '1.8' }}>
                <p>Keep each Google Business Profile accurate for its real clinic location, services, hours, contact details and appointment options. Avoid creating profiles or location pages for places where the clinic does not operate.</p>
                <p>Organise Google Ads around the treatments and locations the clinic actually serves. Track calls, forms and booking actions, and review whether enquiries become attended appointments.</p>
                <p>Give each genuine clinic location a useful page with provider information, available treatments, directions, accessibility details and a clear way to request an appointment.</p>
                <p>Check the medical council&apos;s advertising rules before asking patients for reviews. Never offer an incentive, hide negative feedback or promise a particular rating.</p>
                <p>Plan analytics and CRM fields with the clinic&apos;s privacy requirements in mind. Avoid sending sensitive health details to advertising or analytics platforms.</p>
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

        <IndustryGuide
          slug="healthcare" service="Digital Marketing for Doctors & Clinics"
          description="Google Ads, Google Business Profile, SEO and website work for clinics and hospitals in Noida and Delhi NCR."
          prices={{
            title: 'What patients search, and what a click costs',
            rows: [['dermatologist in Noida', 6600, 17, 60], ['dentist in Noida', 4400, 16, 108], ['hair transplant in Delhi', 4400, 94, 256], ['eye hospital in Noida', 1600, 20, 53], ['dental implants in Noida', 260, 39, 202], ['knee replacement surgeon in Delhi', 260, 21, 94]],
            after: ['At the top of the range, a hair transplant click costs about four times a dermatologist click. Give each treatment its own campaign and budget. On a shared budget the dearer clicks use up the money meant for everyday appointments.'],
          }}
          blocks={[
            { title: 'What a doctor or hospital can say in an ad now', paragraphs: [
              'The National Medical Commission issued [new advertising guidelines on 6 October 2026](https://medicaldialogues.in/pdf_upload/2026/10/07/nmc-guidelines-on-ethical-advertising-and-public-communication-478642.pdf). They took effect the same day and cover websites, social media, search ads and WhatsApp.',
              'Hospitals and clinics may publish facts that can be checked: name, location, departments, facilities, services, accreditation and fees. Neither they nor doctors may call themselves “best”, “No. 1” or “most trusted”, and a doctor may not advertise “100% success” or “painless treatment”. Before-and-after photos and patient success stories can’t be used for promotion either.',
              'Individual doctors have tighter limits than hospitals, including on hiring someone to market their services. An agency’s fee also can’t be tied to the number of patients it sends.',
              'This is a short summary and we are not lawyers. Have your wording checked by your medical council or a lawyer before an ad runs. Dentists and AYUSH practitioners have their own councils with their own rules.',
            ] },
            { title: 'What Google limits for health ads', paragraphs: [
              'Google treats health as a sensitive category for [personalised advertising](https://support.google.com/adspolicy/answer/143465?hl=en). A clinic can’t upload a patient list, or follow people who read a treatment page with ads on other sites.',
              'Search ads still work, because they answer what somebody typed a moment ago. So do an accurate Google Business Profile and a clear page for each treatment. That is where a clinic’s budget should go first.',
            ] },
          ]}
          faqTitle="Questions clinics ask"
          faqs={[
            ['How much does Google Ads cost for a clinic in Noida?', 'A “dermatologist in Noida” click costs about ₹17 to ₹60, so ₹30,000 a month buys between 500 and 1,760 clicks. If 1 visitor in 20 calls or books, that is 25 to 88 enquiries. The 1 in 20 is our example. Count your own for two weeks and try it in the [Google Ads cost calculator](/insights/google-ads-management-cost-india#section-2).'],
            ['Can a clinic ask patients for Google reviews?', 'Google allows it if you offer [nothing in return](https://support.google.com/business/answer/3474122?hl=en). The medical guidelines are stricter: a registered doctor may not request or share patient reviews to promote themselves on social media. Check with your council before you start asking.'],
            ['Does each branch need its own Google Business Profile?', 'Yes, if patients can walk in and staff work there during the listed hours. Google wants a profile to describe an [actual, real-world location](https://support.google.com/business/answer/3038177?hl=en), so a branch that hasn’t opened yet should wait.'],
          ]}
        />

        <section className="py-16 md:py-24 bg-[var(--rkd-bg)]">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6 text-center">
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
      <section className="paper py-16 md:py-20" aria-labelledby="related-services-heading">
        <div className="max-w-[80rem] mx-auto px-4 md:px-6">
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
