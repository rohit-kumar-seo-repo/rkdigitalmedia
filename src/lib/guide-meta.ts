import type { Metadata } from 'next';

const site = 'https://rkdigitalmedia.in';
type Guide = { slug: string; title: string; headline: string; description: string; published: string; modified?: string };

export function guideMetadata({ slug, title, description }: Guide): Metadata {
  const url = `${site}/insights/${slug}`;
  const images = [{ url: `/images/guides/${slug}.jpg`, width: 1200, height: 630, alt: title }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, type: 'article', locale: 'en_IN', url, siteName: 'R.K Digital Media', images },
    twitter: { card: 'summary_large_image', title, description, images: images.map(image => image.url) },
  };
}

export function guideSchema({ slug, headline, description, published, modified = published }: Guide) {
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Article', headline, description, url: `${site}/insights/${slug}`,
    datePublished: published, dateModified: modified, image: [`${site}/images/guides/${slug}.jpg`, `${site}/images/guides/${slug}-4x3.jpg`],
    author: { '@type': 'Person', '@id': `${site}/#rohit-kumar`, name: 'Rohit Kumar', url: `${site}/about` },
    publisher: { '@type': 'Organization', name: 'R.K Digital Media', url: site },
  });
}
