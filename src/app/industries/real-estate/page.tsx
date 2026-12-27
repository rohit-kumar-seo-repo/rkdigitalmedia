import type { Metadata } from 'next';
import Link from 'next/link';
import IndustryGuide from '@/components/IndustryGuide';
import { Flow } from '@/components/figures';
import { ArrowRight, Building, Home, Key, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: "Digital Marketing for Real Estate Builders | R.K Digital Media",
  description: "Digital marketing for real estate builders, developers and brokers: Google Ads lead generation, local SEO, landing pages, tracking and CRM follow-up.",
  alternates: { canonical: 'https://rkdigitalmedia.in/industries/real-estate' },
  openGraph: {
    images: ['/og-image.jpg'],
    title: 'Digital Marketing for Real Estate Builders | R.K Digital Media',
    description: 'Digital marketing for real estate builders, developers and brokers: Google Ads lead generation, local SEO, landing pages and CRM follow-up.',
    type: 'website',
    url: 'https://rkdigitalmedia.in/industries/real-estate',
    siteName: 'R.K Digital Media',
  },
};

export default function RealEstateIndustryPage() {
  return (
    <>
      <main>
        <section className="studio-service-hero"><div className="studio-wrap pillar-intro">
          <div><p className="studio-kicker"><span /> Industries</p><h1>Digital Marketing for <span className="text-red-italic">Real Estate</span></h1><p className="studio-intro">Builders, developers, and brokers. Connect project discovery, relevant search campaigns and enquiry follow-up for residential and commercial developments.</p>
            <div className="studio-actions"><Link className="studio-primary" href="/contact">Discuss your project <ArrowRight size={16} /></Link><a className="studio-text-link" href="#related-services-heading">Explore services ↓</a></div>
          </div>
          <aside className="scope-sheet journey-sheet"><h2>The customer journey</h2>
            <ol><li><span>01</span>Find a project</li><li><span>02</span>Review location and plans</li><li><span>03</span>Book a site visit</li></ol>
          </aside>
        </div></section>

        <section className="paper py-16 md:py-24">
          <div className="studio-wrap industry-plan">
            <div>
              <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
                What We Deliver for Real Estate
              </h2>
              <div className="space-y-6 text-body text-[var(--rkd-fg-muted)]" style={{ lineHeight: '1.8' }}>
                <p>Build a project page around verified details: location, configuration, current availability, amenities, pricing information where approved, RERA details and a clear enquiry path.</p>
                <p>Structure search campaigns around project, property type and location intent. Review actual search terms and exclude queries that do not match the development or buyer&apos;s eligibility.</p>
                <p>Use portal listings only where the developer has access and the listing details can be kept accurate. Keep enquiries and campaign source information organised in the CRM the sales team already uses.</p>
                <p>Route enquiries by project and location, record response and site-visit outcomes, and feed qualified outcomes back into reporting where the team can reliably capture them.</p>
                <p>Keep advertising claims consistent with approved project material. Availability, pricing, possession dates and amenities should be checked with the developer before publishing.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-[var(--rkd-border)] grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Project Landing Pages', 'Location-led Campaigns', 'Accurate Listings', 'Lead & Visit Tracking'].map((tech) => (
                  <div key={tech} className="text-center p-4 bg-[var(--rkd-bg)] rounded-xl">
                    <p className="font-montserrat font-semibold text-[var(--rkd-fg)] text-sm">{tech}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <IndustryGuide
          slug="real-estate" service="Digital Marketing for Real Estate"
          description="Google Ads, project pages, SEO and enquiry follow-up for property developers and agents in Noida and Delhi NCR."
          prices={{
            title: 'What property buyers search, and what a click costs',
            rows: [['3 BHK flats in Noida', 3600, 4, 44], ['villas in Noida', 3600, 4, 28], ['plots in Greater Noida', 2400, 2, 20], ['luxury flats in Noida', 1600, 16, 100], ['office space for rent in Noida', 880, 44, 110], ['commercial property in Noida', 720, 34, 110]],
            after: ['Flat searches are cheap because many of those people are only looking. Adding “luxury” to the search more than doubles the top price, and so does moving to offices. The buyer behind each of those clicks has a bigger budget, so judge the campaign on site visits and keep click price as a side note.'],
          }}
          blocks={[
            { title: 'What a property ad must show in Uttar Pradesh', paragraphs: [
              'UP RERA has published [do’s and don’ts for property advertising](https://www.livelaw.in/consumer-cases/uprera-issues-guidelines-outlining-the-dos-and-donts-for-promoters-to-adhere-to-when-advertising-projects-251750). Promote only registered projects, and only through registered agents.',
              'The RERA registration number and the UP RERA portal address must be prominent and easy to read. That includes social media posts and listings on sites such as 99acres and MagicBricks. We suggest putting both near the top of the project page too, so every ad leads to a page that already shows them.',
            ] },
            { title: 'Following an enquiry to a site visit', paragraphs: ['A form fill tells you very little about a buyer. Record these five steps for each project and you can work out what a site visit costs.'],
              visual: <Flow title="One search, followed to a booking" steps={[['Search', '“3 BHK flats in Noida”'], ['Project page', 'Price band, carpet area, map, RERA number'], ['First call', 'Budget, home loan status, when they want to move'], ['Site visit', 'Date, who came, which unit they liked'], ['Report', 'Ad spend divided by site visits, project by project']]} />,
              after: ['Developers can see how we plan a full campaign on the [Google Ads for builders](/google-ads-for-builders) page.'] },
          ]}
          faqTitle="Questions developers and agents ask"
          faqs={[
            ['How much should we spend on Google Ads for one project?', 'Work backwards from site visits. Say you want 40 a month, 1 enquiry in 8 visits, and 1 click in 25 enquires. You need 320 enquiries, which is 8,000 clicks. At ₹4 to ₹44 a click that costs between ₹32,000 and ₹3,52,000. Put in your own ratios, because they move the answer more than the click price does.'],
            ['Should we use property portals or Google Ads?', 'A portal shows your project beside many others. A Google ad sends the buyer to your page alone. Run both for a month with a separate phone number for each, then compare the cost of a site visit.'],
            ['Can an agent advertise a project?', 'Yes, if the agent and the project are both registered with UP RERA and the ad shows the project’s registration number. The same guidelines tell promoters to avoid agents whose registration has expired.'],
          ]}
        />

        <section className="py-16 md:py-24 bg-[var(--rkd-bg)]">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6 text-center">
            <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
              Fill Your Sales Pipeline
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
              <Link href="/google-ads-for-builders" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Ads for Builders and Developers<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/google-ads" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Ads Lead Generation<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/seo" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">SEO and Local Search<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/ai-automation" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Lead Routing and CRM Automation<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/case-studies/b2b-lead-gen" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">B2B Lead Generation Case Study<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/contact" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Discuss Real Estate Lead Generation<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>
      </main>
    </>
  );
}
