// Page registry. live:false pages render as plain text (no link) until built.
export type PageKey = keyof typeof pages;
export const pages = {
  home: { path: '/', label: 'Home', live: true },
  what: { path: '/prodentim/', label: 'What is ProDentim', live: true },
  review: { path: '/prodentim-review/', label: 'ProDentim review', live: true },
  ingredients: { path: '/prodentim-ingredients/', label: 'ProDentim ingredients', live: true },
  benefits: { path: '/prodentim-benefits/', label: 'ProDentim benefits', live: true },
  price: { path: '/prodentim-price/', label: 'ProDentim price and packages', live: false },
  safety: { path: '/prodentim-side-effects/', label: 'ProDentim side effects and safety', live: true },
  faq: { path: '/prodentim-faq/', label: 'ProDentim FAQ', live: true },
  microbiome: { path: '/oral-microbiome/', label: 'the oral microbiome', live: true },
  oralProbiotics: { path: '/oral-probiotics/', label: 'oral probiotics', live: true },
  reuteri: { path: '/lactobacillus-reuteri-oral-health/', label: 'Lactobacillus reuteri for oral health', live: true },
  bl04: { path: '/bifidobacterium-lactis-bl-04/', label: 'Bifidobacterium lactis BL-04', live: true },
  about: { path: '/about/', label: 'About', live: true },
  contact: { path: '/contact/', label: 'Contact', live: true },
  editorial: { path: '/editorial-policy/', label: 'Editorial policy', live: true },
  disclosure: { path: '/affiliate-disclosure/', label: 'Affiliate disclosure', live: true },
  medical: { path: '/medical-disclaimer/', label: 'Medical disclaimer', live: true },
  privacy: { path: '/privacy-policy/', label: 'Privacy policy', live: true },
  terms: { path: '/terms/', label: 'Terms and conditions', live: true },
} as const;
