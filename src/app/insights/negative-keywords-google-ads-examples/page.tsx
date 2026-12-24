import InsightArticle from '@/components/InsightArticle';
import { Bars, DataTable } from '@/components/figures';
import { guideMetadata, guideSchema } from '@/lib/guide-meta';

const guide = {
  slug: 'negative-keywords-google-ads-examples',
  title: 'Negative Keywords in Google Ads: Real Examples, India',
  headline: 'Negative Keywords in Google Ads: Examples From 4,866 Real Searches',
  description: 'Negative keywords in Google Ads, with examples from 4,866 real searches in Indian accounts: what to block, what to leave alone and where the money went.',
  published: '2026-12-24',
};
export const metadata = guideMetadata(guide);

export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: guideSchema(guide) }} /><InsightArticle
    category="GOOGLE ADS"
    title={guide.headline}
    intro="Negative keywords in Google Ads stop your ad from showing for searches you don’t want to pay for. We went through 4,866 real searches from six Indian salon and spa accounts. The silly ones were easy to spot and cost very little. The expensive ones looked perfectly sensible."
    readTime="6 min"
    updated="December 24, 2026"
    review={{ source: '/insights/negative-keywords-google-ads-examples', href: '/insights/google-ads-management-cost-india#section-2', label: 'Try the cost calculator' }}
    toc={['How they work', 'Where the money went', 'Examples worth blocking', 'The searches that cost more', 'Lists for other businesses', 'A weekly routine', 'Common questions', 'How we counted']}
    sections={[
      {
        label: 'BASICS', title: 'How negative keywords in Google Ads work',
        paragraphs: ['You give Google a word or phrase, and your ad stays hidden when a search contains it. There are three match types. This is what each one does if a salon blocks “salon jobs”.'],
        visual: <DataTable title="Blocking “salon jobs” with each match type" head={['Search', 'Broad', 'Phrase', 'Exact']} rows={[
          ['salon jobs', 'Blocked', 'Blocked', 'Blocked'], ['salon jobs near me', 'Blocked', 'Blocked', 'Can show'], ['jobs in a salon', 'Blocked', 'Can show', 'Can show'], ['salon job', 'Can show', 'Can show', 'Can show'],
        ]} note={<>Based on <a href="https://support.google.com/google-ads/answer/2453972" target="_blank" rel="noopener noreferrer">Google’s help page on negative keywords</a>.</>} />,
        after: ['The last row catches people out. Google handles spelling mistakes for you, but it does not treat “job” and “jobs” as the same negative. Add both. Do the same for words that mean the same thing, such as “vacancy” and “hiring”.'],
      },
      {
        label: 'DATA', title: 'Where the money went in 4,866 searches',
        paragraphs: ['More than half of the searches, 2,817 of them, were clicked only once. Together those took a tenth of the money. At the other end, 32 popular searches took almost half.'],
        visual: <Bars title="Share of spend, grouped by how often a search was clicked" rows={[
          { label: '100 clicks or more (32 searches)', value: 45.7, display: '46%', hot: true }, { label: '10 to 99 clicks (318)', value: 24.4, display: '24%' }, { label: '2 to 9 clicks (1,699)', value: 19.9, display: '20%' }, { label: '1 click (2,817)', value: 9.9, display: '10%' },
        ]} />,
        after: ['So sort your search terms by cost and read from the top. The top 50 rows covered half of the spend here. Scrolling through a thousand one-click searches feels like work, but it saves very little.'],
      },
      {
        label: 'EXAMPLES', title: 'Negative keyword examples from real salon searches',
        paragraphs: ['Every search below got at least one paid click, and each one looks like a person who wanted a different kind of business.'],
        visual: <DataTable title="Clear mismatches and what they cost" head={['Type', 'What people typed', 'Share of spend']} rows={[
          ['Clinics and physiotherapy', '“skin care clinic near me”', '0.70%'],
          ['Other trades', '“photo studio near me”, “saree draping near me”', '0.31%'],
          ['Service at home', '“salon at home for men”, “massage home service near me”', '0.22%'],
          ['Bargain hunting', '“cheapest spa near me”, “low cost parlour near me”', '0.17%'],
          ['Products', '“cosmetic shop near me”, “shampoo near me”', '0.06%'],
          ['Courses', 'salon and beauty academies', '0.05%'],
        ]} note="Six accounts, ₹4,09,938 of Search spend listed by Google." />,
        after: [
          'All of it adds up to 1.5% of the spend. Blocking these takes ten minutes and you should do it once, but it will not rescue a campaign that is losing money.',
          'Think before you block the bargain hunters. If your prices are low, “low cost parlour near me” is your customer.',
          'Spas get one more group, which we won’t print: searches for services a proper spa does not offer. They took 0.7% of the spend. Block them for your staff’s sake as much as for the money.',
        ],
      },
      {
        label: 'RIVALS', title: 'The searches that cost more than the silly ones',
        paragraphs: [
          'At least 7% of the spend went on people typing the name of a different salon. Those clicks cost ₹14.9 each on average, against ₹9.6 for “salon near me”. Somebody who types a rival’s name usually wants that rival’s phone number or address. Often they tap your ad by mistake and leave.',
          'Before you block a name, look at whether it brought calls. If it did, keep it. If it had 20 or 30 clicks and no calls, add the name as a phrase match negative. Use the full name, since many salon names contain an everyday word you would not want to block.',
          'Your own name is a separate matter. It took 14% of the spend here at ₹7.2 a click. Give it its own small campaign, and add it as a negative everywhere else so those easy clicks don’t make your other campaigns look better than they are.',
        ],
      },
      {
        label: 'OTHER BUSINESSES', title: 'Starter lists for other kinds of business',
        paragraphs: ['We see different leaks in other trades. These come from searches that cost other advertisers money in accounts we can read, with a few close relatives added. Take what fits.'],
        visual: <DataTable title="Words to consider blocking" head={['Business', 'Negative keywords to consider']} rows={[
          ['Interior designer', 'institute, course, jobs, wallpaper shop, furniture shop, DIY, drawing'],
          ['Pet shop', 'shelter, rescue, adoption, free puppies'],
          ['Online homeware shop', 'Ikea, Amazon, wholesale, manufacturer, distributor, second hand'],
          ['Website company', 'free, template, login, tutorial, website builder names'],
          ['Travel company', 'photos, map, history, weather, PPT'],
        ]} />,
        after: ['Words like “price” and “cost” look risky, but we would leave them in. A person comparing prices is often close to buying.'],
      },
      {
        label: 'ROUTINE', title: 'A 15-minute weekly routine',
        bullets: [
          'Open Campaigns, then “Insights and reports”, then “Search terms”. Set the dates to the last 30 days and sort by cost.',
          'Read the top 50 rows. Ask one question of each: would I be happy to pay for this visitor?',
          'Tick the bad ones and choose “Add as negative keyword”. Google adds them as exact match, so change the match type if you want to block longer versions too.',
          'Save words that apply everywhere, such as “jobs”, in one shared list and attach it to every campaign.',
          'Once a month, look back through your negatives and remove any that block good customers.',
        ],
        after: ['Google will not show you everything. It hides searches that too few people made, for privacy. In these six accounts the report covered 78% of the Search spend, so 22% stayed out of sight. Keep your keywords close to what you sell, because you can’t block what you can’t see.'],
      },
      {
        label: 'FAQ', title: 'Common questions',
        subsections: [
          { title: 'Can I use negative keywords in Performance Max?', paragraphs: ['Yes. You can add them to a Performance Max campaign, or to the whole account. The account list holds up to [1,000 negative keywords](https://support.google.com/google-ads/answer/7102995).'] },
          { title: 'How many negative keywords do I need?', paragraphs: ['There is no target. A local business with ten tight keywords may need 30 or 40. If you keep adding hundreds, the keywords themselves are too broad and that is the thing to fix.'] },
          { title: 'Can negative keywords hurt my campaign?', paragraphs: ['They can. Block “home” as a broad match and an interior designer loses “home interior designer”. Check new negatives against your best searches before you save them.'] },
        ],
      },
      {
        label: 'METHOD', title: 'How we counted',
        paragraphs: ['We used the search terms that Google Ads listed for Search campaigns in six Indian salon and spa accounts linked to our manager account: 4,866 different searches, 34,776 clicks and ₹4,09,938, from 1 January 2025 to 23 December 2026. We sorted them into groups by wording, so a few borderline searches could sit elsewhere. Business names are left out. For click prices and call costs from the same accounts, read [salon advertising on Google](/insights/salon-advertising-google-ads-cost).'],
      },
    ]}
    ctaTitle="Not sure what to block?"
    ctaText="Download your search terms report for the last 30 days and send it to us with one line about what you sell. We’ll tell you which rows we would look at first."
  /></>;
}
