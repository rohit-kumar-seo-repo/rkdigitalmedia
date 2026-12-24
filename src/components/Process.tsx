import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

const steps = [
  { id: '01', title: 'Audit', text: 'We look before we suggest anything: your website, your Google Ads account, your Business Profile and what nearby competitors are doing. If we don’t think we can help, we say so at this stage.',
    list: ['Technical SEO audit', 'Google Ads account review', 'Business Profile check', 'Competitor comparison', 'Website speed and usability check'] },
  { id: '02', title: 'Plan', text: 'You get a written plan in order of importance, built around what a new customer is worth to you. It says what we would do first, what can wait and what it should cost.',
    list: ['Searches worth targeting', 'Campaign and page structure', 'Budget split', 'What we will measure', 'Timeline'] },
  { id: '03', title: 'Build', text: 'We set up the campaigns, pages, profile or automation in the plan. Tracking goes in before the ads start, so calls and forms can be traced to their source.',
    list: ['Google Ads campaigns', 'Website and landing pages', 'Business Profile updates', 'Technical SEO fixes', 'Call and form tracking'] },
  { id: '04', title: 'Improve', text: 'We read the results, stop what isn’t working and put the money where the enquiries come from. You see what changed and why.',
    list: ['Weekly performance review', 'Bids, budgets and search terms', 'Ad and page tests', 'Monthly call with you', 'Plan update every quarter'] },
];

const promises = [
  ['Judged on enquiries', 'A campaign that brings no leads has failed, however good the report looks.'],
  ['Bad news early', 'If something isn’t working, you hear it from us before you spot it in the dashboard.'],
  ['Local knowledge', 'We are based in Greater Noida and work with businesses across Noida, Ghaziabad and Delhi NCR.'],
];

export default function Process() {
  return <>
    <section className="studio-service-hero"><div className="studio-wrap">
      <h1 className="studio-index-title">How a project <em>runs.</em></h1>
      <p className="studio-intro">Four stages, from the first check of your accounts to the monthly call. This is what we do in each one and what you get.</p>
    </div></section>
    <section id="process" className="paper studio-section"><div className="studio-wrap">
      <ol className="process-steps">{steps.map(step => <li id={`step-${step.id}`} key={step.id}>
        <span aria-hidden="true">{Number(step.id)}</span>
        <div><h2>{step.title}</h2><p>{step.text}</p></div>
        <ul aria-label={`Included in ${step.title}`}>{step.list.map(item => <li key={item}>{item}</li>)}</ul>
      </li>)}</ol>
    </div></section>
    <section className="studio-work studio-section"><div className="studio-wrap process-promises">
      <h2>What you can expect from us.</h2>
      <dl>{promises.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
    </div></section>
    <section className="paper studio-section"><div className="studio-wrap process-next">
      <div><h2>Start with the audit.</h2><p>Tell us what you sell and where. We’ll tell you what we would check first.</p></div>
      <div className="studio-actions"><Link href="/contact" className="studio-primary">Get an audit <ArrowRight size={17} aria-hidden="true" /></Link>
        <a href="tel:+919871530594" className="studio-text-link"><Phone size={16} aria-hidden="true" /> +91 98715 30594</a></div>
    </div></section>
  </>;
}
