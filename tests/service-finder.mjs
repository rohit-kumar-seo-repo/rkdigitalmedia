import assert from 'node:assert/strict';
import { matchService } from '../src/lib/service-finder.ts';

for (const [query, slug] of [
  ['Paying for clicks without enquiries', 'google-ads'],
  ['My new website loads slowly', 'web-development'],
  ['My ads account was suspended', 'google-ads-suspension-recovery'],
  ['No organic traffic', 'seo'],
  ['My shop is missing from Google Maps', 'gmb'],
  ['Automate WhatsApp follow ups', 'ai-automation'],
  ['I need help', undefined], ['google', undefined], ['', undefined],
]) assert.equal(matchService(query)?.slug, slug, query);
