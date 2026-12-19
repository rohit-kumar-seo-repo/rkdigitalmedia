'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function Hero() {
  return (
    <section className="studio-hero" aria-labelledby="home-title">
      <div className="studio-wrap hero-grid">
        <div className="hero-copy">
          <p className="studio-kicker"><span /> Digital marketing agency in Noida & Greater Noida</p>
          <h1 id="home-title"><span className="hero-display">Google Ads, SEO &<br /><em>websites that work.</em></span></h1>
          <p className="studio-intro">We help service businesses in Noida, Gaur City and Greater Noida turn local searches into meaningful enquiries. Get practical Google Ads management, technical and local SEO, and websites built around clear calls and contact forms.</p>
          <div className="studio-actions">
            <Link href="/contact" className="studio-primary">Discuss your project <ArrowUpRight /></Link>
            <a href="tel:+919871530594" className="studio-text-link" onClick={() => trackEvent("phone_click", { location: "homepage_hero" })}><Phone size={17} /> Call +91 98715 30594</a>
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
