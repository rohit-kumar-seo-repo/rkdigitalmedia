'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Up to four related links, never the page the reader is already on. */
export default function RelatedLinks({ items }: { items: string[][] }) {
  const pathname = usePathname();
  return <div className="grid sm:grid-cols-2 gap-4">{items.filter(([href]) => href !== pathname).slice(0, 4).map(([href, label]) =>
    <Link key={href} href={href} className="group card-base p-5"><span className="font-montserrat font-bold text-sm text-[var(--rkd-fg)] group-hover:text-[var(--rkd-primary)]">{label}</span></Link>)}</div>;
}
