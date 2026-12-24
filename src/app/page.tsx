import Image from 'next/image';
import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import CaseStudies from '@/components/CaseStudies';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GoogleReviews } from '@/components/GoogleReviews';
import Contact from '@/components/Contact';
import { GooglePartnerBadge, SEO_NOTICE } from '@/components/GooglePartnerBadge';

const title = 'Digital Marketing Agency in Noida | R.K Digital Media';
const description = 'Google Ads, SEO, Google Business Profile, websites and automation for businesses in Noida, Greater Noida and Delhi NCR. Talk to R.K Digital Media.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://rkdigitalmedia.in/' },
  openGraph: {
    images: ['/og-image.jpg'],
    type: 'website',
    locale: 'en_IN',
    url: 'https://rkdigitalmedia.in/',
    siteName: 'R.K Digital Media',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@rkdigitalmedia',
  },
};

export default function HomePage() {
  return (
    <main id="top">
      <Hero />
      <Services />
      <CaseStudies />
      <section aria-labelledby="local-services-title" className="studio-paper studio-section border-t border-[#c7beb2]">
        <div className="studio-wrap">
          <p className="studio-kicker"><span /> Greater Noida West · Gaur City · Noida</p>
          <h2 id="local-services-title" className="max-w-4xl">Not sure whether your business needs ads, SEO or a better website?</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#514b44]">Start with the problem your customers experience. We review the journey from local search to your service page, call, form or appointment before recommending what to change. You do not need to buy every service at once.</p>
          <div className="grid gap-6 md:grid-cols-3 mt-9">
            <article className="border-t-2 border-[#b22222] pt-5">
              <h3 className="font-montserrat font-bold text-xl">Need enquiries from Google now?</h3>
              <p className="mt-3 text-[#514b44] leading-relaxed">For Google Ads, we check searches, location targeting, landing pages and what counts as a qualified call or enquiry before deciding on campaigns and budgets.</p>
              <Link href="/services/google-ads" className="studio-text-link mt-5">Google Ads management <ArrowUpRight size={17} /></Link>
            </article>
            <article className="border-t-2 border-[#b22222] pt-5">
              <h3 className="font-montserrat font-bold text-xl">Not appearing for local services?</h3>
              <p className="mt-3 text-[#514b44] leading-relaxed">For SEO, we check Google Search Console, technical indexing, useful service content and whether your website and Business Profile describe your real service areas accurately.</p>
              <Link href="/services/seo" className="studio-text-link mt-5">Local and technical SEO <ArrowUpRight size={17} /></Link>
            </article>
            <article className="border-t-2 border-[#b22222] pt-5">
              <h3 className="font-montserrat font-bold text-xl">Visitors leave without contacting you?</h3>
              <p className="mt-3 text-[#514b44] leading-relaxed">For websites, we review mobile usability, page clarity, trust information, loading performance and the ease of calling or submitting a useful enquiry.</p>
              <Link href="/services/web-development" className="studio-text-link mt-5">Website development <ArrowUpRight size={17} /></Link>
            </article>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#c7beb2] pt-7">
            <p className="max-w-xl text-[#514b44] leading-relaxed">R.K Digital Media is based in Gaur City 1, Greater Noida. We work with businesses in Greater Noida West, Noida, Ghaziabad and nearby Delhi NCR locations where we can genuinely support their project.</p>
            <a href="https://maps.google.com/maps?cid=11654861478856386251" target="_blank" rel="noopener noreferrer" className="studio-text-link">Verify our business on Google Maps <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </section>
      <section id="about" className="studio-paper studio-section">
        <div className="studio-wrap founder-panel">
          <Image src="/images/founder-rohit-kumar-clean.webp" alt="Rohit Kumar, founder of R.K Digital Media" width="320" height="320" loading="lazy" />
          <div><p className="studio-kicker"><span /> Meet the founder</p><h2>Work directly with Rohit Kumar.</h2>
            <p>Based in Greater Noida, Rohit works with businesses across Delhi NCR on search, advertising and the follow-up that happens after an enquiry.</p>
            <div className="partner-trust">
              <GooglePartnerBadge size={72} />
              <p style={{ margin: 0 }}><strong>Google Partner.</strong> Rohit Kumar SEO, the company behind R.K Digital Media, has Google Partner status. {SEO_NOTICE}</p>
            </div>
            <div className="studio-actions"><Link className="studio-text-link" href="/about">Meet Rohit <ArrowUpRight /></Link><Link className="studio-text-link" href="/process">How we work <ArrowUpRight /></Link></div>
          </div>
        </div>
      </section>
      <GoogleReviews />
      <Contact embedded />
    </main>
  );
}
