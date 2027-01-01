import Link from 'next/link';
import { ArrowUpRight, MousePointer2, PanelsTopLeft, ShieldCheck, Search, MapPin, Workflow } from 'lucide-react';
import { services } from '@/lib/service-finder';
import ServiceFinder from './ServiceFinder';

const icons = [MousePointer2, PanelsTopLeft, ShieldCheck, Search, MapPin, Workflow];

export default function Services() {
  return <section id="services" className="studio-paper studio-section"><div className="studio-wrap">
    <div className="studio-section-head"><div><p className="studio-kicker"><span /> Services</p><h2>Ways we can help.</h2></div><Link href="/services" className="studio-text-link">All services <ArrowUpRight /></Link></div>
    <div className="studio-service-grid">{services.map((service, i) => {
      const Icon = icons[i];
      return <Link key={service.slug} href={'/services/' + service.slug} className="studio-service">
        <div className="service-icons"><Icon aria-hidden="true" /><ArrowUpRight aria-hidden="true" /></div>
        <h3>{service.name}</h3><p>{service.description}</p>
      </Link>;
    })}</div>
    <ServiceFinder />
    <p className="mt-8 text-body-sm text-[#544e47]">
      Planning to hire a Google Ads agency? Compare <Link href="/insights/google-ads-agency-noida" className="font-medium underline underline-offset-4 hover:text-[#963123]">Google Ads agencies in Noida</Link>, <Link href="/insights/google-ads-expert-delhi" className="font-medium underline underline-offset-4 hover:text-[#963123]">Google Ads services in Delhi</Link>, or <Link href="/insights/google-ads-management-cost-india" className="font-medium underline underline-offset-4 hover:text-[#963123]">management fees and advertising budgets in India</Link>. These guides help you compare options before requesting a review.
    </p>
  </div></section>;
}
