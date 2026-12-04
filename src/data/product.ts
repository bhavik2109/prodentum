// Product facts with provenance. class: A seller claim, B label-confirmed,
// C published research, D cannot verify. Update only from an authoritative source.
export const checkedOn = '2026-11-17';
export const checkedOnLabel = '17 November 2026';
// Prices were last checked on the offer page reached through the affiliate link.
export const pricesCheckedLabel = '18 November 2026';

export const product = {
  name: 'ProDentim',
  format: 'A chewable "melting" tablet, taken once a day (seller description)',
  strains: ['Lactobacillus paracasei', 'Lactobacillus reuteri', 'Bifidobacterium lactis BL-04'],
  strainTotal: '3.5 billion (seller figure; not yet confirmed against a bottle label)',
  otherIngredients: ['Inulin', 'Malic acid', 'Tricalcium phosphate', 'Peppermint'],
  // Front-of-pack image supplied by the site owner on 2026-11-18 (marketing render, not a photo of a physical bottle).
  tabletsPerBottle: 30,
  guaranteeDays: 60,
  shipping: {
    us: 'Free on the 3- and 6-bottle packs, $9.99 on the 2-bottle pack. The shipping policy lists US delivery as free, 5 to 7 working days.',
    intl: 'Canada, UK, Ireland, Australia and New Zealand: $15.95, 10 to 15 working days',
  },
  // Per-bottle prices as shown on the vendor's offer page reached through the affiliate link
  // (prodentim101.com/text.php), viewed in a browser on 2026-11-18. Totals and savings are our
  // arithmetic. Never type a price here from a third-party site. The vendor runs different offer
  // pages: on 2026-11-17 its main sales page showed 1/3/6 bottles at $69/$59/$49.
  prices: {
    checkedOn: '2026-11-18',
    packs: [
      { bottles: 2, label: '2 bottles', perBottle: 79, supplyDays: 60, shipping: '$9.99', tag: 'Basic' },
      { bottles: 3, label: '2 + 1 bottles', perBottle: 69, supplyDays: 90, shipping: 'Free', tag: 'Most popular' },
      { bottles: 6, label: '3 + 3 bottles', perBottle: 49, supplyDays: 180, shipping: 'Free', tag: 'Best value' },
    ],
  },
  retailer: 'ClickBank (Click Sales, Inc.)',
};

