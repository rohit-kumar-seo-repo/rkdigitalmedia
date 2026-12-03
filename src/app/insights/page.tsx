import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { blogPosts } from './blog-posts';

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
  (post) => post.slug !== 'google-ads-suspension-recovery-complete-guide' && post.slug !== 'google-ads-suspension-recovery-guide'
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

const featured = indexableBlogPosts.find(post => post.slug === 'google-ads-management-cost-india')!;
const categories = Array.from(new Set(indexableBlogPosts.map(post => post.category)));
const categoryId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function InsightsPage() {
  return <main id="insights-main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
    <section className="studio-service-hero"><div className="studio-wrap index-hero">
      <div><p className="studio-kicker"><span /> R.K Digital Media insights</p><h1 className="studio-index-title">The marketing<br /><em>field guide.</em></h1>
        <p className="studio-intro">Practical advice on buying ads, improving search visibility and following up with the people who find your business.</p>
      </div>
      <Link href={'/insights/' + featured.slug} className="featured-guide"><span className="studio-kicker">Featured guide · {featured.readTime} read</span>
        <h2>{featured.title.split(' | ')[0]}</h2><span className="studio-text-link">Read the guide <ArrowUpRight size={17} /></span>
      </Link>
    </div></section>
    <section className="studio-paper studio-section"><div className="studio-wrap">
      <nav className="topic-nav" aria-label="Browse guides by topic">{categories.map(name => <a key={name} href={'#' + categoryId(name)}>{name}</a>)}</nav>
      {categories.map(name => <section className="guide-group" id={categoryId(name)} key={name}><h2>{name}</h2>
        <div>{indexableBlogPosts.filter(post => post.category === name).map(post => <Link href={'/insights/' + post.slug} key={post.slug} className="guide-link">
          <div><h3>{post.title.split(' | ')[0]}</h3><p>{post.excerpt}</p></div><small>{post.readTime} read</small><ArrowUpRight aria-hidden="true" size={18} />
        </Link>)}</div>
      </section>)}
    </div></section>
  </main>;
}
