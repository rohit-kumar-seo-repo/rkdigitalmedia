export const skillshopWallet = 'https://skillshop.credential.net/profile/rohitkumarseo848048/wallet';

export const googleCredentials = [
  {
    name: 'Google Ads Search Certification',
    id: '196498973',
    issued: '2026-10-07',
    validTo: '2027-10-07',
    url: 'https://skillshop.credential.net/191d9a5e-2a34-4ce0-a519-aa1f326aa045',
  },
  {
    name: 'Google Ads Display Certification',
    id: '195278798',
    issued: '2026-09-26',
    validTo: '2027-09-26',
    url: 'https://skillshop.credential.net/28cc8af4-ed07-4032-8b95-e08f654398e9',
  },
  {
    name: 'AI-Powered Performance Ads Certification',
    id: '193520213',
    issued: '2026-09-08',
    validTo: '2027-09-08',
    url: 'https://skillshop.credential.net/2aab0235-4822-4d91-9c8c-644048567f96',
  },
  {
    name: 'Google Ads Search Certification (2026)',
    id: '192649932',
    issued: '2026-08-28',
    validTo: '2027-08-28',
    url: 'https://skillshop.credential.net/e097c92c-9f63-4db3-90d7-306436c74a99',
  },
];

const dateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });

export function credentialDate(isoDate: string) {
  return dateFormat.format(new Date(isoDate));
}
