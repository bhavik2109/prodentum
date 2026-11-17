// Guide listing for cards. Titles and descriptions summarise the live pages.
import type { PageKey } from './pages';

export const guides: { key: PageKey; category: string; title: string; text: string; kind: 'microbiome' | 'probiotic' | 'reuteri' | 'faq' | 'safety' | 'benefits'; featured?: boolean }[] = [
  { key: 'microbiome', category: 'Oral health', title: 'The oral microbiome explained', text: 'What lives in your mouth, how balance relates to gum disease, and what actually protects it.', kind: 'microbiome' },
  { key: 'oralProbiotics', category: 'Oral probiotics', title: 'What are oral probiotics?', text: 'Types, what research has looked at, and how to judge any oral probiotic label.', kind: 'probiotic' },
  { key: 'reuteri', category: 'Ingredient research', title: 'Lactobacillus reuteri for oral health', text: 'Five studies compared: gums, breath and cavities, and why results do not carry over to ProDentim.', kind: 'reuteri' },
  { key: 'safety', category: 'Safety', title: 'ProDentim side effects and safety', text: 'Who should ask a clinician first, and what research says about probiotic risks.', kind: 'safety' },
  { key: 'benefits', category: 'Evidence', title: 'ProDentim benefits: what it may and may not do', text: 'Each claimed benefit checked against the evidence.', kind: 'benefits' },
  { key: 'faq', category: 'Quick answers', title: 'ProDentim FAQ', text: 'How to take it, refunds, shipping and safety, answered plainly.', kind: 'faq' },
  { key: 'ingredients', category: 'Ingredients', title: 'ProDentim ingredients: strains, evidence and unknowns', text: 'Every listed ingredient, the research behind it, and what the seller does not disclose.', kind: 'probiotic', featured: false },
  { key: 'review', category: 'Review', title: 'ProDentim review: what the evidence does and does not show', text: 'The full independent review: ingredients, research, safety, shipping and guarantee.', kind: 'benefits', featured: false },
  { key: 'bl04', category: 'Ingredient research', title: 'Bifidobacterium lactis BL-04: what the research shows', text: 'Two respiratory trials with different results, a safety study, and no oral-health trial.', kind: 'probiotic', featured: false },
];
