import { pages } from './pages';

// The ONLY place the affiliate hoplink lives. Supplied by the site owner. Only the tid value varies,
// per page (owner's request, 2026-12-04), so ClickBank reports show which page produced a sale.
const affiliateBase = 'https://6b119dlfe2jmxi4ayff6vdy9f8.hop.clickbank.net/?&tid=';
// tid = "org" + the page key, lower case, e.g. orghome, orgreview, orgwheretobuy.
export const affiliateUrlFor = (path: string) => {
  const key = Object.entries(pages).find(([, p]) => p.path === path)?.[0] ?? '';
  return `${affiliateBase}org${key.toLowerCase()}`;
};
export const affiliateRel = 'sponsored nofollow noopener noreferrer';

// ProvaDent affiliate link, supplied by the site owner on 2026-12-04; do not alter.
// Used only on the ProDentim vs ProvaDent comparison page.
export const provadentAffiliateUrl = 'http://dentalsugarhack.com?&shield=43a73fdfj5llj80mum25k9-r7a&tid=org';
