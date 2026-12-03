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
      <section id="about" className="studio-paper studio-section">
        <div className="studio-wrap founder-panel">
          <Image src="/images/founder-rohit-kumar.webp" alt="Rohit Kumar, founder of R.K Digital Media" width="320" height="320" loading="lazy" />
          <div><p className="studio-kicker"><span /> Meet the founder</p><h2>Work directly with Rohit Kumar.</h2>
            <p>Based in Greater Noida, Rohit works with businesses across Delhi NCR on search, advertising and the follow-up that happens after an enquiry.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 36, margin: '36px 0' }}>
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
