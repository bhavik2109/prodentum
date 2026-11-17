// Ingredient summaries for cards. Facts and citations mirror /prodentim-ingredients/.
// Never add information here that is not in that page or its cited sources.
import type { citations } from './product';

export type Ingredient = {
  name: string;
  category: string;
  summary: string;
  ref?: keyof typeof citations;
  more?: string;
};

export const ingredients: Ingredient[] = [
  {
    name: 'Lactobacillus reuteri',
    category: 'Probiotic strain',
    summary: 'The best studied of the three for gum health. In a 2013 trial of 30 people with periodontitis, lozenges used after professional cleaning gave extra improvement. The seller names no strain.',
    ref: 'teughels2013',
    more: '/lactobacillus-reuteri-oral-health/',
  },
  {
    name: 'Lactobacillus paracasei',
    category: 'Probiotic strain',
    summary: 'Trials exist for named strains only, such as ET-22 for bad breath. ProDentim names no strain, so those results cannot be credited to it.',
    ref: 'wuri2023',
  },
  {
    name: 'B. lactis BL-04',
    category: 'Probiotic strain',
    summary: 'Two human trials in respiratory illness gave different results: fewer upper-respiratory episodes in active adults in one, no effect on rhinovirus colds in the other. We found no oral-health trial of this strain.',
    ref: 'west2014',
    more: '/bifidobacterium-lactis-bl-04/',
  },
  {
    name: 'Inulin',
    category: 'Prebiotic fibre',
    summary: 'A plant fibre that can feed some bacteria. A 2025 review of prebiotic fibres and tooth decay found mostly lab studies and called for clinical trials.',
    ref: 'fernandez2025',
  },
  {
    name: 'Malic acid',
    category: 'Fruit acid',
    summary: 'The seller links it to whitening. We found no human trial for that, and acids as a group can wear tooth surface in lab conditions.',
    ref: 'meurman1991',
  },
  {
    name: 'Tricalcium phosphate',
    category: 'Mineral compound',
    summary: 'We found no source explaining its role in this formula. The research we found concerned other uses, such as bone-graft material.',
  },
  {
    name: 'Peppermint',
    category: 'Botanical',
    summary: 'Widely used as a flavouring. We found no human trial of peppermint for gum health or breath, and its amount in the blend is not disclosed.',
  },
];
