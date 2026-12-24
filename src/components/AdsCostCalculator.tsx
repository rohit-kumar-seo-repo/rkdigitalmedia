'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { enquiryHref } from '@/lib/service-finder';
import { clickPrices, estimate, inr, pricesChecked } from '@/data/click-prices';
import './ads-cost-calculator.css';

const groups = Array.from(new Set(clickPrices.map(item => item.group)));
const budgets = [5000, 10000, 15000, 20000, 25000, 30000, 40000, 50000, 75000, 100000, 150000, 200000];
const range = ([from, to]: number[], unit = '') => from === to ? unit + inr(from) : `${unit}${inr(from)} to ${unit}${inr(to)}`;

export default function AdsCostCalculator() {
  const [id, setId] = useState('dentist');
  const [step, setStep] = useState(3);
  const [rate, setRate] = useState(5);
  const [own, setOwn] = useState('40');
  const used = useRef(false);
  const touch = () => { if (!used.current) { used.current = true; trackEvent('calculator_used', { calculator: 'google_ads_cost' }); } };

  const pick = clickPrices.find(item => item.id === id);
  const ownPrice = Math.min(Number(own) || 0, 5000);
  const ready = Boolean(pick) || ownPrice >= 1;
  const [low, high] = pick ? [pick.low, pick.high] : [ownPrice, ownPrice];
  const budget = budgets[step];
  const result = estimate(budget, low, high, rate);
  const message = `Hi R.K. Digital Media, I used your Google Ads cost calculator.\nBusiness: ${pick ? pick.label : 'other'}\nMonthly ad budget: ₹${inr(budget)}\nIs this realistic for my area?`;

  return <section className="calc" aria-labelledby="calc-title">
    <h3 id="calc-title">What would your budget buy?</h3>
    <div className="calc-grid">
      <form onSubmit={event => event.preventDefault()} onChange={touch}>
        <label htmlFor="calc-type">Your business</label>
        <select id="calc-type" value={id} onChange={event => setId(event.target.value)}>
          {groups.map(group => <optgroup key={group} label={group}>{clickPrices.filter(item => item.group === group).map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</optgroup>)}
          <option value="own">Something else: I know my click price</option>
        </select>
        {!pick && <><label htmlFor="calc-own">Your average click price in rupees</label>
          <input id="calc-own" type="number" inputMode="numeric" min={1} max={5000} value={own} onChange={event => setOwn(event.target.value)} /></>}

        <label htmlFor="calc-budget">Monthly ad budget <output htmlFor="calc-budget">₹{inr(budget)}</output></label>
        <input id="calc-budget" type="range" min={0} max={budgets.length - 1} step={1} value={step} aria-valuetext={`₹${inr(budget)} a month`} onChange={event => setStep(Number(event.target.value))} />

        <label htmlFor="calc-rate">Visitors who contact you <output htmlFor="calc-rate">{rate} in 100</output></label>
        <input id="calc-rate" type="range" min={1} max={20} step={1} value={rate} aria-valuetext={`${rate} in 100 visitors`} onChange={event => setRate(Number(event.target.value))} />
        <p className="calc-hint">We start at 5 in 100. Use your own figure if you know it.</p>
      </form>
      <div className="calc-result" aria-live="polite">
        {ready ? <>
        <p className="calc-main"><strong>{range(result.clicks)}</strong> clicks a month</p>
        <dl>
          <div><dt>Enquiries</dt><dd>{range(result.enquiries)}</dd></div>
          <div><dt>Ad spend per enquiry</dt><dd>{range(result.perEnquiry, '₹')}</dd></div>
          <div><dt>Budget for a 200-click test</dt><dd>{range(result.testBudget, '₹')}</dd></div>
        </dl>
        </> : <p className="calc-main">Type your average click price to see the estimate.</p>}
        {pick && <p>Google estimates ₹{pick.low} to ₹{pick.high} a click for “{pick.phrase}”, which India searches about {inr(pick.searches)} times a month.</p>}
        {pick && result.clicks[1] > pick.searches && <p>That is more clicks than this one search can give you. A budget this size also needs related searches or a wider area.</p>}
        <a className="calc-cta" href={`https://wa.me/919871530594?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'cost_calculator', service: 'google-ads' })}><MessageCircle size={18} aria-hidden="true" /> Ask us to check this budget</a>
        <Link href={enquiryHref('/insights/google-ads-management-cost-india')}>Or send it by form</Link>
      </div>
    </div>
    <p className="calc-foot">An estimate, not a quote. Prices are Google Keyword Planner top-of-page ranges for India, checked on {pricesChecked}. Management fees and taxes are extra.</p>
  </section>;
}
