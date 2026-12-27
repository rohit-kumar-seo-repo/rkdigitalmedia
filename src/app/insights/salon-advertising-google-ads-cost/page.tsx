import InsightArticle from '@/components/InsightArticle';
import { Bars, DataTable, Hours } from '@/components/figures';
import { guideMetadata, guideSchema } from '@/lib/guide-meta';

const guide = {
  slug: 'salon-advertising-google-ads-cost',
  title: 'Salon Advertising on Google: Real Costs From 7 Accounts',
  headline: 'Salon Advertising on Google: What ₹25.7 Lakh Bought',
  description: 'Salon advertising costs from seven Indian salon and spa Google Ads accounts: what a click and a call cost, and the hours and days when customers ring.',
  published: '2026-12-24', modified: '2026-12-27',
};
export const metadata = guideMetadata(guide);

const callsPer100 = [0.2, 0.5, 1, 0.4, 0.4, 0.3, 0.5, 0.6, 1.4, 5.6, 10.2, 8.6, 8, 7.5, 7.6, 8, 8.4, 7.9, 7.8, 8.2, 7.9, 0.6, 1.2, 1.4];

export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: guideSchema(guide) }} /><InsightArticle
    category="GOOGLE ADS"
    title={guide.headline}
    intro="We added up almost two years of Google Ads spending in seven Indian salon and spa accounts. This guide shows what the clicks and calls cost, when customers ring, and what we would check first if the salon were yours."
    readTime="6 min"
    updated="December 27, 2026"
    review={{ source: '/insights/salon-advertising-google-ads-cost', href: '/insights/google-ads-management-cost-india#section-2', label: 'Try the cost calculator' }}
    toc={['What the money paid for', 'What a salon click costs', 'The hours and days people ring', 'How much a salon should spend', 'Where Instagram fits', 'Five things to check first', 'Questions salon owners ask', 'How we counted']}
    sections={[
      {
        label: 'RESULTS', title: 'What ₹25.7 lakh of salon advertising paid for',
        paragraphs: ['All seven accounts are linked to our Google Ads manager account. Between 1 January 2025 and 23 December 2026 they spent ₹25,74,773 together. That is roughly one tap on the call button for every ₹115.'],
        visual: <DataTable title="Seven salon and spa accounts, added together" head={['', 'Total', 'Average cost']} rows={[
          ['Clicks on ads', '2,98,423', '₹8.63 each'],
          ['Taps on the call button', '22,420', '₹115 each'],
          ['Taps for directions', '93,085', '₹28 each'],
        ]} note="Each average divides the full ₹25,74,773 by that row, so the two kinds of tap share the same money." />,
        after: [
          'A call tap means somebody pressed the button. Google cannot tell us whether the salon picked up or whether the caller booked. Your appointment book has to answer that part.',
          'Directions taps look cheap, and some of those people do walk in. Others are only checking how far away you are. We read them as interest and judge the ads on calls.',
        ],
      },
      {
        label: 'CLICK PRICES', title: 'What a salon click costs on Google',
        paragraphs: [
          'Google’s Keyword Planner puts a top-of-page click for “salon near me” at ₹9 to ₹43. In these accounts that exact search cost ₹9.6 a click on average, over 3,119 clicks. Spa searches cost about twice as much.',
        ],
        visual: <Bars title="Average price paid per click, Search campaigns" rows={[
          { label: 'spa near me', value: 20.9, display: '₹20.9', hot: true, tip: '1,758 clicks' },
          { label: 'beauty parlour near me', value: 14, display: '₹14.0', tip: '1,120 clicks' },
          { label: 'parlour near me', value: 12.1, display: '₹12.1', tip: '1,276 clicks' },
          { label: 'barber shop near me', value: 10.2, display: '₹10.2', tip: '221 clicks' },
          { label: 'salon near me', value: 9.6, display: '₹9.6', tip: '3,119 clicks' },
          { label: 'unisex salon near me', value: 9.5, display: '₹9.5', tip: '405 clicks' },
          { label: 'hair salon near me', value: 9.1, display: '₹9.1', tip: '1,015 clicks' },
        ]} note="Three to six accounts bid on each of these searches. The averages combine them." />,
        after: [
          'If you run a salon and a spa under one roof, give each its own campaign and budget. On a shared budget the dearer spa clicks can eat the money meant for haircuts, and the totals will hide it.',
          'Look at the wording too. In the Search campaigns, 80% of the clicks Google listed by search used “near me”, “nearby” or something similar. Across all campaigns, 99% of clicks came from a phone. Your ad is being read by someone who is out, holding a phone, and choosing between the places closest to them. Your location, opening hours and phone number do more work than a long page about your services.',
        ],
      },
      {
        label: 'TIMING', title: 'The hours and days when people ring a salon',
        paragraphs: ['From 10 in the morning until 9 at night, 7 to 10 of every 100 clicks led to a call tap. Between 9 at night and 9 in the morning the figure fell to about 1.'],
        visual: <><Hours title="Call taps per 100 ad clicks, by hour" values={callsPer100} hot={10} unit="call taps per 100 clicks" note="Most of these ads were set to run mainly in business hours, so the night figures rest on fewer clicks." />
          <Bars title="Call taps by day of the week" rows={[
            { label: 'Sunday', value: 4318, display: '4,318', hot: true }, { label: 'Saturday', value: 4039, display: '4,039' }, { label: 'Friday', value: 3020, display: '3,020' },
            { label: 'Wednesday', value: 2961, display: '2,961' }, { label: 'Thursday', value: 2934, display: '2,934' }, { label: 'Tuesday', value: 2649, display: '2,649' }, { label: 'Monday', value: 2499, display: '2,499' },
          ]} /></>,
        after: [
          'Ads that ran between 9 pm and 9 am used ₹1,31,948 and brought 210 call taps. That is ₹628 a tap, against ₹110 during the day. An [ad schedule](https://support.google.com/google-ads/answer/6372656?hl=en) fixes this in a few minutes, and the money moves to hours when somebody can answer.',
          'Sunday brought 73% more call taps than Monday. If one person covers both the desk and the chair, Sunday morning is when calls will be missed.',
        ],
      },
      {
        label: 'BUDGET', title: 'How much a salon should spend on Google Ads',
        paragraphs: [
          'Start from calls. In the Search campaigns a call tap cost ₹84 on average. The best account paid ₹50 and the worst paid ₹164. On ₹15,000 a month, that is about 300 call taps at the low end, 180 at the average and 90 at the high end.',
          'Then be honest about what happens next. Say half of those taps turn into a real conversation, and one caller in four books. At ₹84 a tap, each booking costs ₹672 in ads. A single haircut will not cover that. A colour appointment, a bridal package or a client who returns every month will.',
          'The half and the one in four are our example. Count your own for two weeks and put them in. The [Google Ads cost calculator](/insights/google-ads-management-cost-india#section-2) will do the click part for you.',
        ],
      },
      {
        label: 'SOCIAL', title: 'Where Instagram fits in salon advertising',
        paragraphs: [
          'Google catches people who want a salon today. Instagram shows your work to people who don’t need one yet. A salon has better pictures to post than most businesses, so it is worth doing, but plan for uneven results.',
          'A small business account we run posted 70 reels between 24 August and 23 December 2026. They got 16,419 views in total. Half of the reels got 127 views or fewer, and the best one reached 4,045. Five reels brought in 54% of all the views. Over the same months, photo posts had a middle value of 13 views.',
          'It is a marketing account, so yours will behave differently. The pattern is still useful: post reels ahead of photos, keep going when most stay quiet, and keep the money for bookings on Google.',
        ],
      },
      {
        label: 'CHECKLIST', title: 'Five things to check first in a salon’s Google Ads account',
        bullets: [
          'The ad schedule. Switch ads off for the hours when nobody can answer the phone.',
          'What Google is counting. In these accounts most “conversions” were directions taps. Our comparison of [Smart, Performance Max and Search campaigns](/insights/google-ads-smart-campaign-vs-performance-max-vs-search) shows how to check yours.',
          'Salon and spa budgets, if you offer both.',
          'Other salons’ names in your search terms. They took about 7% of the Search spend here. We list what to block in [negative keywords with real examples](/insights/negative-keywords-google-ads-examples).',
          'The phone itself. Ring your own number at 11 am on a Sunday and see who picks up.',
        ],
      },
      {
        label: 'FAQ', title: 'Questions salon owners ask',
        subsections: [
          { title: 'Can a small parlour start with ₹5,000 a month?', paragraphs: ['Yes, if you keep it to a few “near me” searches around your shop. At ₹9.6 to ₹14 a click, ₹5,000 buys about 350 to 520 clicks. That is enough to learn whether people call.'] },
          { title: 'Is Google or Instagram better for salon advertising?', paragraphs: ['Use Google when you have empty chairs this week, because those people are already looking. Use Instagram to show your work and stay in the minds of regular clients.'] },
          { title: 'Should I advertise on my own salon’s name?', paragraphs: ['It is cheap. In these accounts, clicks on the salon’s own brand name cost ₹7.2 on average, against ₹12.6 for “near me” searches. Many of those people would have found you anyway, so keep it in a separate campaign with a small budget and don’t count those calls as new customers.'] },
        ],
      },
      {
        label: 'METHOD', title: 'How we counted',
        paragraphs: ['The figures come straight from Google Ads for seven salon and spa accounts in India, in rupees, from 1 January 2025 to 23 December 2026. They cover Search, Performance Max and Smart campaigns. We added the accounts together and left out business names to protect the owners. The accounts are linked to our manager account, which does not mean we ran every one of them for the whole period. Seven accounts can show you a pattern. They cannot promise you a price.'],
      },
    ]}
    ctaTitle="Want to know what your salon is paying per call?"
    ctaText="Tell us your area and your monthly budget. We’ll look at the account with you, starting with the schedule, the search terms and what Google counts as a conversion."
  /></>;
}
