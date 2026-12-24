export const services = [
  { name: 'Google Ads', slug: 'google-ads', contactLabel: 'Google Ads Services', description: 'Reach people searching for your services and measure which ads bring enquiries.', examples: ['paying for clicks but no enquiries', 'google ads campaigns management ppc advertising', 'paid search budget high cost per lead', 'shopping ads performance max youtube campaigns'] },
  { name: 'Website development', slug: 'web-development', contactLabel: 'Website Development Services', description: 'Give visitors a faster website and a clearer path to booking or buying.', examples: ['slow website on mobile', 'build a new website redesign landing page', 'web design wordpress ecommerce store development', 'my site loads slowly'] },
  { name: 'Google Ads suspension recovery', slug: 'google-ads-suspension-recovery', contactLabel: 'Google Ads Suspension Recovery', description: 'Identify policy issues and prepare your account, website and appeal for review.', examples: ['google ads account suspended', 'suspension recovery reinstatement appeal', 'ads disapproved policy violation circumventing systems', 'my advertising account is banned'] },
  { name: 'Search engine optimisation', slug: 'seo', contactLabel: 'SEO Services', description: 'Fix indexing issues and build pages around what your customers search for.', examples: ['no organic traffic', 'improve rankings seo search engine optimisation optimization', 'website pages not indexed ranking in search results', 'blog content keywords technical seo'] },
  { name: 'Google Business Profile', slug: 'gmb', contactLabel: 'Google Business Profile Management', description: 'Help nearby customers find your business on Maps and choose how to reach you.', examples: ['not showing up on google maps', 'local business profile gmb gbp listing', 'map pack local reviews directions nearby', 'verify my business listing on maps'] },
  { name: 'AI and workflow automation', slug: 'ai-automation', contactLabel: 'AI Automation Services', description: 'Route new leads to your team and follow up through your CRM and WhatsApp.', examples: ['automate whatsapp follow ups', 'crm manual tasks workflow automation', 'missed leads slow follow up replies', 'chatbot n8n route qualify leads automatically'] },
];

export const neutralService = 'Not sure — advise me';

const googleAdsGuides = ['/insights/google-ads-for-lead-generation', '/insights/google-ads-expert-delhi', '/insights/google-ads-management-cost-india', '/insights/salon-advertising-google-ads-cost', '/insights/google-ads-smart-campaign-vs-performance-max-vs-search', '/insights/negative-keywords-google-ads-examples'];

export function enquiryService(source: unknown) {
  if (typeof source !== 'string') return undefined;
  if (googleAdsGuides.includes(source)) return services.find(service => service.slug === 'google-ads');
  if (/^\/services\/google-ads-suspension-recovery\/policies\/[a-z0-9-]{1,100}$/.test(source)) {
    return services.find(service => service.slug === 'google-ads-suspension-recovery');
  }
  return services.find(service => source === '/services/' + service.slug);
}

export function enquiryHref(source: string) {
  return enquiryService(source) ? '/contact?from=' + encodeURIComponent(source) + '#contact' : '/contact';
}

const common = new Set('a an and are as at but by can do for from get how i in is it me more my no not of on or our the to up want we with'.split(' '));
function terms(text: string) {
  return new Set((text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(word => !common.has(word)));
}

// Compare the description with example enquiries, weighting words unique to a service more heavily.
const examples = services.map(service => service.examples.map(terms));
const weights = new Map<string, number>();
for (const group of examples) {
  for (const word of new Set(group.flatMap(example => [...example]))) {
    weights.set(word, (weights.get(word) ?? 0) + 1);
  }
}
for (const [word, count] of weights) weights.set(word, Math.log((services.length + 1) / count) ** 2);

export function matchService(description: string) {
  const query = [...terms(description)].filter(word => weights.has(word));
  if (!query.length) return undefined;
  const ranked = examples.map((group, index) => {
    const score = Math.max(...group.map(example => {
      const overlap = query.reduce((sum, word) => sum + (example.has(word) ? weights.get(word)! : 0), 0);
      const length = [...example].reduce((sum, word) => sum + weights.get(word)!, 0);
      return overlap / Math.sqrt(length * query.reduce((sum, word) => sum + weights.get(word)!, 0));
    }));
    return { index, score };
  }).sort((a, b) => b.score - a.score);
  if (ranked[0].score < 0.27 || ranked[0].score - ranked[1].score < 0.09) return undefined;
  return services[ranked[0].index];
}
