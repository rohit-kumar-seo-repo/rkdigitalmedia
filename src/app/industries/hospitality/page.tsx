import type { Metadata } from 'next';
import Link from 'next/link';
import IndustryGuide from '@/components/IndustryGuide';
import { ArrowRight, Utensils, Hotel, Coffee, Waves } from 'lucide-react';

export const metadata: Metadata = {
  title: "Hotel & Restaurant Digital Marketing | R.K Digital Media",
  description: "Digital marketing for hotels, restaurants, cafes and cloud kitchens: Google Business Profile, local SEO, paid campaigns, reviews and booking enquiries.",
  alternates: { canonical: 'https://rkdigitalmedia.in/industries/hospitality' },
  openGraph: {
    images: ['/og-image.jpg'],
    title: 'Hotel & Restaurant Digital Marketing | R.K Digital Media',
    description: 'Digital marketing for hotels, restaurants, cafes and cloud kitchens: Google Business Profile, local SEO, paid campaigns and booking enquiries.',
    type: 'website',
    url: 'https://rkdigitalmedia.in/industries/hospitality',
    siteName: 'R.K Digital Media',
  },
};

export default function HospitalityIndustryPage() {
  return (
    <>
      <main>
        <section className="studio-service-hero"><div className="studio-wrap pillar-intro">
          <div><p className="studio-kicker"><span /> Industries</p><h1>Digital Marketing for <span className="text-red-italic">Hotels &amp; Restaurants</span></h1><p className="studio-intro">Restaurants, cafes, cloud kitchens and hotels. Make location, menu, booking and ordering information easier to discover across search and maps.</p>
            <div className="studio-actions"><Link className="studio-primary" href="/contact">Discuss your project <ArrowRight size={16} /></Link><a className="studio-text-link" href="#related-services-heading">Explore services ↓</a></div>
          </div>
          <aside className="scope-sheet journey-sheet"><h2>The customer journey</h2>
            <ol><li><span>01</span>Find a stay</li><li><span>02</span>Compare rooms and dates</li><li><span>03</span>Make a reservation</li></ol>
          </aside>
        </div></section>

        <section className="paper py-16 md:py-24">
          <div className="studio-wrap industry-plan">
            <div>
              <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
                What We Deliver for Hospitality
              </h2>
              <div className="space-y-6 text-body text-[var(--rkd-fg-muted)]" style={{ lineHeight: '1.8' }}>
                <p>Keep Google Business Profile details current, including the correct address, hours, phone, menu and reservation or ordering link for each real location.</p>
                <p>Where the business has access, keep third-party menu and listing information consistent. Use clear photos and descriptions that reflect the actual offer, prices and availability.</p>
                <p>Plan Google Ads and Meta campaigns around service type, opening hours, delivery or dine-in needs and realistic travel areas. Set the geographic targeting from customer and delivery data rather than a fixed radius for every venue.</p>
                <p>Invite customers to leave honest reviews without incentives or review filtering. Respond helpfully and use recurring feedback to improve the guest experience.</p>
                <p>Measure useful actions such as calls, direction requests, reservations, orders or catering enquiries. Compare them with capacity, average order value and service area before changing budgets.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-[var(--rkd-border)] grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Google Business Profile', 'Listing Accuracy', 'Local Campaigns', 'Review Workflow'].map((tech) => (
                  <div key={tech} className="text-center p-4 bg-[var(--rkd-bg)] rounded-xl">
                    <p className="font-montserrat font-semibold text-[var(--rkd-fg)] text-sm">{tech}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <IndustryGuide
          slug="hospitality" service="Digital Marketing for Hotels & Restaurants"
          description="Google Business Profile, Google Ads, local SEO and booking pages for hotels, banquet halls and restaurants in Noida and Delhi NCR."
          prices={{
            title: 'What guests search, and what a click costs',
            rows: [['hotels in Noida', 12100, 7, 65], ['banquet hall in Noida', 3600, 9, 53], ['farmhouse for party in Noida', 2400, 4, 33], ['wedding venue in Delhi', 1900, 8, 134], ['wedding venues in Noida', 1000, 8, 94], ['rooftop restaurant in Noida', 880, 1, 24]],
            after: ['Wedding searches have the highest top price here. One wedding is worth far more than one dinner, so venues bid more for it. If you run a hotel with a banquet hall and a restaurant, give each its own campaign so the wedding clicks don’t eat the restaurant’s budget.'],
          }}
          blocks={[
            { title: 'Free booking links most hotels can use', paragraphs: [
              'Google shows [free booking links](https://support.google.com/hotelprices/answer/10472393?hl=en) when people search for hotels. A click costs you nothing, and nobody can pay for a higher place among the free links. Your own booking page can appear there with the room rate.',
              'If you use a reservation system, ask the provider first. They may already be connected to Google and can switch the links on for you. Google looks at price accuracy when it ranks the links, so the rate in your system has to match the rate on your page.',
            ] },
            { title: 'Paying for a booking: portal or your own ad', paragraphs: [
              'Compare the two on one booking. Take a ₹5,000 room and a portal commission of 18%. The portal costs you ₹900. If your own ads bring a booking for less than ₹900, the ads are the cheaper route for that room.',
              'The 18% is our example, so use the figure in your contract. Track calls as well as online bookings, since many banquet and group enquiries never touch the website.',
            ] },
          ]}
          faqTitle="Questions hotels and restaurants ask"
          faqs={[
            ['How much does Google Ads cost for a banquet hall in Noida?', 'Clicks for “banquet hall in Noida” cost about ₹9 to ₹53. A budget of ₹25,000 a month buys roughly 470 to 2,770 clicks. A page with the hall’s capacity, photos, parking and a starting price per plate will turn more of them into calls.'],
            ['Can we offer a free dessert for a Google review?', 'No. Google bans [payment, discounts and free goods](https://support.google.com/contributionpolicy/answer/7400114?hl=en) in exchange for a review, and that covers changing or removing a bad one too. Ask every guest in the same way and offer nothing.'],
            ['When do people search for hotels in Noida?', 'November and December were the busiest months in Google’s count, with 14,800 searches each for “hotels in Noida”. From March to June it was 9,900. Set your room rates and ad budget before November.'],
          ]}
        />

        <section className="py-16 md:py-24 bg-[var(--rkd-bg)]">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6 text-center">
            <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
              Fill Your Tables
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
              <Link href="/services/gmb" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Business Profile Management<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/seo" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Local SEO Services<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/google-ads" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Ads Management<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/insights/gmb-optimization-map-pack-checklist-50-steps" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Business Profile Optimisation Checklist<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/contact" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Discuss Hospitality Marketing<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>
      </main>
    </>
  );
}
