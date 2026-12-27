import { enquiryHref } from '@/lib/service-finder';
import Image from 'next/image';
import Link from 'next/link';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import RelatedLinks from '@/components/RelatedLinks';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Clock, MessageCircle, Phone } from 'lucide-react';

export type ArticleSection={label:string;title:string;paragraphs?:string[];bullets?:string[];subsections?:{title:string;paragraphs?:string[];bullets?:string[]}[];callout?:{title:string;text:string};visual?:ReactNode;after?:string[]};
export type InsightArticleProps={category:string;location?:string;title:string;intro:string;readTime:string;updated:string;toc:string[];sections:ArticleSection[];ctaTitle?:string;ctaText?:string;review?:{source:string;href:string;label:string}};

type ContextualLinkRule={phrase:string;href:string};

const contextualLinkRules:Record<string,ContextualLinkRule[]> = {
  'SEO STRATEGY': [
    {phrase:'Paid search',href:'/services/google-ads'},
    {phrase:'Google Ads',href:'/services/google-ads'},
    {phrase:'SEO',href:'/services/seo'},
    {phrase:'campaign types',href:'/insights/google-ads-campaign-types'},
  ],
  'LOCAL SEO': [
    {phrase:'Google Business Profile',href:'/services/gmb'},
    {phrase:'local SEO',href:'/services/seo'},
    {phrase:'SEO',href:'/services/seo'},
    {phrase:'Google Business Profile optimization',href:'/insights/gmb-optimization-map-pack-checklist-50-steps'},
  ],
  'GOOGLE ADS': [
    {phrase:'Google Ads',href:'/services/google-ads'},
    {phrase:'campaign types',href:'/insights/google-ads-campaign-types'},
    {phrase:'lead generation',href:'/insights/google-ads-for-lead-generation'},
    {phrase:'small businesses',href:'/insights/google-ads-for-small-businesses'},
  ],
  'AI AUTOMATION': [
    {phrase:'AI automation',href:'/services/ai-automation'},
    {phrase:'workflow',href:'/process'},
  ],
  'WEBSITE DEVELOPMENT': [
    {phrase:'website development',href:'/services/web-development'},
    {phrase:'SEO',href:'/services/seo'},
    {phrase:'Google Ads',href:'/services/google-ads'},
  ],
};

/** Text written with [label](href) links. */
export function withLinks(text:string){
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part,i)=>{
    const link=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if(!link) return part;
    return link[2].startsWith('http') ? <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a> : <Link key={i} href={link[2]}>{link[1]}</Link>;
  });
}

function renderContextualParagraph(text:string, category:string, usedLinks:Set<string>, title:string){
  if(text.includes('](')) return withLinks(text);
  if(title.toLowerCase().includes('suspension') || title.toLowerCase().includes('circumventing') || title.toLowerCase().includes('suspicious payment')) return text;
  const rules=contextualLinkRules[category] || [];
  const normalizedTitle=title.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  const rule=rules.find(item=>{
    const targetSlug=item.href.split('/').pop() || '';
    const isSelfLink=item.href.startsWith('/insights/') && normalizedTitle.includes(targetSlug);
    return !isSelfLink && !usedLinks.has(item.href) && text.toLowerCase().includes(item.phrase.toLowerCase());
  });
  if(!rule) return text;
  const index=text.toLowerCase().indexOf(rule.phrase.toLowerCase());
  if(index<0) return text;
  usedLinks.add(rule.href);
  return <>{text.slice(0,index)}<Link href={rule.href}>{text.slice(index,index+rule.phrase.length)}</Link>{text.slice(index+rule.phrase.length)}</>;
}

function getServiceHref(category:string,title:string){
  const normalized=(category+' '+title).toLowerCase();
  if(normalized.includes('suspension') || normalized.includes('circumventing') || normalized.includes('suspicious payment')) return 'https://adssuspensionrecovery.com/';
  if(normalized.includes('google business profile') || normalized.includes('gmb') || normalized.includes('map pack')) return '/services/gmb';
  if(category==='AI AUTOMATION' || normalized.includes('automation')) return '/services/ai-automation';
  if(category==='LOCAL SEO' || category==='SEO STRATEGY' || normalized.includes('local seo')) return '/services/seo';
  if(category==='GOOGLE ADS' || normalized.includes('ppc') || normalized.includes('google ads')) return '/services/google-ads';
  if(normalized.includes('website') || normalized.includes('web development')) return '/services/web-development';
  return '/contact';
}

