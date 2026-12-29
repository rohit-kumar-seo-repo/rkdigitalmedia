import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const url = 'https://rkdigitalmedia.in/case-studies/ecommerce-google-ads-performance';
export const metadata: Metadata = {
  title: 'E-commerce Google Ads Performance: Verified Campaign Data | R.K Digital Media',
  description: 'An anonymised Indian e-commerce Google Ads reporting snapshot: impressions, clicks, spend and purchase attribution from September to November 2026.',
  alternates: { canonical: url },
  openGraph: {
    title: 'E-commerce Google Ads: Verified Campaign Data | R.K Digital Media',
    description: 'See actual campaign traffic and spend data, with transparent conversion-measurement limitations.',
    url, type: 'article', images: ['/og-image.jpg'],
  },
};

const months = [
  { label: 'September 2026', impressions: 94979, clicks: 3534, spend: 56148.77, purchases: '7' },
  { label: 'October 2026', impressions: 137073, clicks: 7251, spend: 23404.38, purchases: '34.09' },
  { label: 'November 2026', impressions: 595108, clicks: 21866, spend: 75803.10, purchases: '160.39' },
];
const clickMax = 21866;
const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function EcommerceAdsPerformance() {
  return <main className="rkd-home">
    <section className="bg-[var(--rkd-bg)] border-b border-[var(--rkd-border)]">
      <div className="max-w-[80rem] mx-auto px-4 md:px-6 py-16 md:py-24">
        <Link href="/case-studies" className="inline-flex gap-2 items-center font-mono text-xs uppercase tracking-widest text-[var(--rkd-primary)] mb-9"><ArrowLeft size={16}/> All case studies</Link>
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--rkd-primary)] mb-5">Google Ads / E-commerce / Verified reporting snapshot</p>
        <h1 className="hero-headline text-[var(--rkd-fg)] max-w-5xl">What the campaign data <span className="text-red-italic">actually shows.</span></h1>
        <p className="mt-8 max-w-3xl text-body-lg text-[var(--rkd-fg-muted)]">A real, anonymised Google Ads reporting snapshot from an Indian e-commerce advertiser. The figures below are measured ad activity, not a promise of revenue growth or proof of completed customer orders.</p>
        <p className="mt-5 text-sm text-[var(--rkd-fg-muted)]">Reporting window: 1 September–30 November 2026 · Source: authorised Google Ads reporting data · Currency: INR · Client identity withheld.</p>
      </div>
    </section>

    <section className="bg-[var(--rkd-card)] border-b border-[var(--rkd-border)]">
      <div className="max-w-[80rem] mx-auto px-4 md:px-6 grid grid-cols-2 lg:grid-cols-4">
        {[
          ['827,160', 'Google Ads impressions'],
          ['32,651', 'Ad clicks'],
          ['₹1,55,356', 'Recorded ad spend'],
          ['4.0%', 'Click-through rate (approx.)']
        ].map(([value, label]) => <div key={label} className="py-8 pr-5 border-r border-[var(--rkd-border)] last:border-r-0"><div className="font-montserrat text-3xl md:text-4xl font-black text-[var(--rkd-primary)]">{value}</div><p className="mt-2 text-sm text-[var(--rkd-fg-muted)]">{label}</p></div>)}
      </div>
    </section>

    <section className="paper py-16 md:py-24">
      <div className="max-w-[80rem] mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-12 lg:gap-20">
          <div><h2 className="section-heading section-heading-h2">Three months, <span className="text-red-italic">shown separately.</span></h2><p className="mt-5 text-[var(--rkd-fg-muted)]">The chart is a faithful visualisation of API-retrieved click totals. It is not a screenshot of the Google Ads interface.</p></div>
          <div className="space-y-7">
            {months.map(m => <div key={m.label} className="border-t border-stone-300 pt-5">
              <div className="flex items-center justify-between gap-4 text-sm mb-3"><h3 className="font-semibold">{m.label}</h3><span className="font-mono">{m.clicks.toLocaleString('en-IN')} clicks</span></div>
              <div role="img" aria-label={m.label + ': ' + m.clicks + ' clicks'} className="h-3 bg-stone-200"><div className="h-full bg-[#b22222]" style={{ width: (m.clicks / clickMax * 100) + '%' }}/></div>
              <p className="text-xs text-stone-600 mt-3">{m.impressions.toLocaleString('en-IN')} impressions · {money(m.spend)} ad spend · {m.purchases} Google Ads-attributed purchase conversions*</p>
            </div>)}
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-24 bg-[var(--rkd-bg-secondary)] border-y border-[var(--rkd-border)]">
      <div className="max-w-[80rem] mx-auto px-4 md:px-6 grid lg:grid-cols-[0.7fr_1.3fr] gap-12 lg:gap-20">
        <h2 className="section-heading section-heading-h2">What counts as <span className="text-red-italic">a result?</span></h2>
        <div className="space-y-5 text-[var(--rkd-fg-muted)] leading-relaxed">
          <p>Google Ads records conversions across different actions. For this account, the reporting includes page views, browsing interactions, add-to-cart events and two purchase-labelled actions. It would be misleading to call all reported conversions sales.</p>
          <p>*Across the period, purchase-labelled conversion actions reported approximately 201.48 attributed conversions in total. Google Ads can assign fractional credit under attribution models, and two purchase actions may overlap. This number is <strong>not</strong> presented as 201 completed or unique customer orders.</p>
          <p>Verified ad spend and clicks do not establish the advertiser&apos;s actual sales revenue, return on advertising spend, profit or incremental growth. Transaction-system reconciliation and validated attribution would be required before making those claims.</p>
          <p>Client-identifying account details have been omitted. This page is an advertising-performance evidence snapshot, not an independently verified sales-uplift case study. No original Google Ads dashboard screenshot is represented or claimed here.</p>
        </div>
      </div>
    </section>

    <section className="paper py-16 md:py-24">
      <div className="max-w-[80rem] mx-auto px-4 md:px-6 grid lg:grid-cols-[0.7fr_1.3fr] gap-12 lg:gap-20">
        <h2 className="section-heading section-heading-h2">What advertisers <span className="text-red-italic">should check.</span></h2>
        <div className="space-y-5 text-[var(--rkd-fg-muted)] leading-relaxed">
          <p><strong>Define meaningful outcomes first.</strong> Check which conversions are primary goals and separate purchase, call and qualified-lead actions from page views and engagement.</p>
          <p><strong>Review campaign mix and spend.</strong> Search, Shopping and Performance Max may appear together in an e-commerce account. Their reported results should not be judged by clicks alone.</p>
          <p><strong>Reconcile with business records.</strong> Compare attributed purchase data against orders, refunds, revenue and margins before claiming performance improvements.</p>
          <div className="pt-6"><Link href="/contact?service=google-ads" className="btn-primary">Request a Google Ads review <ArrowRight size={16}/></Link><Link href="/services/google-ads" className="studio-text-link ml-5">Explore Google Ads services <ArrowUpRight size={16}/></Link></div>
        </div>
      </div>
    </section>
  </main>;
}
