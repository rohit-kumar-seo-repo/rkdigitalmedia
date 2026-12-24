import { DataTable, Flow } from '@/components/figures';

type Kind = 'automation' | 'gbp' | 'expert' | 'campaigns' | 'suspension';
type Step = [name: string, detail: string];
type Drawing = { title: string; note?: string; steps: Step[]; columns?: [string, string] };

const drawings: Record<Kind, Drawing[]> = {
  automation: [
    { title: 'From new lead to a person who can help', note: 'Send the source, the service and the reply status along with the lead at every step.', steps: [['Lead arrives', 'Form, WhatsApp or ad'], ['Details saved', 'Name, need, area'], ['Fit checked', 'Budget and timing'], ['Added to CRM', 'With an owner'], ['Follow-up sent', 'Until they reply'], ['Person takes over', 'Call or visit']] },
    { title: 'Two paths after the fit check', columns: ['If the enquiry is', 'Then'], steps: [['Clear: need, area and timing are known', 'Send it to the owner or the sales team straight away'], ['Missing something', 'Ask one question, add the answer and check again']] },
    { title: 'A follow-up that knows when to stop', note: 'Stop as soon as a real conversation starts or the person asks not to be contacted.', steps: [['Same day', 'Say you got the enquiry and who will call'], ['Day 1', 'Answer the question they asked'], ['Day 3', 'Share proof or clear a doubt'], ['Stop', 'They replied, booked or opted out']] },
  ],
  gbp: [
    { title: 'What a good profile needs', columns: ['Part', 'What to fill in and keep right'], steps: [['The basics', 'Name, main category, address, hours and phone, all accurate'], ['What you do', 'Services and products in the words customers use, plus a matching website page'], ['Why trust you', 'Genuine recent reviews, your own photos and the same details everywhere']] },
    { title: 'How reviews improve the business', note: 'Then the next customer gets a better visit, and the loop starts again.', steps: [['Customer visits', 'The work is done'], ['Honest review', 'In their own words'], ['You reply', 'Helpful and polite'], ['You fix', 'Whatever keeps coming up']] },
    { title: 'What to measure, from view to sale', note: 'Views tell you the profile is showing. Calls and real enquiries tell you it is working.', steps: [['Seen', 'Search or Maps'], ['Action', 'Call, website or directions'], ['Real enquiry', 'Someone you can serve'], ['Customer', 'Booking or sale']] },
  ],
  expert: [
    { title: 'What an account manager has to keep in line', columns: ['Part', 'Questions to ask'], steps: [['Business', 'What do you sell, what is the margin and how much work can you take?'], ['Searches', 'Which words and areas bring buyers?'], ['Campaigns', 'Does the budget go to the services that earn?'], ['Ads and page', 'Does the page repeat what the ad promised?'], ['Tracking', 'Are calls, forms and sales counted properly?']] },
    { title: 'The weekly search-term check', note: 'Repeat every week. New searches keep arriving.', steps: [['Keywords', 'What you chose'], ['Search terms', 'What people typed'], ['Decide', 'Keep, block or split out'], ['Budget', 'Move it to what works']] },
    { title: 'Follow one click to the end', note: 'Change the budget after the third step, once you know which enquiries were real.', steps: [['Click', 'A visitor arrives'], ['Contact', 'Call or form'], ['Real enquiry', 'Checked by your team'], ['Decision', 'Spend more, fix or stop']] },
  ],
  campaigns: [
    { title: 'What each campaign type is for', columns: ['Type', 'Best for, and what it runs on'], steps: [['Search', 'People looking right now. Runs on keywords.'], ['Shopping', 'Products people compare. Runs on your product feed.'], ['Performance Max', 'All Google surfaces from one campaign. Runs on conversion data.'], ['Display', 'Reminding past visitors. Runs on audiences.'], ['Video', 'Being noticed early. Runs on good videos.']] },
    { title: 'Match the campaign to the buyer', steps: [['Needs it now', 'Search'], ['Comparing', 'Shopping'], ['Just looking', 'Video, Demand Gen'], ['Came before', 'Remarketing']] },
  ],
  suspension: [
    { title: 'Start with the policy Google named', columns: ['Then check', 'What to look at'], steps: [['Identity and billing', 'Business details and payment profile'], ['Account', 'Who has access and which accounts are linked'], ['Website', 'The offer, the claims and the contact details']] },
    { title: 'Check these before you appeal', columns: ['Area', 'What to confirm'], steps: [['Business', 'Legal identity and contact details'], ['Billing', 'Payment profile and history'], ['Account', 'Users and linked accounts'], ['Website', 'Claims, offer and landing page'], ['Evidence', 'What you changed and why']] },
    { title: 'From problem to appeal', note: 'Fix the cause first. New accounts and repeated appeals make it worse.', steps: [['Problem', 'The policy gap you found'], ['Fix', 'Business or site corrected'], ['Evidence', 'Changes written down'], ['Appeal', 'Facts about what changed']] },
  ],
};

export default function InsightVisual({ kind, variant = 1 }: { kind: Kind; variant?: 1 | 2 | 3 }) {
  const { title, note, steps, columns } = drawings[kind][variant - 1];
  return columns ? <DataTable title={title} note={note} head={columns} rows={steps} /> : <Flow title={title} note={note} steps={steps} />;
}