function getRelatedResources(category:string,title:string){
  const normalized=title.toLowerCase();

  if(category==='GOOGLE ADS'){
    if(normalized.includes('suspension') || normalized.includes('circumventing') || normalized.includes('suspicious payment')){
      return [
        ['https://adssuspensionrecovery.com/','AdsSuspensionRecovery.com — Specialist Recovery'],
        ['https://adssuspensionrecovery.com/google-ads-suspended/','Google Ads Suspension Recovery Process'],
        ['/services/google-ads','Google Ads Services'],
        ['/case-studies/google-ads-recovery','Google Ads Recovery Case Study'],
      ];
    }


    const items=[
      ['/insights/google-ads-management-cost-india','Google Ads cost calculator and agency fees in India'],
      ['/services/google-ads','Google Ads Services'],
      ['/insights/negative-keywords-google-ads-examples','Negative keywords: examples from 4,866 real searches'],
      ['/insights/google-ads-smart-campaign-vs-performance-max-vs-search','Smart, Performance Max or Search: what each one cost'],
      ['/insights/salon-advertising-google-ads-cost','Salon advertising on Google: real costs'],
      ['/insights/google-ads-campaign-types','Google Ads Campaign Types'],
      ['/insights/google-ads-for-small-businesses','Google Ads for Small Businesses'],
      ['/insights/google-ads-for-lead-generation','Google Ads for Lead Generation'],
      ['/insights/google-ads-management-services','Google Ads Management Services'],
      ['/insights/google-ads-agency-noida','Google Ads Agency in Noida'],
      ['/insights/ppc-services-india','PPC Services in India'],
      ['/insights/google-ads-expert-delhi','Google Ads Agency in Delhi'],
      ['/insights/google-ads-offline-conversions-2026','Google Ads Offline Conversions'],
    ];
    return items;
  }

  if(category==='LOCAL SEO'){
    return [
      ['/services/gmb','Google Business Profile Management in Noida'],
      ['/services/seo','SEO Services'],
      ['/insights/gmb-optimization-map-pack-checklist-50-steps','Google Business Profile Optimization Checklist'],
      ['/insights/google-business-profile-cost-india','Google Business Profile Management Cost in India'],
      ['/insights/google-business-profile-ga4-integration','Google Business Profile and GA4'],
    ].filter(([href])=>!normalized.includes(href.split('/').pop()!.replace(/-/g,' ')));
  }

  if(category==='SEO STRATEGY'){
    return [
      ['/services/seo','SEO Company in Noida'],
      ['/insights/seo-services-cost-noida','SEO Services Cost in Noida'],
      ['/insights/seo-company-noida-how-to-choose','How to Choose an SEO Company in Noida'],
      ['/insights/seo-vs-paid-ads-2025-which-wins','SEO vs Paid Ads for Greater Noida Businesses'],
    ].filter(([href])=>!normalized.includes(href.split('/').pop()!.replace(/-/g,' ')));
  }

  if(category==='AI AUTOMATION'){
    return [
      ['/services/ai-automation','AI Automation Services'],
      ['/insights/ai-automation-lead-generation-5-workflows','AI Automation for Lead Generation'],
      ['/process','Our Process'],
      ['/contact','Contact R.K Digital Media'],
    ].filter(([href])=>!normalized.includes(href.split('/').pop()!.replace(/-/g,' ')));
  }

  if(category==='WEBSITE DEVELOPMENT' || normalized.includes('website development') || normalized.includes('web development')){
    return [
      ['/services/web-development','Website Development Services'],
      ['/insights/how-to-choose-website-development-company-noida','How to Choose a Website Development Company in Noida'],
      ['/insights/website-development-cost-noida','Website Development Cost in Noida'],
      ['/services/seo','SEO Services'],
      ['/services/google-ads','Google Ads Services'],
    ];
  }

  return [];
}

