'use client';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import HeroPhones from '@/components/HeroPhones';
import { trackEvent } from '@/lib/analytics';

export default function Hero() {
  return (
    <section className="studio-hero" aria-labelledby="home-title">
      <div className="studio-wrap hero-grid">
        <div className="hero-copy">
          <p className="studio-kicker"><span /> Google Ads, SEO & website development · Gaur City 1, Greater Noida</p>
          <h1 id="home-title"><span className="mb-3 block font-montserrat text-base font-semibold tracking-wide text-[#f7eee1]">Digital Marketing Agency in Noida &amp; Greater Noida</span><span className="hero-display">Get found.<br /><em>Get the call.</em></span></h1>
          <p className="studio-intro">Running Google Ads without qualified enquiries? Not appearing when local customers search? We help businesses across Noida, Gaur City and Greater Noida find what is blocking calls and leads, then improve Google Ads, SEO and website conversion paths.</p>
          <div className="studio-actions">
            <Link href="/contact" className="studio-primary">Request a growth review <ArrowUpRight /></Link>
            <a href="tel:+919871530594" className="studio-text-link" onClick={() => trackEvent("phone_click", { location: "homepage_hero" })}><Phone size={17} /> Call +91 98715 30594</a>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#514b44]">Start with a specific issue—not a package. <Link href="/case-studies/ecommerce-google-ads-performance" className="underline underline-offset-4">See anonymised advertising evidence</Link> or <Link href="/services/google-ads" className="underline underline-offset-4">review our Google Ads approach</Link>.</p>
        </div>
        <div className="hero-object">
          <div className="orb-grid" />
          <HeroPhones />
        </div>
      </div>
      <div className="studio-wrap studio-locations"><span><MapPin size={15} /> Serving Delhi NCR</span><p>Noida · Greater Noida · Ghaziabad · Delhi · Faridabad · Gurugram</p></div>
    </section>
  );
}
