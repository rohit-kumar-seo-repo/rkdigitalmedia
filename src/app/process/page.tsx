import type { Metadata } from 'next';
import Process from '@/components/Process';

export const metadata: Metadata = {
  title: 'How We Work | R.K Digital Media',
  description: 'How a project with R.K Digital Media runs: what we check in the audit, how the plan is set, what gets built and what you see every month.',
  twitter: {
    card: 'summary_large_image',
    title: 'How We Work | R.K Digital Media',
    description: 'How a project with R.K Digital Media runs: what we check in the audit, how the plan is set, what gets built and what you see every month.',
    images: ['/og-image.jpg'],
    creator: '@rkdigitalmedia',
  },
  alternates: { canonical: 'https://rkdigitalmedia.in/process' },
  openGraph: {
    images: ['/og-image.jpg'],
    title: 'How We Work | R.K Digital Media',
    description: 'How a project with R.K Digital Media runs: what we check in the audit, how the plan is set, what gets built and what you see every month.',
    type: 'website',
    url: 'https://rkdigitalmedia.in/process',
    siteName: 'R.K Digital Media',
  },
};

export default function ProcessPage() {
  return (
    <main id="process-main">
      <Process />
    </main>
  );
}