export const citations = {
  baker2024: {
    id: 'baker2024',
    text: 'Baker JL, Mark Welch JL, Kauffman KM et al. The oral microbiome: diversity, biogeography and human health. Nat Rev Microbiol. 2024;22(2):89-104.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37700024/',
  },
  dewhirst2010: {
    id: 'dewhirst2010',
    text: 'Dewhirst FE, Chen T, Izard J et al. The human oral microbiome. J Bacteriol. 2010;192(19):5002-5017.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/20656903/',
  },
  marsh2017: {
    id: 'marsh2017',
    text: 'Marsh PD, Zaura E. Dental biofilm: ecological interactions in health and disease. J Clin Periodontol. 2017;44 Suppl 18:S12-S22.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28266111/',
  },
  kinane2017: {
    id: 'kinane2017',
    text: 'Kinane DF, Stathopoulou PG, Papapanou PN. Periodontal diseases. Nat Rev Dis Primers. 2017;3:17038.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28805207/',
  },
  hill2014: {
    id: 'hill2014',
    text: 'Hill C, Guarner F, Reid G et al. Expert consensus document: the International Scientific Association for Probiotics and Prebiotics consensus statement on the scope and appropriate use of the term probiotic. Nat Rev Gastroenterol Hepatol. 2014;11(8):506-514.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24912386/',
  },
  rad2023: {
    id: 'rad2023',
    text: 'Homayouni Rad A, Pourjafar H, Mirzakhani E. A comprehensive review of the application of probiotics and postbiotics in oral health. Front Cell Infect Microbiol. 2023;13:1120995.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36968114/',
  },
  iniesta2012: {
    id: 'iniesta2012',
    text: 'Iniesta M et al. Probiotic effects of orally administered Lactobacillus reuteri-containing tablets on the subgingival and salivary microbiota in patients with gingivitis: a randomized clinical trial. J Clin Periodontol. 2012;39(8):736-744.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/22694350/',
  },
  keller2012: {
    id: 'keller2012',
    text: 'Keller MK et al. Effect of chewing gums containing the probiotic bacterium Lactobacillus reuteri on oral malodour. Acta Odontol Scand. 2012;70(3):246-250.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/22182258/',
  },
  stensson2014: {
    id: 'stensson2014',
    text: 'Stensson M et al. Oral administration of Lactobacillus reuteri during the first year of life reduces caries prevalence in the primary dentition at 9 years of age. Caries Res. 2014;48(2):111-117.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24296746/',
  },
  akram2020: {
    id: 'akram2020',
    text: 'Akram Z et al. Clinical efficacy of probiotics in the treatment of gingivitis: a systematic review and meta-analysis. Aust Dent J. 2020;65(1):12-20.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31682012/',
  },
  mazurel2025: {
    id: 'mazurel2025',
    text: 'Mazurel D, Brandt BW, Boomsma M et al. Streptococcus mutans and caries: a systematic review and meta-analysis. J Dent Res. 2025;104(6):594-603.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39895020/',
  },
  li2023: {
    id: 'li2023',
    text: 'Li Z, Li J, Fu R et al. Halitosis: etiology, prevention, and the role of microbiota. Clin Oral Investig. 2023;27(11):6383-6393.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37843633/',
  },
  west2014: {
    id: 'west2014',
    text: 'West NP et al. Probiotic supplementation for respiratory and gastrointestinal illness symptoms in healthy physically active individuals. Clin Nutr. 2014;33(4):581-587.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24268677/',
  },
  cox2014: {
    id: 'cox2014',
    text: 'Cox AJ et al. Effects of probiotic supplementation over 5 months on routine haematology and clinical chemistry measures in healthy active adults. Eur J Clin Nutr. 2014;68(11):1255-1257.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25052229/',
  },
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
  wuri2023: {
    id: 'wuri2023',
    text: 'Wuri G et al. Lactobacillus paracasei ET-22 and derived postbiotics reduce halitosis and modulate oral microbiome dysregulation: a randomized, double-blind placebo-controlled clinical trial. Food Funct. 2023;14(16):7335-7346.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37493204/',
  },
  manmontri2020: {
    id: 'manmontri2020',
    text: 'Manmontri C et al. Reduction of Streptococcus mutans by probiotic milk: a multicenter randomized controlled trial. Clin Oral Investig. 2020;24(7):2363-2374.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31838596/',
  },
  benavides2025: {
    id: 'benavides2025',
    text: 'Benavides-Reyes C et al. Clinical effects of probiotics on the treatment of gingivitis and periodontitis: a systematic review and meta-analysis. BMC Oral Health. 2025;25(1):490.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40186219/',
  },
  huang2022: {
    id: 'huang2022',
    text: 'Huang N et al. Efficacy of probiotics in the management of halitosis: a systematic review and meta-analysis. BMJ Open. 2022;12(12):e060753.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36600415/',
  },
  fernandez2025: {
    id: 'fernandez2025',
    text: 'Fernandez CE et al. Potential effects of prebiotic fibers on dental caries: a systematic review. J Sci Food Agric. 2025;105(11):5640-5651.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39812321/',
  },
  meurman1991: {
    id: 'meurman1991',
    text: 'Meurman JH, Drysdale T, Frank RM. Experimental erosion of dentin. Scand J Dent Res. 1991;99(6):457-462.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/1763281/',
  },
  bonnema2010: {
    id: 'bonnema2010',
    text: 'Bonnema AL, Kolberg LW, Thomas W, Slavin JL. Gastrointestinal tolerance of chicory inulin products. J Am Diet Assoc. 2010;110(6):865-868.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/20497775/',
  },
  doron2015: {
    id: 'doron2015',
    text: 'Doron S, Snydman DR. Risk and safety of probiotics. Clin Infect Dis. 2015;60 Suppl 2:S129-S134.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25922398/',
  },
  kullar2023: {
    id: 'kullar2023',
    text: 'Kullar R et al. Lactobacillus bacteremia and probiotics: a review. Microorganisms. 2023;11(4):896.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37110319/',
  },
  fda2023: {
    id: 'fda2023',
    text: 'US Food and Drug Administration. FDA raises concerns about probiotic products sold for use in hospitalized preterm infants. 26 October 2023.',
    url: 'https://www.fda.gov/news-events/press-announcements/fda-raises-concerns-about-probiotic-products-sold-use-hospitalized-preterm-infants',
  },
  nccihPeppermint: {
    id: 'nccihPeppermint',
    text: 'National Center for Complementary and Integrative Health. Peppermint oil (last updated May 2025).',
    url: 'https://www.nccih.nih.gov/health/peppermint-oil',
  },
  medwatch: {
    id: 'medwatch',
    text: 'US Food and Drug Administration. Reporting serious problems to FDA (MedWatch).',
    url: 'https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program/reporting-serious-problems-fda',
  },
  nccih: {
    id: 'nccih',
    text: 'National Center for Complementary and Integrative Health. Probiotics: usefulness and safety (page last updated August 2019, read 17 November 2026).',
    url: 'https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety',
  },
  ftcHealth: {
    id: 'ftcHealth',
    text: 'Federal Trade Commission. Health Products Compliance Guidance.',
    url: 'https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance',
  },
  trustpilot: {
    id: 'trustpilot',
    text: 'Trustpilot. prodentim.com reviews (unclaimed profile; 1.9 out of 5 from 101 reviews, read 4 December 2026).',
    url: 'https://www.trustpilot.com/review/prodentim.com',
  },
  nidcrFluoride: {
    id: 'nidcrFluoride',
    text: 'National Institute of Dental and Craniofacial Research. Fluoride.',
    url: 'https://www.nidcr.nih.gov/health-info/fluoride',
  },
  fdaSupplementsQa: {
    id: 'fdaSupplementsQa',
    text: 'US Food and Drug Administration. Questions and answers on dietary supplements (content current as of 27 August 2026).',
    url: 'https://www.fda.gov/food/information-consumers-using-dietary-supplements/questions-and-answers-dietary-supplements',
  },
  nidcrGumDisease: {
    id: 'nidcrGumDisease',
    text: 'National Institute of Dental and Craniofacial Research. Periodontal (gum) disease (read 4 December 2026).',
    url: 'https://www.nidcr.nih.gov/health-info/gum-disease',
  },
  nidcrDecay: {
    id: 'nidcrDecay',
    text: 'National Institute of Dental and Craniofacial Research. Tooth decay (read 4 December 2026).',
    url: 'https://www.nidcr.nih.gov/health-info/tooth-decay',
  },
  riley2015: {
    id: 'riley2015',
    text: 'Riley P, Moore D, Ahmed F, Sharif MO, Worthington HV. Xylitol-containing products for preventing dental caries in children and adults. Cochrane Database Syst Rev. 2015;(3):CD010743.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25809586/',
  },
};
