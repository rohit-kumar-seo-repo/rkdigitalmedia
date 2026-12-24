'use client';

import './hero-phones.css';
import { useRef, useState, type CSSProperties } from 'react';
import { Globe, Megaphone, Mic, Navigation, Pause, Phone, Play, RotateCcw, Search } from 'lucide-react';
import { usePlayInView } from '@/lib/use-play-in-view';

/** High-value searches people really make (Keyword Planner, India, December 2026). */
const stories = [
  { label: 'Interiors', query: 'interior designer in noida', kind: 'Interior designer', city: 'Noida', ad: 'Interior Designers in Noida', adText: 'Book a design visit today', page: 'Home interiors in Noida', section: 'Projects', pageText: 'Finished homes and costs', leads: ['3 BHK, Sector 150', 'Villa, Greater Noida'] },
  { label: 'Property', query: '3 bhk flats in noida', kind: 'Property developer', city: 'Noida', ad: '3 BHK Flats in Noida', adText: 'Book a site visit this week', page: '3 BHK homes in Noida', section: 'Projects', pageText: 'Floor plans and prices', leads: ['Site visit this Sunday', 'Price list for a 3 BHK'] },
  { label: 'Clinics', query: 'hair transplant in delhi', kind: 'Hair clinic', city: 'Delhi', ad: 'Hair Transplant in Delhi', adText: 'Book a consultation today', page: 'Hair transplant clinic', section: 'Treatments', pageText: 'Procedure and recovery', leads: ['Visit on Saturday', 'Asking about the cost'] },
];

function StatusBar() {
  return <div className="hp-status"><span>10:24</span><i className="hp-island" /><svg viewBox="0 0 46 12" width="46" height="12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1" /><rect x="4.5" y="5" width="3" height="7" rx="1" /><rect x="9" y="2.5" width="3" height="9.5" rx="1" /><rect x="13.5" y="0" width="3" height="12" rx="1" /><rect x="22.5" y=".5" width="20" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".5" /><rect x="24" y="2" width="14" height="8" rx="2" /><rect x="44" y="4" width="1.6" height="4" rx=".8" opacity=".5" /></svg></div>;
}

const Brand = ({ path }: { path: string }) => <div className="hp-brand"><i>YB</i><span><b>Your brand</b><small>{path}</small></span></div>;

/** "Get found. Get the call.": one search finds the brand as an ad, a website and a Maps listing, and each one becomes a lead. */
export default function HeroPhones() {
  const ref = useRef<HTMLDivElement>(null);
  const [pick, setPick] = useState(0);
  const [run, setRun] = useState(0);
  const [state, setState] = useState<'playing' | 'paused' | 'done'>('playing');
  usePlayInView(ref);
  const story = stories[pick];
  const start = (next: number) => { setPick(next); setRun(run + 1); setState('playing'); };

  return <div ref={ref} className="hero-story" data-paused={state === 'paused' ? '' : undefined}>
    <div key={run} className="hero-phones" role="img" style={{ '--letters': story.query.length } as CSSProperties}
      onAnimationEnd={event => event.animationName === 'hp-ring' && setState('done')}
      aria-label={`Illustration: a customer searches for ${story.query}. Your brand appears as the top ad, the first website and the first Google Maps listing. Two enquiries arrive on your phone, then a call.`}>
      <div className="hp-phone hp-customer"><div className="hp-screen">
        <StatusBar />
        <div className="hp-search"><Search /><span className="hp-query"><span>{story.query}</span></span><Mic /></div>
        <div className="hp-tabs"><b>All</b><span>Maps</span><span>Images</span><span>News</span></div>
        <div className="hp-block hp-ad"><p>Sponsored</p><Brand path={story.city + ' › Book'} /><strong>{story.ad}<i className="hp-tap" /></strong><small>{story.adText}</small></div>
        <div className="hp-block hp-site"><Brand path={`${story.city} › ${story.section}`} /><strong>{story.page}<i className="hp-tap" /></strong><small>{story.pageText}</small></div>
        <div className="hp-block hp-places">
          <div className="hp-map">
            <svg viewBox="0 0 270 118" preserveAspectRatio="xMidYMid slice"><rect width="270" height="118" fill="#eceee8" /><path d="M0 0h74l-12 46H0z" fill="#cfe6c8" /><path d="M205 118c4-24 22-34 65-38v38z" fill="#b8dcf0" /><g stroke="#fff" fill="none" strokeLinecap="round"><path d="M-6 62 122 48 276 66" strokeWidth="9" /><path d="M96-6 84 124M182-6l-16 130M-6 98l110-10 66 22M88 18l98-8 90 14" strokeWidth="5" /><path d="M36 58v66M136 48l-6 76M228 60l-6 64M140-6l-4 54" strokeWidth="3" /></g><path d="M-6 62 122 48 276 66" stroke="#f6d98a" strokeWidth="4.5" fill="none" /></svg>
            <i className="hp-dot" /><i className="hp-dot" />
            <svg className="hp-pin" viewBox="0 0 24 32"><path d="M12 0C5.400 0 0 5.300 0 11.900 0 20.500 12 32 12 32s12-11.500 12-20.100C24 5.300 18.600 0 12 0z" fill="#d93a2b" /><circle cx="12" cy="11.800" r="4.300" fill="#fff" /></svg>
          </div>
          <b>Your brand</b><small>{story.kind} · {story.city}</small>
          <div className="hp-buttons"><span className="hp-call"><Phone />Call<i className="hp-tap" /></span><span><Navigation />Directions</span><span><Globe />Website</span></div>
        </div>
      </div></div>

      <div className="hp-phone hp-owner"><div className="hp-screen">
        <div className="hp-lock"><small>Monday</small><b>10:24</b></div>
        <div className="hp-incoming">
          <div className="hp-caller"><small>Call from Google Maps</small><b>New customer</b></div>
          <div className="hp-answer"><span><i className="hp-decline"><Phone /></i>Decline</span><span><i className="hp-accept"><Phone /></i>Accept</span></div>
        </div>
        <div className="hp-leads">
          <div><i><Megaphone /></i><span><b>From your Google ad</b><small>{story.leads[0]}</small></span></div>
          <div><i><Globe /></i><span><b>From your website</b><small>{story.leads[1]}</small></span></div>
        </div>
        <StatusBar />
      </div></div>
    </div>

    <div className="hp-controls" role="group" aria-label="Choose an example business">
      {stories.map((item, n) => <button key={item.label} type="button" aria-pressed={n === pick} onClick={() => start(n)}>{item.label}</button>)}
      <button type="button" className="hp-toggle" aria-label={state === 'playing' ? 'Pause the animation' : state === 'paused' ? 'Continue the animation' : 'Play again'}
        onClick={() => state === 'done' ? start(pick) : setState(state === 'paused' ? 'playing' : 'paused')}>
        {state === 'playing' ? <Pause /> : state === 'paused' ? <Play /> : <RotateCcw />}</button>
    </div>
  </div>;
}
