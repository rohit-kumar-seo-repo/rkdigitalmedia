import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="studio-hero" aria-labelledby="home-title">
      <div className="studio-wrap hero-grid">
        <div className="hero-copy">
          <h1 id="home-title"><span className="studio-kicker"><span /> Digital marketing agency in Noida</span><span className="hero-display">Get found.<br /><em>Get chosen.</em></span></h1>
          <p className="studio-intro">We help Delhi NCR businesses reach people looking for their services and turn that interest into enquiries through Google Ads, SEO and smarter follow-up.</p>
          <div className="studio-actions">
            <Link href="/contact" className="studio-primary">Discuss your project <ArrowUpRight /></Link>
            <Link href="/case-studies" className="studio-text-link">Explore client work <ArrowDownRight /></Link>
          </div>
        </div>
        <div className="hero-object" aria-hidden="true">
          <div className="orb-grid" />
          <Image src="/images/studio-knot.svg" alt="" width="560" height="530" loading="eager" fetchPriority="high" />
        </div>
      </div>
      <div className="studio-wrap studio-locations"><span><MapPin size={15} /> Serving Delhi NCR</span><p>Noida · Greater Noida · Ghaziabad · Delhi · Faridabad · Gurugram</p></div>
    </section>
  );
}
