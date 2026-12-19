'use client';
import Image from 'next/image';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { enquiryHref } from '@/lib/service-finder';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube, ArrowRight, ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import { GooglePartnerBadge, SEO_NOTICE } from '@/components/GooglePartnerBadge';

const footerNav = {
  Services: [
    { label: 'Google Ads Services', href: '/services/google-ads' },
    { label: 'Website Development', href: '/services/web-development' },
    { label: 'Google Ads Suspension Recovery', href: '/services/google-ads-suspension-recovery' },
    { label: 'SEO Services', href: '/services/seo' },
    { label: 'Google Business Profile Management', href: '/services/gmb' },
    { label: 'AI Automation Services', href: '/services/ai-automation' },
    { label: 'Google Ads for Builders', href: '/google-ads-for-builders' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Insights', href: '/insights' },
    { label: 'Process', href: '/process' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],
  Industries: [
    { label: 'Healthcare', href: '/industries/healthcare' },
    { label: 'Real Estate', href: '/industries/real-estate' },
    { label: 'Education', href: '/industries/education' },
    { label: 'Ecommerce', href: '/industries/ecommerce' },
    { label: 'Hospitality', href: '/industries/hospitality' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/rkdigitalmedia', label: 'R.K Digital Media on Facebook' },
  { icon: Instagram, href: 'https://instagram.com/rkdigitalmedia', label: 'R.K Digital Media on Instagram' },
  { icon: Twitter, href: 'https://twitter.com/rkdigitalmedia', label: 'R.K Digital Media on Twitter' },
  { icon: Youtube, href: 'https://youtube.com/@rkdigitalmedia', label: 'R.K Digital Media on YouTube' },
];

export function Footer() {
  const contactHref = enquiryHref(usePathname());
  return (
    <footer className="relative bg-[var(--rkd-bg)] border-t border-[var(--rkd-border)] noise-overlay">
      <div className="max-w-[80rem] mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        {/* Top Section */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-10 md:gap-y-12 xl:grid-cols-[1.6fr_1.15fr_0.95fr_0.95fr_1.35fr] xl:gap-12 mb-12 md:mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2 xl:col-span-1">
            <Link href="/" className="flex items-center gap-3 text-[var(--rkd-fg)] hover:opacity-80 transition-opacity duration-300 mb-6">
              <div className="flex items-center justify-center w-11 h-11 shrink-0">
                <Image src="/logo-mark.svg" width={44} height={44} alt="" className="w-full h-full object-contain" />
              </div>
              <span className="font-montserrat font-semibold tracking-wide">R.K DIGITAL MEDIA</span>
            </Link>
            <p className="text-body text-[var(--rkd-fg-muted)] leading-relaxed mb-6 max-w-xs">
              Google Ads, SEO, websites and automation for businesses in Greater Noida and across Delhi NCR.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[var(--rkd-card)] border border-[var(--rkd-border)] flex items-center justify-center text-[var(--rkd-fg-muted)] hover:text-[var(--rkd-primary)] hover:border-[var(--rkd-primary)]/30 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
            {/* Clear space of at least half the badge height around it (Google Partner badge guidelines). */}
            <div className="mt-10">
              <GooglePartnerBadge size={80} />
              <p className="mt-10 max-w-xs text-body-sm text-[var(--rkd-fg-muted)]">{SEO_NOTICE}</p>
            </div>
          </div>

          {/* Services */}
          <nav className="col-span-1" aria-label="Services">
            <h3 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', lineHeight: '1.4' }}>Services</h3>
            <ul className="space-y-3">
              {footerNav.Services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-sm text-[var(--rkd-fg-muted)] hover:text-[var(--rkd-primary)] transition-colors duration-300 font-outfit font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <div className="col-span-1">
            <nav aria-label="Company">
              <h3 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', lineHeight: '1.4' }}>Company</h3>
              <ul className="space-y-3">
                {footerNav.Company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href === '/contact' ? contactHref : item.href}
                      className="text-body-sm text-[var(--rkd-fg-muted)] hover:text-[var(--rkd-primary)] transition-colors duration-300 font-outfit font-medium"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal" className="mt-8">
              <h3 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-4" style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', lineHeight: '1.4' }}>Legal</h3>
              <ul className="space-y-3">
                {footerNav.Legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-[var(--rkd-fg-muted)] hover:text-[var(--rkd-primary)] transition-colors duration-300 font-outfit font-medium"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Industries */}
          <nav className="col-span-2 md:col-span-2 xl:col-span-1" aria-label="Industries">
            <h3 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', lineHeight: '1.4' }}>Industries</h3>
            <ul className="space-y-3">
              {footerNav.Industries.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-sm text-[var(--rkd-fg-muted)] hover:text-[var(--rkd-primary)] transition-colors duration-300 font-outfit font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-2 md:col-span-2 xl:col-span-1">
            <h3 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', lineHeight: '1.4' }}>Contact</h3>
            <address className="not-italic text-body-sm text-[var(--rkd-fg-muted)] space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-[var(--rkd-primary)] flex-shrink-0" aria-hidden="true" />
                <span className="min-w-0">5th Ave, Gaur City 1, Sector 4, Greater Noida, Ghaziabad, Uttar Pradesh 201016<br /><a href="https://maps.google.com/maps?cid=11654861478856386251" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--rkd-primary)]">View our Google Business Profile on Maps</a><br /><span className="block mt-2">Hours listed on Google: Daily, 10:00 AM–8:00 PM</span></span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--rkd-primary)] flex-shrink-0" aria-hidden="true" />
                <a href="tel:+919871530594" onClick={() => trackEvent('phone_click', { location: 'footer' })} className="hover:text-[var(--rkd-primary)] transition-colors">+91 98715 30594</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--rkd-primary)] flex-shrink-0" aria-hidden="true" />
                <a href="mailto:info@rkdigitalmedia.in" onClick={() => trackEvent('email_click', { location: 'footer' })} className="min-w-0 break-words hover:text-[var(--rkd-primary)] transition-colors">info@rkdigitalmedia.in</a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--rkd-border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-body-sm text-[var(--rkd-fg-subtle)]">
            © 2026 R.K Digital Media. All rights reserved.
          </p>
          <a
            href="#"
            className="w-10 h-10 rounded-xl bg-[var(--rkd-card)] border border-[var(--rkd-border)] flex items-center justify-center text-[var(--rkd-fg-muted)] hover:text-[var(--rkd-primary)] hover:border-[var(--rkd-primary)]/30 transition-all duration-300"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
