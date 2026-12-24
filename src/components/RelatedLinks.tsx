'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Up to six related links: the first two always, then the ones listed after the page the reader is on, so every guide gets linked. */
export default function RelatedLinks({ items }: { items: string[][] }) {
  const pathname = usePathname();
  const rest = items.slice(2);
  const next = rest.findIndex(([href]) => href === pathname) + 1;
  const ordered = [...items.slice(0, 2), ...rest.slice(next), ...rest.slice(0, next)];
  return <div className="grid sm:grid-cols-2 gap-4">{ordered.filter(([href]) => href !== pathname).slice(0, 6).map(([href, label]) =>
    <Link key={href} href={href} className="group card-base p-5"><span className="font-montserrat font-bold text-sm text-[var(--rkd-fg)] group-hover:text-[var(--rkd-primary)]">{label}</span></Link>)}</div>;
}
