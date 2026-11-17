// Product facts with provenance. class: A seller claim, B label-confirmed,
// C independent research, D cannot verify. Update only from an authoritative source.
export const checkedOn = '2026-11-17';
export const checkedOnLabel = '17 November 2026';

export const product = {
  name: 'ProDentim',
  format: 'A chewable "melting" tablet, taken once a day (seller description)',
  strains: ['Lactobacillus paracasei', 'Lactobacillus reuteri', 'Bifidobacterium lactis BL-04'],
  strainTotal: '3.5 billion (seller figure; not yet confirmed against a bottle label)',
  otherIngredients: ['Inulin', 'Malic acid', 'Tricalcium phosphate', 'Peppermint'],
  guaranteeDays: 60,
  shipping: {
    us: 'Free, 5 to 7 working days (seller page)',
    intl: 'Canada, UK, Ireland, Australia and New Zealand: $15.95, 10 to 15 working days (seller page)',
  },
  // null = not verified. Never type a price here from a third-party site.
  prices: null as null | Record<string, string>,
  retailer: 'ClickBank (Click Sales, Inc.)',
};

export const citations = {
  invernici2018: {
    id: 'invernici2018',
    text: 'Invernici MM et al. Effects of Bifidobacterium probiotic on the treatment of chronic periodontitis: a randomized clinical trial. J Clin Periodontol. 2018;45(10):1198-1210.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30076613/',
  },
  teughels2013: {
    id: 'teughels2013',
    text: 'Teughels W et al. Clinical and microbiological effects of Lactobacillus reuteri probiotics in the treatment of chronic periodontitis: a randomized placebo-controlled study. J Clin Periodontol. 2013;40(11):1025-1035.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24164569/',
  },
  turner2022: {
    id: 'turner2022',
    text: 'Turner RB et al. Effect of Bifidobacterium animalis spp. lactis Bl-04 on rhinovirus-induced colds: a randomized, placebo-controlled phase II trial. EClinicalMedicine. 2022;43:101224.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34927036/',
  },
  nccih: {
    id: 'nccih',
    text: 'National Center for Complementary and Integrative Health. Probiotics: usefulness and safety.',
    url: 'https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety',
  },
  ftcHealth: {
    id: 'ftcHealth',
    text: 'Federal Trade Commission. Health Products Compliance Guidance.',
    url: 'https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance',
  },
};
