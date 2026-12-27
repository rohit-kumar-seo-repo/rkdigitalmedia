import type { ReactNode } from 'react';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { withLinks } from '@/components/InsightArticle';
import { DataTable } from '@/components/figures';
import { inr } from '@/data/click-prices';

type SearchPrice = [phrase: string, searches: number, low: number, high: number];
type Block = { title: string; paragraphs?: string[]; visual?: ReactNode; after?: string[] };
type Props = {
  slug: string; service: string; description: string;
  prices: { title: string; rows: SearchPrice[]; after: string[] };
  blocks: Block[]; faqTitle: string; faqs: [question: string, answer: string][];
};

/** Prices, rules and questions for one industry page. Prices: Google Keyword Planner, India, whole rupees. */
export default function IndustryGuide({ slug, service, description, prices, blocks, faqTitle, faqs }: Props) {
  const url = `https://rkdigitalmedia.in/industries/${slug}`;
  const sections: Block[] = [
    {
      title: prices.title,
      paragraphs: ['These are Google’s own estimates for India, checked in Keyword Planner on 26 December 2026. The price is what advertisers pay for one click on an ad at the top of the page.'],
      visual: <DataTable title="Searches and click prices" head={['Search', 'Searches a month', 'Price per click']}
        rows={prices.rows.map(([phrase, searches, low, high]) => [phrase, inr(searches), `₹${inr(low)} to ₹${inr(high)}`])}
        note="Searches a month is Google’s average for the last 12 months across India." />,
      after: prices.after,
    },
    ...blocks,
  ];
  return <>
    <BreadcrumbSchema section="Services" href="/services" title={service} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Service', name: service, description, url, serviceType: 'Digital marketing',
      provider: { '@id': 'https://rkdigitalmedia.in/#organization' },
      areaServed: ['Noida', 'Greater Noida', 'Ghaziabad', 'Delhi', 'Gurugram', 'Faridabad'].map(name => ({ '@type': 'City', name })),
    }) }} />
    <section className="paper industry-more"><div className="studio-wrap article-body">
      {sections.map(block => <section key={block.title}>
        <h2>{block.title}</h2>
        <div>
          {block.paragraphs?.map(text => <p key={text}>{withLinks(text)}</p>)}
          {block.visual && <div className="article-visual">{block.visual}</div>}
          {block.after?.map(text => <p key={text}>{withLinks(text)}</p>)}
        </div>
      </section>)}
      <section>
        <h2>{faqTitle}</h2>
        <div>{faqs.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{withLinks(answer)}</p></div>)}</div>
      </section>
    </div></section>
  </>;
}
