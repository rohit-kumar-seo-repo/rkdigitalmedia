/** Google Keyword Planner, India, pulled 24 December 2026. low/high = Google's top-of-page price range in whole rupees. */
export const pricesChecked = '24 December 2026';

export type ClickPrice = { id: string; group: string; label: string; phrase: string; low: number; high: number; searches: number };

export const clickPrices: ClickPrice[] = [
  { id: 'salon', group: 'Beauty and fitness', label: 'Salon or parlour', phrase: 'salon near me', low: 9, high: 43, searches: 1000000 },
  { id: 'spa', group: 'Beauty and fitness', label: 'Spa', phrase: 'spa near me', low: 14, high: 57, searches: 2240000 },
  { id: 'gym', group: 'Beauty and fitness', label: 'Gym', phrase: 'gym near me', low: 6, high: 39, searches: 2240000 },
  { id: 'dentist', group: 'Health', label: 'Dentist', phrase: 'dentist in Noida', low: 16, high: 108, searches: 4400 },
  { id: 'skin', group: 'Health', label: 'Skin clinic', phrase: 'skin clinic near me', low: 18, high: 63, searches: 60500 },
  { id: 'physio', group: 'Health', label: 'Physiotherapist', phrase: 'physiotherapist near me', low: 17, high: 86, searches: 368000 },
  { id: 'coaching', group: 'Education', label: 'Coaching institute', phrase: 'coaching institute in Noida', low: 22, high: 155, searches: 590 },
  { id: 'playschool', group: 'Education', label: 'Play school', phrase: 'play school near me', low: 24, high: 118, searches: 135000 },
  { id: 'tuition', group: 'Education', label: 'Tuition centre', phrase: 'tuition near me', low: 9, high: 31, searches: 33100 },
  { id: 'driving', group: 'Education', label: 'Driving school', phrase: 'driving school near me', low: 4, high: 19, searches: 368000 },
  { id: 'flats', group: 'Home and property', label: 'Property dealer', phrase: 'flats in Noida', low: 3, high: 36, searches: 9900 },
  { id: 'interior', group: 'Home and property', label: 'Interior designer', phrase: 'interior designer in Noida', low: 54, high: 333, searches: 6600 },
  { id: 'kitchen', group: 'Home and property', label: 'Modular kitchen', phrase: 'modular kitchen Noida', low: 30, high: 107, searches: 1600 },
  { id: 'ac', group: 'Home and property', label: 'AC repair', phrase: 'AC repair Noida', low: 12, high: 39, searches: 2900 },
  { id: 'pest', group: 'Home and property', label: 'Pest control', phrase: 'pest control Delhi', low: 23, high: 85, searches: 5400 },
  { id: 'movers', group: 'Home and property', label: 'Packers and movers', phrase: 'packers and movers Delhi', low: 49, high: 196, searches: 33100 },
  { id: 'cctv', group: 'Home and property', label: 'CCTV installation', phrase: 'CCTV installation near me', low: 7, high: 32, searches: 9900 },
  { id: 'car', group: 'Other local services', label: 'Car service', phrase: 'car service near me', low: 14, high: 78, searches: 40500 },
  { id: 'banquet', group: 'Other local services', label: 'Banquet hall', phrase: 'banquet hall in Noida', low: 9, high: 53, searches: 3600 },
  { id: 'photo', group: 'Other local services', label: 'Wedding photographer', phrase: 'wedding photographer in Delhi', low: 10, high: 53, searches: 2400 },
  { id: 'ca', group: 'Professional services', label: 'CA firm', phrase: 'CA firm in Noida', low: 6, high: 48, searches: 1300 },
  { id: 'lawyer', group: 'Professional services', label: 'Lawyer', phrase: 'lawyer near me', low: 11, high: 62, searches: 14800 },
  { id: 'website', group: 'Professional services', label: 'Website company', phrase: 'website development company in Noida', low: 38, high: 147, searches: 2400 },
  { id: 'seo', group: 'Professional services', label: 'SEO company', phrase: 'SEO company in Noida', low: 48, high: 149, searches: 2900 },
];

export const priceOf = (id: string) => clickPrices.find(item => item.id === id)!;

/** Indian digit grouping without relying on the server's locale data. */
export function inr(value: number) {
  const digits = String(Math.round(value));
  return digits.length < 4 ? digits : digits.slice(0, -3).replace(/\B(?=(\d\d)+(?!\d))/g, ',') + ',' + digits.slice(-3);
}

/** Clicks a monthly budget buys. The high price gives the fewest clicks. */
export function estimate(budget: number, low: number, high: number, enquiryRate: number) {
  const fewest = Math.floor(budget / high), most = Math.floor(budget / low);
  return {
    clicks: [fewest, most],
    enquiries: [Math.floor(fewest * enquiryRate / 100), Math.floor(most * enquiryRate / 100)],
    perEnquiry: [low * 100 / enquiryRate, high * 100 / enquiryRate],
    testBudget: [low * 200, high * 200],
  };
}
