/** Search-engine breadcrumb for pages that sit under a section page. */
export default function BreadcrumbSchema({ section, href, title }: { section: string; href: string; title: string }) {
  const site = 'https://rkdigitalmedia.in';
  const trail = [{ name: 'Home', item: `${site}/` }, { name: section, item: `${site}${href}` }, { name: title }];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, ...step })),
  }) }} />;
}
