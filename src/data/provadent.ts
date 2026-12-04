// ProvaDent facts, read 2026-12-04 on the vendor sales page reached through the owner's
// ProvaDent affiliate link (dentalsugarhack.com) and its /refunds, /shippingterms and /terms pages.
// Class A (seller claim) unless stated. Never type a figure here from a third-party site.
export const provadentCheckedLabel = '4 December 2026';

export const provadent = {
  name: 'ProvaDent',
  brand: 'Adem Naturals (name on the bottle image and on the returns address)',
  format: 'Chewable tablet (the ingredients section once calls it a capsule)',
  tabletsPerBottle: 60, // bottle image: "60 TABLETS"
  dailyDose: 'Two tablets a day, after breakfast and before bedtime (vendor FAQ)',
  probiotics: '"4 strains of probiotics", not named, no count given',
  otherIngredients: ['Organic xylitol', '"BioFresh Clean Complex" (proprietary blend, contents not listed)', 'Cranberry extract', 'Purple carrot powder'],
  guaranteeDays: 60,
  refund: 'Email or call support; customer pays return postage, or refuses the package on delivery',
  phone: '1 (814) 885 4823 (Monday to Friday)',
  returnsAddress: 'Adem Naturals, 285 Northeast Ave, Tallmadge, OH 44278',
  shipping: { us: 'Free, 5 to 7 working days', intl: 'Australia, Canada, Ireland, New Zealand, South Africa, UK: $19.95, 10 to 15 working days' },
  bonuses: 'Two ebooks with the 3- and 6-bottle packs',
  prices: {
    packs: [
      { bottles: 1, label: '1 bottle', perBottle: 69, supplyDays: 30 },
      { bottles: 3, label: '3 bottles', perBottle: 59, supplyDays: 90 },
      { bottles: 6, label: '6 bottles', perBottle: 49, supplyDays: 180 },
    ],
  },
  badges: ['All natural', 'GMP certified', 'Non-GMO', 'Made in USA', 'Non-habit forming', '3rd party tested'],
};
