import { DataTable, Flow } from '@/components/figures';

export default function SeoVsPaidAdsVisual({ kind }: { kind: 'comparison' | 'economics' | 'combined' | 'decision' }) {
  if (kind === 'comparison') return <DataTable title="SEO and paid search, side by side" head={['', 'SEO', 'Paid search']} rows={[
    ['How you get seen', 'You earn it with useful pages and a sound website', 'You pay for each click while the ads run'],
    ['How soon', 'Slower to start, and it can keep growing', 'Can bring visitors the same week'],
    ['When you stop', 'Rankings can continue for a while', 'The traffic stops with the budget'],
  ]} />;
  if (kind === 'economics') return <Flow title="Compare the two on profit" note="Work back from the profit on a sale to what you can afford for a lead, whichever channel it came from." steps={[
    ['Visits', 'From either channel'], ['Real enquiries', 'People you can serve'], ['Sales', 'How many buy'], ['Profit', 'After costs'], ['Repeat value', 'If they come back'],
  ]} />;
  if (kind === 'combined') return <DataTable title="What each one can teach the other" head={['From', 'Use it for']} rows={[
    ['Paid search terms that bring enquiries', 'Choosing which service pages and guides to write'],
    ['Pages that already rank and convert', 'Choosing which searches to bid on, and which to leave alone'],
    ['Questions people ask on calls', 'Better ads and better page copy'],
  ]} />;
  return <DataTable title="Which one first?" head={['Your situation', 'Start with', 'Because']} rows={[
    ['You need customers now', 'Paid search', 'You can test demand within days'],
    ['Steady demand and time to build', 'SEO', 'Pages can keep bringing visitors'],
    ['You need speed and staying power', 'Both', 'Run them separately and share what you learn'],
    ['You don’t know what a lead is worth', 'A small paid test', 'You learn the numbers before you commit'],
  ]} />;
}
