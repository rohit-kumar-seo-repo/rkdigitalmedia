import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@/data/case-studies';

export default function CaseStudies() {
  return <section id="case-studies" className="studio-section studio-work"><div className="studio-wrap">
    <div className="studio-section-head"><div><p className="studio-kicker"><span /> Case studies</p><h2>Selected client work.</h2></div><Link href="/case-studies" className="studio-text-link">All case studies <ArrowUpRight /></Link></div>
    <div className="work-list">{caseStudies.map(study => <Link href={study.href} key={study.href} className="work-item"><small>{study.location}</small><h3>{study.title}</h3><ArrowUpRight aria-hidden="true" /></Link>)}</div>
  </div></section>;
}
