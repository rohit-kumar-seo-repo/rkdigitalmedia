import { useEffect, type RefObject } from 'react';

/**
 * Sets data-play on `ref` once the panel (or `selector` inside it) is mostly on screen, or its
 * top reaches the middle of the screen. The CSS holds the first frame until then on narrow screens.
 */
export function usePlayInView(ref: RefObject<HTMLElement>, selector?: string) {
  useEffect(() => {
    const el = ref.current;
    const target = selector ? el?.querySelector(selector) : el;
    if (!el || !target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.6 && !(entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight / 2)) return;
      el.dataset.play = '';
      observer.disconnect();
    }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1] });
    observer.observe(target);
    return () => observer.disconnect();
  }, [ref, selector]);
}
