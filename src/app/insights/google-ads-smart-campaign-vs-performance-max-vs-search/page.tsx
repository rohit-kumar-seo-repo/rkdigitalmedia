import InsightArticle from '@/components/InsightArticle';
import { Bars, DataTable, Split } from '@/components/figures';
import { guideMetadata, guideSchema } from '@/lib/guide-meta';

const guide = {
  slug: 'google-ads-smart-campaign-vs-performance-max-vs-search',
  title: 'Google Ads Smart Campaign vs Performance Max vs Search',
  headline: 'Google Ads Smart Campaign, Performance Max or Search: What Each One Cost',
  description: 'Google Ads Smart campaigns are giving way to Performance Max. See what Smart, Performance Max and Search cost per call in seven Indian accounts.',
  published: '2026-12-24',
};
export const metadata = guideMetadata(guide);

export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: guideSchema(guide) }} /><InsightArticle
    category="GOOGLE ADS"
    title={guide.headline}
    intro="Google’s help pages now send new advertisers to Performance Max where they used to offer a Google Ads Smart campaign. If yours is still running, you will need to pick a replacement at some point. We compared all three types in seven salon and spa accounts to see what each one paid for a call."
    readTime="5 min"
    updated="December 24, 2026"
    review={{ source: '/insights/google-ads-smart-campaign-vs-performance-max-vs-search', href: '/insights/google-ads-management-cost-india#section-2', label: 'Try the cost calculator' }}
    toc={['What Google changed', 'What each type cost us', 'What “conversions” really counted', 'Which one to choose', 'How to move off Smart', 'Common questions', 'How we counted']}
    sections={[
      {
        label: 'NEWS', title: 'What changed for the Google Ads Smart campaign',
        paragraphs: [
          'In December 2026 Google put a new note on its [Smart campaign help page](https://support.google.com/google-ads/answer/7652860). It says Smart campaigns have been upgraded to Performance Max, and it points anyone starting a new campaign there. [PPC Land](https://ppc.land/googles-easiest-ad-campaign-now-comes-with-a-forwarding-address/) found the note on 14 of the 16 English help pages it checked on 23 December.',
          'Smart campaigns that already exist can still be managed, and Google has not given an end date. So there is no emergency. We would still start the replacement now, while the old campaign is running and gives you something to compare with.',
        ],
      },
      {
        label: 'COSTS', title: 'What Smart, Performance Max and Search campaigns cost per call',
        paragraphs: ['These accounts spent ₹25.7 lakh between January 2025 and 23 December 2026. We split that by campaign type and divided each part by the number of taps on the call button.'],
        visual: <><Bars title="Ad spend for each call tap" rows={[
          { label: 'Search', value: 84, display: '₹84', hot: true }, { label: 'Performance Max', value: 109, display: '₹109' }, { label: 'Smart campaign', value: 164, display: '₹164' },
        ]} />
          <DataTable title="The same accounts, side by side" head={['', 'Search', 'Performance Max', 'Smart']} rows={[
            ['Accounts using it', '6', '4', '3'], ['Spend', '₹5,24,131', '₹11,92,227', '₹8,58,416'], ['Clicks', '42,778', '1,52,824', '1,02,821'], ['Average click', '₹12.25', '₹7.80', '₹8.35'], ['Call taps per 100 clicks', '14.5', '7.2', '5.1'],
          ]} note="A fifth account has Performance Max campaigns that never spent anything, so we left it out of the first row." /></>,
        after: [
          'Search had the dearest clicks and the cheapest calls. That makes sense. Somebody who types “salon near me” has already decided to go out. Performance Max and Smart campaigns also show ads on Maps, YouTube and other websites, where clicks are cheaper and fewer people are ready to ring.',
          'Please don’t read this as a fair race. Different salons used different types at different times, and the gap between two salons was wider than the gap between two types. One account paid ₹50 per call tap on Search and another paid ₹164. On Smart campaigns the spread ran from ₹96 to ₹700.',
        ],
      },
      {
        label: 'TRACKING', title: 'What the “conversions” column was really counting',
        paragraphs: ['Google Ads reported 1,07,697 conversions for these accounts. An owner reading that would expect a lot of phone calls. Here is what was inside the number.'],
        visual: <Split title="What made up 1,07,697 reported conversions" parts={[
          { label: 'Taps for directions', share: 84.2, tone: 'mid' }, { label: 'Taps on the call button', share: 13.3, tone: 'hot' }, { label: 'Everything else, such as WhatsApp taps and store visits', share: 2.5, tone: 'deep' },
        ]} />,
        after: [
          'Google creates the directions and call goals by itself once your business location is linked to the account. By default it can also count a directions tap up to 30 days after the ad click, even when the person finds your listing in the normal results later. Both points are in [Google’s own help page on local actions](https://support.google.com/google-ads/answer/9013908).',
          'This matters because automatic bidding chases whatever you tell it to count. A directions tap cost these accounts ₹28 and a call tap ₹115. If both count the same, Google will go and find more of the cheap one.',
          'You can check your account in two minutes. Open Goals, then Summary, then “View all conversion actions”. Look at which actions are marked as primary. For most local businesses, calls, form enquiries and WhatsApp chats should be primary, and directions should be secondary.',
        ],
      },
      {
        label: 'CHOICE', title: 'Which campaign type to choose',
        subsections: [
          { title: 'Search, for most small local businesses', paragraphs: ['You pick the words, you can read the searches people typed, and you can block the ones you don’t want. If your budget is under about ₹30,000 a month, we would put all of it here first.'] },
          { title: 'Performance Max, once tracking is right', paragraphs: ['It can find people Search misses, and it needs good photos, a linked Business Profile and a clean list of conversions. You can now [add negative keywords to Performance Max](https://support.google.com/google-ads/answer/16451273) at campaign level. Fix the conversion list before you start, because that list is what steers Performance Max.'] },
          { title: 'Smart, only if it already works', paragraphs: ['Keep a Smart campaign that brings calls at a price you like. Don’t add budget to it, and don’t build next year’s plan on it.'] },
        ],
      },
      {
        label: 'STEPS', title: 'How to move off a Smart campaign without losing calls',
        paragraphs: ['Allow about six weeks and change one thing at a time.'],
        bullets: [
          'Week 1: write down the last 90 days of spend and call taps for the Smart campaign. Ask whoever answers the phone how many of those calls were real.',
          'Week 1: set calls, forms and WhatsApp chats as primary conversions. Make directions secondary.',
          'Week 2: start a small Search campaign on the 10 to 20 searches that describe your service and area. Give it about a third of the budget, taken from the Smart campaign.',
          'Weeks 3 to 5: read the search terms every week and [add negative keywords](/insights/negative-keywords-google-ads-examples).',
          'Week 6: compare the cost per real call. Move more budget to the cheaper campaign, and pause Smart only when the new one has held up for a few weeks.',
        ],
      },
      {
        label: 'FAQ', title: 'Common questions about Smart campaigns',
        subsections: [
          { title: 'Is Google removing Smart campaigns?', paragraphs: ['Google’s help page says existing Smart campaigns can still be managed and gives no closing date. New advertisers are pointed to Performance Max.'] },
          { title: 'Is Performance Max better than a Search campaign?', paragraphs: ['In these accounts Search brought call taps for ₹84 and Performance Max for ₹109. Your result depends on your trade, area and tracking, so test both if the budget allows and compare real calls.'] },
          { title: 'Will a Performance Max campaign cost me more than Smart?', paragraphs: ['You set the daily budget in both, so the type does not decide your bill. It took less spend per call tap here, ₹109 against ₹164.'] },
        ],
      },
      {
        label: 'METHOD', title: 'How we counted',
        paragraphs: ['The figures come from Google Ads for seven Indian salon and spa accounts linked to our manager account, in rupees, from 1 January 2025 to 23 December 2026. We added the accounts together and left out business names. A call tap is one press of the call button. Google does not record whether the call was answered. For costs per click and the best hours to run ads, see our guide to [salon advertising on Google](/insights/salon-advertising-google-ads-cost).'],
      },
    ]}
    ctaTitle="Still running a Smart campaign?"
    ctaText="Send us its monthly spend and what you sell. We’ll tell you what we would start next to it and how we would check that the calls are real."
  /></>;
}
