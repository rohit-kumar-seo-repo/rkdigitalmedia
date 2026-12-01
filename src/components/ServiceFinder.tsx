'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { matchService } from '@/lib/service-finder';

export default function ServiceFinder() {
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState('');
  const result = submitted ? matchService(submitted) : undefined;
  return <div className="studio-finder">
    <div><p className="studio-kicker"><Sparkles size={15} /> Service finder</p><h3><label htmlFor="service-question">Where are you getting stuck?</label></h3><p>Describe the issue in English. The match runs privately in your browser.</p></div>
    <div><form onSubmit={event => {event.preventDefault(); setSubmitted(text.trim());}}>
      <input id="service-question" type="text" maxLength={250} required value={text} onChange={event => {setText(event.target.value); setSubmitted('');}} placeholder="e.g. My business is missing from Google Maps" />
      <button type="submit" className="studio-primary" disabled={!text.trim()}>Find a service <ArrowUpRight size={16} /></button>
    </form>
    <div className="finder-result" aria-live="polite">{submitted && (result ? <><strong>{result.name}</strong><p>{result.description} <Link href={'/services/' + result.slug}>Explore this service ↗</Link></p></> : <p>There isn’t a clear match yet. Add a detail such as “Maps”, “paid clicks” or “slow website”, or <Link href="/contact">talk it through with us ↗</Link>.</p>)}</div></div>
  </div>;
}
