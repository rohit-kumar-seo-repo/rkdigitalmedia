'use client';

import './service-mockup.css';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

import { ArrowDown, ArrowRight, Check, CheckCircle2, FileText, Globe, LayoutGrid, Mail, MapPin, MessageSquare, MousePointer2, Search, ShieldCheck, Smartphone, Workflow } from 'lucide-react';

export type ServiceMockupKind = 'google-ads' | 'seo' | 'gmb' | 'web-development' | 'ai-automation' | 'google-ads-suspension-recovery';

const titles: Record<ServiceMockupKind, string> = {
  'google-ads': 'Search campaign workspace', seo: 'Search visibility review', gmb: 'Local business profile',
  'web-development': 'Responsive website concept', 'ai-automation': 'Enquiry automation workflow',
  'google-ads-suspension-recovery': 'Account policy review',
};

const previews = {
  'google-ads': <>
    <div className="mock-heading"><span className="mock-icon"><MousePointer2 size={21} /></span><div><small>Search / Local services</small><div className="mock-display-title">Reach the right search.</div></div></div>
    <div className="mock-search"><Search size={17} /><span className="mock-query"><span>plumber in noida</span></span></div>
    <div className="mock-ad"><small>Sponsored · yourbusiness.example</small><div className="mock-subtitle">Plumbing repairs in Noida</div><p>Speak to a local team. Check availability and request a quote.</p><span>Call the team <ArrowRight size={14} /></span></div>
    <div className="mock-table"><div className="mock-table-head"><span>Search theme</span><span>Campaign action</span></div>{[['Emergency repairs', 'Dedicated ad group'], ['Service enquiries', 'Track qualified forms'], ['Jobs & training', 'Exclude irrelevant terms']].map(([a,b])=><div key={a}><span>{a}</span><strong>{b}</strong></div>)}</div>
    <div className="mock-enquiry"><span className="mock-icon"><Smartphone size={18} /></span><div><strong>New enquiry</strong><small>Plumbing repair, Noida</small></div><small>Recorded</small></div>
    <div className="mock-foot"><CheckCircle2 size={16} /> Search → relevant page → recorded enquiry</div>
  </>,
  seo: <>
    <div className="mock-heading"><span className="mock-icon"><Search size={21} /></span><div><small>Website / Technical & content review</small><div className="mock-display-title">Make every page useful.</div></div></div>
    <div className="mock-search"><Search size={17} /><span className="mock-query"><span>waterproofing services ghaziabad</span></span></div>
    <div className="mock-result"><small>yourbusiness.example / waterproofing</small><div className="mock-subtitle">Waterproofing services in Ghaziabad</div><p>Service details, coverage, project examples and a clear way to request an inspection.</p></div>
    <div className="mock-checklist">{[['Page title & intent', 'Match the service query'], ['Crawl & indexing', 'Check canonical and sitemap'], ['Internal links', 'Connect service and advice'], ['Enquiry tracking', 'Measure the next action']].map(([a,b])=><div key={a}><span className="mock-check"><Check size={14} /></span><div><strong>{a}</strong><small>{b}</small></div></div>)}</div>
  </>,
  gmb: <>
    <div className="mock-place-photo"><Image src="/images/service-gmb-photo.webp" alt="Illustrative neighbourhood cafe" width="480" height="200" /><span>Example business listing</span></div>
    <div className="mock-place"><div><small>CAFE · NOIDA</small><div className="mock-display-title">Your neighbourhood cafe</div><p>Hours, services and contact details in one place.</p></div><MapPin size={28} /></div>
    <div className="mock-actions"><span><Smartphone size={16} /> Call</span><span><MapPin size={16} /> Directions</span><span><Globe size={16} /> Website</span></div>
    <div className="mock-checklist"><div><CheckCircle2 size={17} /><div><strong>Business information</strong><small>Accurate category, address and opening hours</small></div></div><div><MessageSquare size={17} /><div><strong>Customer questions & reviews</strong><small>Helpful replies and current service details</small></div></div><div><FileText size={17} /><div><strong>Photos & updates</strong><small>Show the business customers will visit</small></div></div></div>
  </>,
  'web-development': <>
    <div className="mock-web-nav"><strong>THE LOCAL TABLE</strong><span>Our menu · Visit us</span></div>
    <div className="mock-web-hero"><div><small>YOUR NEIGHBOURHOOD CAFE</small><div className="mock-display-title">Good coffee.<br />A place to pause.</div><p>Freshly brewed in Noida, every morning.</p><span className="mock-solid">Find your table <ArrowRight size={14} /></span></div><Image src="/images/service-gmb-photo.webp" alt="Cafe photography in a sample website layout" width="260" height="300" /></div>
    <div className="mock-web-bottom"><div><div className="mock-subtitle">Made for your next visit.</div><p>A clear menu, location details and an easy booking path.</p><span className="mock-device-label"><Smartphone size={16} /> Designed for mobile too</span></div><div className="mock-phone"><div className="mock-phone-speaker" /><small>THE LOCAL TABLE</small><strong>Good coffee.<br />Close to home.</strong><div className="mock-phone-photo" /><span>Book a table</span></div></div>
  </>,
  'ai-automation': <>
    <div className="mock-heading"><span className="mock-icon"><Workflow size={21} /></span><div><small>Website → CRM → your team</small><div className="mock-display-title">Give every enquiry a next step.</div></div></div>
    <div className="mock-flow"><div className="mock-node"><Mail size={19} /><div><strong>New website enquiry</strong><small>Service, location and message</small></div><span className="mock-node-type">Trigger</span></div><ArrowDown className="mock-connector" size={20} /><div className="mock-node"><ShieldCheck size={19} /><div><strong>Validate & classify</strong><small>Check fields, tag service, flag duplicates</small></div></div><ArrowDown className="mock-connector" size={20} /><div className="mock-flow-branches"><div className="mock-node"><LayoutGrid size={18} /><div><strong>Create CRM record</strong><small>Assign an owner</small></div></div><div className="mock-node"><MessageSquare size={18} /><div><strong>Notify the team</strong><small>Human follow-up</small></div></div></div></div>
    <div className="mock-foot"><ShieldCheck size={16} /> Failed steps go to a review queue for recovery.</div>
  </>,
  'google-ads-suspension-recovery': <>
    <div className="mock-heading"><span className="mock-icon"><ShieldCheck size={21} /></span><div><small>Policy review / Evidence checklist</small><div className="mock-display-title">Understand the issue first.</div></div></div>
    <div className="mock-notice"><FileText size={20} /><div><strong>Account suspension notice</strong><p>Identify the policy and review the affected account and website.</p></div></div>
    <div className="mock-table"><div className="mock-table-head"><span>Review area</span><span>Evidence to check</span></div>{[['Business identity', 'Registration & authorisation'], ['Website disclosures', 'Offer, terms & contact details'], ['Account history', 'Notices & previous appeals'], ['Appeal preparation', 'Corrections & supporting files']].map(([a,b])=><div key={a}><span>{a}</span><strong>{b}</strong></div>)}</div>
    <div className="mock-foot"><ShieldCheck size={16} /> Google reviews the appeal and decides the outcome.</div>
  </>,

};

export default function ServiceMockup({ kind }: { kind: ServiceMockupKind }) {
  const ref = useRef<HTMLElement>(null);

  // Desktop plays on load in CSS. Stacked layouts hold the first frame (see the CSS) until
  // the panel is mostly on screen or its top reaches the middle of the screen.
  useEffect(() => {
    const el = ref.current;
    const body = el?.querySelector('.mock-body');
    if (!el || !body) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.6 && !(entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight / 2)) return;
      el.dataset.play = '';
      observer.disconnect();
    }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1] });
    observer.observe(body);
    return () => observer.disconnect();
  }, []);

  return <figure ref={ref} className={'service-mockup mock-' + kind} aria-label={'Illustrative ' + titles[kind].toLowerCase()}>
    <div className="mock-toolbar"><span className="mock-window-dots" aria-hidden="true"><i /><i /><i /></span><span>{titles[kind]}</span><span className="mock-example">Example</span></div>
    <div className="mock-body">{previews[kind]}</div>
    <figcaption>Illustrative workspace showing the service approach.</figcaption>
  </figure>;
}
