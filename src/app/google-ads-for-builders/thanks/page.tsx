import BuildersThanksClient from './BuildersThanksClient';

type SearchParams = Record<string, string | string[] | undefined>;

function readParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] || '') : (value || '');
}

export default async function BuildersThanksPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const id = readParam(params.id);
  const ref = readParam(params.l);
  const city = readParam(params.city);
  const request = ['map', 'call', 'both'].includes(readParam(params.request)) ? readParam(params.request) : 'call';

  return (
    <BuildersThanksClient
      hasRequest={Boolean(id)}
      initialId={id}
      initialRef={ref}
      initialCity={city}
      initialRequest={request}
    />
  );
}
