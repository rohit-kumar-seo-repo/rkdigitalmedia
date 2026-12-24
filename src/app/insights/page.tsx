import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { blogPosts } from './blog-posts';
import { priceOf } from '@/data/click-prices';
import './insights.css';

export const metadata: Metadata = {
  title: "Digital Marketing Blog: SEO & Google Ads | R.K Digital Media",
  description: "Practical guides on SEO, Google Ads, Google Business Profile, website development and AI automation for businesses in Noida, Greater Noida and India.",
  keywords: [
    'digital marketing blog Greater Noida',
    'SEO blog India',
    'Google Ads blog',
    'local SEO case studies',
    'AI automation blog',
    'digital marketing insights',
    'marketing agency blog',
  ],
  openGraph: {
    title: 'Digital Marketing Blog: SEO & Google Ads | R.K Digital Media',
    description: 'Practical guides on SEO, Google Ads, Google Business Profile, website development and AI automation for businesses in Noida, Greater Noida and India.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://rkdigitalmedia.in/insights',
    siteName: 'R.K Digital Media',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Digital Marketing Blog | R.K Digital Media',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights & Blog | R.K Digital Media Greater Noida',
    description: 'Practical guides on SEO, Google Ads, Google Business Profile, website development and AI automation for businesses in Noida, Greater Noida and India.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://rkdigitalmedia.in/insights',
  },
};


const indexableBlogPosts = blogPosts.filter(
  (post) => post.slug !== 'google-ads-suspension-recovery-complete-guide'
);

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'R.K Digital Media Insights',
  description: 'Deep dives on SEO, Google Ads, AI automation, local search, and conversion optimization.',
  url: 'https://rkdigitalmedia.in/insights',
  publisher: {
    '@type': 'Organization',
    name: 'R.K Digital Media',
    logo: {
      '@type': 'ImageObject',
      url: 'https://rkdigitalmedia.in/logo.svg',
    },
  },
  blogPost: indexableBlogPosts.map(post => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `https://rkdigitalmedia.in/insights/${post.slug}`,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      '@id': 'https://rkdigitalmedia.in/#rohit-kumar',
      name: 'Rohit Kumar',
      url: 'https://rkdigitalmedia.in/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'R.K Digital Media',
    },
  })),
};

const categories = Array.from(new Set(indexableBlogPosts.map(post => post.category)));
const categoryId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const teaser = ['interior', 'coaching', 'dentist', 'ac', 'salon'].map(priceOf);
const bar = (from: number, to: number) => ({ marginLeft: `${from / 340 * 100}%`, width: `${(to - from) / 340 * 100}%` });

/** Covers for the guides built on our own account data. Each one draws a figure from the guide itself. */
const covers: Record<string, { fact: string; art: JSX.Element }> = {
  'google-ads-smart-campaign-vs-performance-max-vs-search': {
    fact: 'Ad spend for each call tap',
    art: <ul className="cover-bars">{([['Search', 84], ['Performance Max', 109], ['Smart', 164]] as const).map(([name, cost]) =>
      <li key={name}><span>{name}</span><b>₹{cost}</b><i className={name === 'Search' ? 'hot' : ''} style={{ width: `${cost / 1.64}%` }} /></li>)}</ul>,
  },
  'salon-advertising-google-ads-cost': {
    fact: 'Call taps by day of the week',
    art: <ul className="cover-days">{([['M', 2499], ['T', 2649], ['W', 2961], ['T', 2934], ['F', 3020], ['S', 4039], ['S', 4318]] as const).map(([day, taps], n) =>
      <li key={n}>{n === 6 && <b>4,318</b>}<i className={n === 6 ? 'hot' : ''} style={{ height: `${taps / 43.18 * .8}%` }} /><span>{day}</span></li>)}</ul>,
  },
  'negative-keywords-google-ads-examples': {
    fact: 'Searches people really typed',
    art: <ul className="cover-terms"><li>salon near me</li><li className="off">photo studio near me</li><li className="off">cosmetic shop near me</li><li>hair salon near me</li></ul>,
  },
};
const dataGuides = indexableBlogPosts.filter(post => covers[post.slug]);

export default function InsightsPage() {
  return <main id="insights-main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
    <section className="studio-service-hero"><div className="studio-wrap index-hero">
      <div><h1 className="studio-index-title">The marketing<br /><em>field guide.</em></h1>
        <p className="studio-intro">What ads and search really cost Indian businesses, worked out from live accounts and Google’s own price data.</p>
      </div>
      <Link href="/insights/google-ads-management-cost-india#section-2" className="calc-teaser">
        <h2>What does one Google Ads click cost?</h2>
        <ul>{teaser.map(item => <li key={item.id}><span>{item.label}</span><span className="teaser-track"><i style={bar(item.low, item.high)} /></span><b>₹{item.low} to ₹{item.high}</b></li>)}</ul>
        <span className="studio-text-link">Try the calculator with your budget <ArrowRight size={17} aria-hidden="true" /></span>
      </Link>
    </div></section>
    <section className="studio-paper studio-section"><div className="studio-wrap">
      <h2>Worked out from real accounts</h2>
      <div className="data-guides">{dataGuides.map(post => <Link href={'/insights/' + post.slug} key={post.slug}>
        <div className="cover"><span>{covers[post.slug].fact}</span>{covers[post.slug].art}</div>
        <h3>{post.title}</h3><p>{post.excerpt}</p><small>{post.readTime} read</small>
      </Link>)}</div>
      <nav className="topic-nav" aria-label="Browse guides by topic">{categories.map(name => <a key={name} href={'#' + categoryId(name)}>{name}</a>)}</nav>
      {categories.map(name => <section className="guide-group" id={categoryId(name)} key={name}><h2>{name}</h2>
        <div>{indexableBlogPosts.filter(post => post.category === name && !covers[post.slug]).map(post => <Link href={'/insights/' + post.slug} key={post.slug} className="guide-link">
          <div><h3>{post.title.split(' | ')[0]}</h3><p>{post.excerpt}</p></div><small>{post.readTime} read</small><ArrowUpRight aria-hidden="true" size={18} />
        </Link>)}</div>
      </section>)}
      <div className="ask-strip"><div><h2>Didn’t find your question?</h2><p>Send it on WhatsApp. We reply between 10 am and 8 pm, every day.</p></div>
        <a href="https://wa.me/919871530594?text=Hi%20R.K.%20Digital%20Media%2C%20I%20have%20a%20question%20about%20marketing%20my%20business%3A%20" target="_blank" rel="noopener noreferrer" className="studio-primary"><MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp</a></div>
    </div></section>
  </main>;
}
