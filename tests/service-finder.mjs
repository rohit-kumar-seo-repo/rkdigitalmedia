import assert from 'node:assert/strict';
import { enquiryHref, enquiryService, matchService, services } from '../src/lib/service-finder.ts';

for (const [query, slug] of [
  ['Paying for clicks without enquiries', 'google-ads'],
  ['My new website loads slowly', 'web-development'],
  ['My ads account was suspended', 'google-ads-suspension-recovery'],
  ['No organic traffic', 'seo'],
  ['My shop is missing from Google Maps', 'gmb'],
  ['Automate WhatsApp follow ups', 'ai-automation'],
  ['I need help', undefined], ['google', undefined], ['', undefined],
]) assert.equal(matchService(query)?.slug, slug, query);

for (const service of services) {
  const path = '/services/' + service.slug;
  assert.equal(enquiryService(path)?.contactLabel, service.contactLabel);
  const url = new URL(enquiryHref(path), 'https://rkdigitalmedia.in');
  assert.equal(url.pathname, '/contact');
  assert.equal(url.searchParams.get('from'), path);
  assert.equal(url.hash, '#contact');
}
for (const guide of ['google-ads-for-lead-generation', 'google-ads-expert-delhi']) {
  assert.equal(enquiryService('/insights/' + guide)?.slug, 'google-ads');
}
assert.equal(enquiryService('/services/google-ads-suspension-recovery/policies/misrepresentation')?.slug, 'google-ads-suspension-recovery');
for (const path of ['', '/', '/contact', '/services/seo?x=1', '/services/seo/fake', '//other.domain', '/services/google-ads-suspension-recovery/policies/../seo']) {
  assert.equal(enquiryHref(path), '/contact');
}
assert.equal(enquiryService(['/services/seo']), undefined);
assert.equal(enquiryService(undefined), undefined);
