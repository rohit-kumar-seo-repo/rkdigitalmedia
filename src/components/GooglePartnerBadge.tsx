/**
 * Google's official Partner badge snippet, unaltered: Google's own image, linking to the Partner profile of Rohit Kumar SEO
 * (Partner status confirmed by Google on 2026-12-03; rkdigitalmedia.in is listed in the Partners "Badged websites").
 * Guidelines: keep the aspect ratio (152 x 145.5), clear space of half the badge height around it, never bigger than the logo,
 * and on a site that sells SEO, show SEO_NOTICE prominently.
 */
export const GOOGLE_PARTNER_PROFILE = 'https://www.google.com/partners/agency?id=3839067612';
const BADGE = 'https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg';
export const SEO_NOTICE = 'Our SEO services are not verified or endorsed by Google.';

export function GooglePartnerBadge({ size = 80 }: { size?: number }) {
  const height = Math.round((size * 145.5) / 152);
  return (
    <a href={GOOGLE_PARTNER_PROFILE} target="_blank" rel="noopener" aria-label="Rohit Kumar SEO is a Google Partner (opens Google Partners profile)" className="inline-block shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={BADGE} alt="Google Partner" width={size} height={height} loading="lazy" decoding="async"
        // Inline so section styles for photos (e.g. .founder-panel img) can never resize, pad or frame Google's badge.
        style={{ display: 'block', width: size, height, maxHeight: 'none', padding: 0, background: 'none', borderRadius: 0, objectFit: 'fill' }} />
    </a>
  );
}
