'use client';

import { useRef, type ReactNode } from 'react';
import { usePlayInView } from '@/lib/use-play-in-view';

export default function Figure({ title, note, children, className = '' }: { title: string; note?: ReactNode; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  usePlayInView(ref);
  return <figure ref={ref} className={'fig ' + className}>
    <figcaption>{title}</figcaption>
    {children}
    {note && <p className="fig-note">{note}</p>}
  </figure>;
}
