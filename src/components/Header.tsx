'use client';
import Image from 'next/image';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { enquiryHref, services } from '@/lib/service-finder';

const pages = [['/case-studies', 'Case studies'], ['/about', 'About'], ['/insights', 'Insights'], ['/contact', 'Contact']];

export default function Header() {
  const pathname = usePathname();
  const contactHref = enquiryHref(pathname);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const serviceButton = useRef<HTMLButtonElement>(null);
  function close() { setOpen(false); setExpanded(false); }

  useEffect(() => {
    if (!open && !expanded) return;
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (expanded) { setExpanded(false); serviceButton.current?.focus(); }
      else { close(); menuButton.current?.focus(); }
    }
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open, expanded]);

  return <header ref={header} className="studio-header">
    <a className="studio-skip" href="#main-content">Skip to content</a>
    <div className="studio-wrap studio-bar">
      <Link href="/" className="studio-wordmark" onClick={close} aria-label="R.K Digital Media home"><Image src="/logo-mark.svg" alt="" width="42" height="42" />R.K DIGITAL MEDIA</Link>
      <nav aria-label="Main navigation" id="site-navigation" className={'studio-nav' + (open ? ' is-open' : '')}>
        <div className="nav-services">
          <button type="button" ref={serviceButton} onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="service-navigation">Services <ChevronDown size={15} /></button>
          <div id="service-navigation" className="service-popover" hidden={!expanded}>
            <Link href="/services" onClick={close}>All services <ArrowUpRight size={15} /></Link>
            {services.map(service => <Link key={service.slug} href={'/services/' + service.slug} onClick={close}>{service.name}</Link>)}
          </div>
        </div>
        {pages.map(([href, label]) => <Link href={href === '/contact' ? contactHref : href} key={href} onClick={close} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}
        <a className="nav-whatsapp" href="https://wa.me/919871530594" target="_blank" rel="noopener noreferrer" onClick={() => { trackEvent('whatsapp_click', { location: 'header' }); close(); }}>WhatsApp ↗</a>
      </nav>
      <div className="header-actions"><Link className="studio-primary header-cta" href={contactHref} onClick={close}>Get an audit <ArrowUpRight size={15} /></Link>
        <button ref={menuButton} type="button" className="studio-menu-button" onClick={() => {setOpen(!open); setExpanded(false);}} aria-expanded={open} aria-controls="site-navigation" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>;
}