export default function InsightArticle({category,location,title,intro,readTime,updated,toc,sections,review,ctaTitle='Want help putting this into practice?',ctaText='R.K Digital Media works on practical search, paid advertising and digital growth systems. Start with a conversation about your actual goals—not a generic package.'}:InsightArticleProps){
const usedLinks=new Set<string>();
const serviceHref=getServiceHref(category,title);
const relatedResources=getRelatedResources(category,title);
const contactHref = review ? enquiryHref(review.source) : serviceHref.startsWith('http') ? serviceHref : '/contact';
return <main id="insight-article">
  <BreadcrumbSchema section="Insights" href="/insights" title={title} />
  <section className="studio-service-hero"><div className="studio-wrap">
    <nav className="studio-crumb" aria-label="Breadcrumb"><Link href="/insights" className="inline-flex items-center gap-2"><ArrowLeft size={15} /> Insights</Link></nav>
    <div className="article-heading">
      <div><p className="studio-kicker"><span /> {category}{location && ' · ' + location}</p><h1>{title}</h1>
        <p className="studio-intro">{intro}</p>
        {review && <div className="studio-actions">
          <Link href={contactHref} className="studio-primary">Request a Google Ads review <ArrowRight size={16} /></Link>
          <Link href={review.href} className="studio-text-link">{review.label} {review.href.startsWith('#') ? '↓' : '↗'}</Link>
        </div>}
        <div className="article-byline"><Link href="/about">By Rohit Kumar</Link><span><Clock size={14} /> {readTime} read</span><span>Updated {updated}</span></div>
      </div>
      <nav aria-labelledby="guide-index" className="scope-sheet contents-sheet"><h2 id="guide-index">Inside this guide</h2>
        <ol>{toc.map((item,i) => <li key={item}><a href={`#section-${i}`}><span>{String(i+1).padStart(2,'0')}</span>{item}</a></li>)}</ol>
      </nav>
    </div>
  </div></section>
  <section className="article-shell paper"><div className="article-columns">
    <article className="article-body">
      {sections.map((s,i)=><section id={`section-${i}`} key={s.title}>
        <h2>{s.title}</h2>
        {s.paragraphs?.map(p=><p key={p}>{renderContextualParagraph(p,category,usedLinks,title)}</p>)}
        {s.bullets&&<ul>{s.bullets.map(b=><li key={b}>{withLinks(b)}</li>)}</ul>}
        {s.subsections?.map(sub=><div key={sub.title}><h3>{sub.title}</h3>
          {sub.paragraphs?.map(p=><p key={p}>{renderContextualParagraph(p,category,usedLinks,title)}</p>)}
          {sub.bullets&&<ul>{sub.bullets.map(b=><li key={b}>{withLinks(b)}</li>)}</ul>}
        </div>)}
        {s.visual&&<div className="article-visual">{s.visual}</div>}
        {s.after?.map(p=><p key={p}>{renderContextualParagraph(p,category,usedLinks,title)}</p>)}
        {s.callout&&<aside className="article-callout"><strong>{s.callout.title}</strong><p>{s.callout.text}</p></aside>}
      </section>)}
      <div className="article-author">
        <Image src="/images/founder-rohit-kumar-clean.webp" alt="Rohit Kumar" width={84} height={84} unoptimized />
        <p><strong>Written by Rohit Kumar</strong>Founder of R.K Digital Media, Greater Noida. Certified by Google in Search, Display and AI-powered Performance Ads. <Link href="/about#certifications">See the certificates</Link></p>
      </div>
      <div className="article-cta">
        <h2>{ctaTitle}</h2><p>{ctaText}</p>
        <div><Link href={contactHref} className="studio-primary">{review ? 'Request a Google Ads review' : serviceHref.startsWith('http') ? 'Visit the specialist recovery site' : 'Discuss your requirements'} <ArrowRight size={17}/></Link>
          <a href="tel:+919871530594" className="studio-text-link"><Phone size={16}/> +91 98715 30594</a></div>
      </div>
      {relatedResources.length>0&&<div className="article-related"><h2>Read next</h2><RelatedLinks items={relatedResources}/></div>}
      <Link href="/insights" className="studio-text-link"><ArrowLeft size={16}/> All guides</Link>
    </article>
    <aside className="article-rail" aria-label="Guide contents and contact">
      <nav aria-label="Jump to a section"><ol>{toc.map((item,i)=><li key={item}><a href={`#section-${i}`}>{item}</a></li>)}</ol></nav>
      <div><strong>Rather ask a person?</strong><p>We answer calls and WhatsApp every day, 10 am to 8 pm.</p>
        <a href="tel:+919871530594" className="studio-primary"><Phone size={16}/> Call us</a>
        <a href="https://wa.me/919871530594" target="_blank" rel="noopener noreferrer" className="studio-text-link"><MessageCircle size={16}/> WhatsApp</a></div>
    </aside>
  </div></section>
</main>}
