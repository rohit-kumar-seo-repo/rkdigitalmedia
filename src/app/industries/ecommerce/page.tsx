import type { Metadata } from 'next';
import Link from 'next/link';
import IndustryGuide from '@/components/IndustryGuide';
import { ArrowRight, ShoppingCart, Package, CreditCard, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: "E-commerce Marketing & Shopping Ads | R.K Digital Media",
  description: "E-commerce marketing for online stores and D2C brands: Google Shopping, Performance Max, product-page SEO, conversion optimisation and retention.",
  alternates: { canonical: 'https://rkdigitalmedia.in/industries/ecommerce' },
  openGraph: {
    images: ['/og-image.jpg'],
    title: 'E-commerce Marketing & Shopping Ads | R.K Digital Media',
    description: 'E-commerce marketing for online stores and D2C brands: Shopping Ads, Performance Max, product SEO, conversion optimisation and retention.',
    type: 'website',
    url: 'https://rkdigitalmedia.in/industries/ecommerce',
    siteName: 'R.K Digital Media',
  },
};

export default function EcommerceIndustryPage() {
  return (
    <>
      <main>
        <section className="studio-service-hero"><div className="studio-wrap pillar-intro">
          <div><p className="studio-kicker"><span /> Industries</p><h1>E-commerce <span className="text-red-italic">Marketing</span></h1><p className="studio-intro">D2C brands and online stores. Shopping Ads, Performance Max, product-page SEO and conversion improvements guided by margin, stock and order-quality data.</p>
            <div className="studio-actions"><Link className="studio-primary" href="/contact">Discuss your project <ArrowRight size={16} /></Link><a className="studio-text-link" href="#related-services-heading">Explore services ↓</a></div>
          </div>
          <aside className="scope-sheet journey-sheet"><h2>The customer journey</h2>
            <ol><li><span>01</span>Discover a product</li><li><span>02</span>Compare price and delivery</li><li><span>03</span>Complete the order</li></ol>
          </aside>
        </div></section>

        <section className="paper py-16 md:py-24">
          <div className="studio-wrap industry-plan">
            <div>
              <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-6" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
                What We Deliver for E-commerce
              </h2>
              <div className="space-y-6 text-body text-[var(--rkd-fg-muted)]" style={{ lineHeight: '1.8' }}>
                <p>Check Merchant Center diagnostics, product titles, attributes, availability and landing-page consistency before scaling Shopping or Performance Max campaigns.</p>
                <p>Prioritise product and category pages with useful search demand. Improve crawl paths, internal links, product details and structured data where the page content supports it.</p>
                <p>Review mobile product pages, delivery and returns information, checkout friction and customer questions. Recommend retention tools only when they fit the store&apos;s existing stack and consent practices.</p>
                <p>Test product demonstrations, customer-approved UGC and lifestyle creative against a clear hypothesis. Use order value, margin, cancellations and returns alongside ad-platform revenue.</p>
                <p>For a growing catalogue, segment by product margin, stock status and seasonality so budget decisions account for operational constraints as well as clicks.</p>
              </div>
              <div className="mt-8 pt-8 border-t border-[var(--rkd-border)] grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Shopping Ads / PMax', 'Product & Category SEO', 'Checkout Review', 'Creative Testing'].map((tech) => (
                  <div key={tech} className="text-center p-4 bg-[var(--rkd-bg)] rounded-xl">
                    <p className="font-montserrat font-semibold text-[var(--rkd-fg)] text-sm">{tech}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <IndustryGuide
          slug="ecommerce" service="E-commerce Marketing"
          description="Google Shopping, Performance Max, product page SEO and store improvements for online shops and D2C brands in India."
          prices={{
            title: 'What shoppers search, and what a click costs',
            rows: [['mattress online', 14800, 7, 57], ['gold jewellery online', 8100, 1, 18], ['silk sarees online', 5400, 1, 15], ['office chair online', 5400, 2, 22], ['protein powder online', 480, 8, 71], ['diamond ring online', 320, 6, 40]],
            after: ['Jewellery and sari clicks look cheap until you count orders. If 1 visitor in 100 buys, an ₹18 click makes each order cost ₹1,800 in ads. Compare that with the margin on the item before you raise the budget.'],
          }}
          blocks={[
            { title: 'Put the product feed right first', paragraphs: [
              'Shopping ads are built from your product feed, so mistakes in the feed show up in the ad. Google’s [product data rules](https://support.google.com/merchants/answer/7052112?hl=en) say the price and availability you submit must match the product page and the checkout.',
              'Check your ten best sellers by hand. Compare the title, price, stock and photo in the feed with the live page on a phone. Then look at delivery charges, because a price that changes at checkout loses the sale you paid for.',
              'Add [product structured data](https://developers.google.com/search/docs/appearance/structured-data/product) to those pages as well. It lets Google show the price, availability and ratings in the normal, unpaid results.',
            ] },
            { title: 'The month shoppers turn up', paragraphs: ['Searches for “gold jewellery online” went from 5,400 in June 2026 to 14,800 in November, around Dhanteras and the wedding season. Google shows this month by month for any product you sell. Look yours up before you fix a yearly budget, and have the stock and product pages ready a month early.'] },
          ]}
          faqTitle="Questions store owners ask"
          faqs={[
            ['How much can I pay for a click?', 'Multiply the profit on an order by the share of visitors who buy. A ₹1,500 order with a 40% margin leaves ₹600. If 1 visitor in 50 buys, you break even at ₹12 a click. Anything above that loses money unless the customer comes back.'],
            ['Shopping ads or Performance Max?', 'Performance Max can show your products on [Search, YouTube, Display, Discover, Gmail and Maps](https://support.google.com/google-ads/answer/10724817?hl=en) from one campaign. A standard Shopping campaign gives you more control over where the money goes. Our [comparison of campaign types](/insights/google-ads-campaign-types) explains when each one fits.'],
            ['Do I still need SEO if I run Shopping ads?', 'Yes, for category pages. Someone searching “office chair online” wants to compare a range, and a good category page can bring those visits without paying for each click. Start with the categories that have the best margin.'],
          ]}
        />

        <section className="py-16 md:py-24 bg-[var(--rkd-bg)]">
          <div className="max-w-[80rem] mx-auto px-4 md:px-6 text-center">
            <h2 className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: '1.25' }}>
              Let&apos;s Audit Your Store
            </h2>
            <a href="/contact" className="btn-primary group inline-flex">
              Book Free Audit
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </section>
      <section className="paper py-16 md:py-20" aria-labelledby="related-services-heading">
        <div className="max-w-[80rem] mx-auto px-4 md:px-6">
          <h2 id="related-services-heading" className="font-montserrat font-semibold text-[var(--rkd-fg)] mb-8" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', lineHeight: '1.25' }}>Explore relevant services and guides</h2>
          <nav aria-label="Related services and guides" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link href="/services/google-ads" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Google Shopping and Performance Max Campaigns<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/seo" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">E-commerce SEO Services<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/services/web-development" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Website Development and Conversion Foundations<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/insights/google-ads-campaign-types" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Compare Google Ads Campaign Types<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/contact" className="rounded-xl border border-[var(--rkd-border)] bg-[var(--rkd-card)] p-4 text-sm font-medium text-[var(--rkd-fg)] hover:border-[var(--rkd-primary)] hover:text-[var(--rkd-primary)] transition-colors">Discuss E-commerce Growth<ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </nav>
        </div>
      </section>
      </main>
    </>
  );
}
