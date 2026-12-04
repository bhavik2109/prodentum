// Guide listing for cards. Titles and descriptions summarise the live pages.
import type { PageKey } from './pages';

export const guides: { key: PageKey; category: string; title: string; text: string; kind: 'microbiome' | 'probiotic' | 'reuteri' | 'faq' | 'safety' | 'benefits'; featured?: boolean }[] = [
  { key: 'microbiome', category: 'Oral health', title: 'The oral microbiome explained', text: 'What lives in your mouth, how balance relates to gum disease, and what protects it.', kind: 'microbiome' },
  { key: 'oralProbiotics', category: 'Oral probiotics', title: 'What are oral probiotics?', text: 'Types, what research has looked at, and how to judge any oral probiotic label.', kind: 'probiotic' },
  { key: 'reuteri', category: 'Ingredient research', title: 'Lactobacillus reuteri for oral health', text: 'Five studies compared: gums, breath and cavities, and why results do not carry over to ProDentim.', kind: 'reuteri' },
  { key: 'safety', category: 'Safety', title: 'ProDentim side effects and safety', text: 'Who should ask a clinician first, and what research says about probiotic risks.', kind: 'safety' },
  { key: 'benefits', category: 'Evidence', title: 'ProDentim benefits: what it may and may not do', text: 'Each claimed benefit checked against the evidence.', kind: 'benefits' },
  { key: 'faq', category: 'Quick answers', title: 'ProDentim FAQ', text: 'How to take it, refunds, shipping and safety, answered plainly.', kind: 'faq' },
  { key: 'ingredients', category: 'Ingredients', title: 'ProDentim ingredients: strains, evidence and unknowns', text: 'Every listed ingredient, the research behind it, and what the seller does not disclose.', kind: 'probiotic', featured: false },
  { key: 'review', category: 'Review', title: 'ProDentim review: what the evidence does and does not show', text: 'The full review: ingredients, research, safety, shipping and guarantee.', kind: 'benefits', featured: false },
  { key: 'works', category: 'Evidence', title: 'Does ProDentim work? Every claim checked', text: 'Each sales-page claim set against the research, and what a fair trial of it looks like.', kind: 'benefits', featured: false },
  { key: 'complaints', category: 'Buyer reports', title: 'ProDentim complaints and reviews', text: 'What buyers report most, which complaints carry weight, and how to avoid the common problems.', kind: 'faq', featured: false },
  { key: 'whereToBuy', category: 'Buying', title: 'Where to buy ProDentim', text: 'The vendor checkout, marketplace listings, lookalike sites, and how to check you are buying the real product.', kind: 'safety', featured: false },
  { key: 'support', category: 'Buying', title: 'ProDentim customer service and refunds', text: 'Phone numbers, order lookup, tracking and the refund steps, from the vendor pages.', kind: 'faq', featured: false },
  { key: 'bl04', category: 'Ingredient research', title: 'Bifidobacterium lactis BL-04: what the research shows', text: 'Two respiratory trials with different results, a safety study, and no oral-health trial.', kind: 'probiotic', featured: false },
  { key: 'dosage', category: 'How to use', title: 'How to take ProDentim', text: 'The vendor directions, timing, how long to test it inside the refund window, and what the label must confirm.', kind: 'faq', featured: false },
  { key: 'maker', category: 'Company', title: 'Who makes ProDentim?', text: 'Who sells it, who takes the payment, where returns go, and which company claims we could not check.', kind: 'safety', featured: false },
  { key: 'alternatives', category: 'Evidence', title: 'ProDentim alternatives with evidence', text: 'Dental care with strong evidence, studied probiotic strains, and how ProDentim compares.', kind: 'benefits', featured: false },
  { key: 'vsProvadent', category: 'Comparison', title: 'ProDentim vs ProvaDent', text: 'Strains, other ingredients, dose, price per day, refunds and the company behind each, from both vendor pages.', kind: 'probiotic', featured: false },
  { key: 'buy', category: 'Buying', title: 'How to buy ProDentim, step by step', text: 'Choosing a pack, checking the ClickBank checkout, delivery and tracking, and the refund steps.', kind: 'faq', featured: false },
  { key: 'officialSite', category: 'Buying', title: 'How to find the real ProDentim sales page', text: 'Where the vendor sells it, why so many sites look like the vendor, and how to check before you pay.', kind: 'safety', featured: false },
];
