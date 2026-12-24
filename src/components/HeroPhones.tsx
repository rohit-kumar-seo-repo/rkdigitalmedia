'use client';

import './hero-phones.css';
import { useRef } from 'react';
import { Globe, MessageCircle, Mic, Navigation, Phone, Search, Voicemail } from 'lucide-react';
import { usePlayInView } from '@/lib/use-play-in-view';

function StatusBar() {
  return <div className="hp-status"><span>10:24</span><i className="hp-island" /><svg viewBox="0 0 46 12" width="46" height="12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1" /><rect x="4.5" y="5" width="3" height="7" rx="1" /><rect x="9" y="2.5" width="3" height="9.5" rx="1" /><rect x="13.5" y="0" width="3" height="12" rx="1" /><rect x="22.5" y=".5" width="20" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".5" /><rect x="24" y="2" width="14" height="8" rx="2" /><rect x="44" y="4" width="1.6" height="4" rx=".8" opacity=".5" /></svg></div>;
}

/** "Get found. Get the call.": a customer searches and taps Call, then the owner's phone rings. */
export default function HeroPhones() {
  const ref = useRef<HTMLDivElement>(null);
  usePlayInView(ref);

  return <div ref={ref} className="hero-phones" role="img" aria-label="Illustration: a customer searches for AC repair, taps Call on your business listing, and your phone rings.">
    <div className="hp-phone hp-customer"><div className="hp-screen">
      <StatusBar />
      <div className="hp-search"><Search /><span className="hp-query"><span>ac repair near me</span></span><Mic /></div>
      <div className="hp-tabs"><b>All</b><span>Maps</span><span>Images</span><span>News</span></div>
      <div className="hp-results">
        <div className="hp-map">
          <svg viewBox="0 0 270 118" preserveAspectRatio="xMidYMid slice"><rect width="270" height="118" fill="#eceee8" /><path d="M0 0h74l-12 46H0z" fill="#cfe6c8" /><path d="M205 118c4-24 22-34 65-38v38z" fill="#b8dcf0" /><g stroke="#fff" fill="none" strokeLinecap="round"><path d="M-6 62 122 48 276 66" strokeWidth="9" /><path d="M96-6 84 124M182-6l-16 130M-6 98l110-10 66 22M88 18l98-8 90 14" strokeWidth="5" /><path d="M36 58v66M136 48l-6 76M228 60l-6 64M140-6l-4 54" strokeWidth="3" /></g><path d="M-6 62 122 48 276 66" stroke="#f6d98a" strokeWidth="4.5" fill="none" /></svg>
          <i className="hp-dot" /><i className="hp-dot" />
          <svg className="hp-pin" viewBox="0 0 24 32"><path d="M12 0C5.400 0 0 5.300 0 11.900 0 20.500 12 32 12 32s12-11.500 12-20.100C24 5.300 18.600 0 12 0z" fill="#d93a2b" /><circle cx="12" cy="11.800" r="4.300" fill="#fff" /></svg>
        </div>
        <div className="hp-place hp-yours"><strong>Your business</strong><small>AC repair · Noida</small><small><em>Open</em> · Closes 8 pm</small>
          <div className="hp-buttons"><span className="hp-call"><Phone />Call</span><span><Navigation />Directions</span><span><Globe />Website</span></div>
        </div>
        <div className="hp-place"><strong>Cooling service</strong><small>AC repair · Greater Noida</small></div>
        <div className="hp-place"><strong>Appliance repair</strong><small>Repair service · Noida</small></div>
      </div>
    </div></div>

    <div className="hp-phone hp-owner"><div className="hp-screen">
      <div className="hp-lock"><small>Monday</small><b>10:24</b></div>
      <div className="hp-incoming">
        <div className="hp-caller"><small>Noida, mobile</small><b>New customer</b></div>
        <div className="hp-quick"><span><MessageCircle />Message</span><span><Voicemail />Voicemail</span></div>
        <div className="hp-answer"><span><i className="hp-decline"><Phone /></i>Decline</span><span><i className="hp-accept"><Phone /></i>Accept</span></div>
      </div>
      <StatusBar />
    </div></div>
  </div>;
}
