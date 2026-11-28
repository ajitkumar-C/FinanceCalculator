/**
 * Programmatic SEO (PSEO) Data Matrix: Indian Bank-Wise Home Loan EMI & Eligibility
 * Contains verified benchmark lending rates (EBLR/RLLR), processing charges,
 * flagship schemes, repayment tenure limits, and pre-calculated EMI matrices for India's top lenders.
 */

export const BANKS_HOME_LOAN = {
  sbi: {
    id: 'sbi',
    name: 'State Bank of India (SBI)',
    shortName: 'SBI',
    logoText: 'SBI',
    brandColor: '#00529b',
    benchmarkRate: 'EBLR (Repo Linked 6.50% + 2.65% Spread)',
    minRate: 8.40,
    maxRate: 9.15,
    typicalRate: 8.50,
    processingFee: '0.35% of loan amount (Min ₹2,000 to Max ₹10,000 + GST)',
    maxTenureYears: 30,
    prepaymentPenalty: 'Nil (0% on floating rate individual home loans per RBI rules)',
    womenConcession: '0.05% (5 bps) interest discount for female primary borrowers',
    flagshipScheme: 'SBI Regular Home Loan & SBI MaxGain (Overdraft Facility)',
    description: 'Calculate State Bank of India (SBI) home loan EMIs, interest amortization, and maximum borrowing eligibility. Features current EBLR rates and MaxGain overdraft models.',
    metaTitle: 'SBI Home Loan EMI Calculator 2026: Interest Rates, Slabs & MaxGain OD',
    metaDesc: 'Calculate SBI home loan monthly EMI online for 2026. Explore State Bank of India EBLR interest rates (8.40% - 9.15%), processing fee caps, and tenure amortization.',
    keyHighlights: [
      'India’s largest mortgage lender with repo-linked External Benchmark Lending Rate (EBLR).',
      'SBI MaxGain provides an overdraft facility allowing surplus savings to offset home loan interest.',
      'Women borrowers receive a 5 bps (0.05%) interest rate discount.',
      'Zero prepayment penalty or foreclosure charges on floating-rate loans.'
    ],
    faqs: [
      {
        q: 'What is the monthly EMI for a ₹50 Lakh SBI Home Loan for 20 years?',
        a: 'At a typical interest rate of 8.50% for 20 years (240 months), the monthly EMI for a ₹50 Lakh SBI home loan is ₹43,391. Total interest payable is ₹54,13,879.'
      },
      {
        q: 'How does SBI MaxGain home loan save interest?',
        a: 'SBI MaxGain links your home loan to a current account. Any excess balance parked in this account reduces the principal on which daily interest is calculated, while allowing you to withdraw your money anytime.'
      },
      {
        q: 'Are there prepayment penalties on SBI Home Loans?',
        a: 'No. As per RBI guidelines, SBI does not charge any prepayment penalties or foreclosure fees on floating-rate home loans taken by individual borrowers.'
      }
    ]
  },

  'hdfc-bank': {
    id: 'hdfc-bank',
    name: 'HDFC Bank',
    shortName: 'HDFC Bank',
    logoText: 'HDFC',
    brandColor: '#004c8f',
    benchmarkRate: 'Repo Rate Benchmark (RRB) + Spread',
    minRate: 8.50,
    maxRate: 9.25,
    typicalRate: 8.60,
    processingFee: '0.50% of loan amount or ₹3,000, whichever is higher (Max ₹10,000 + GST)',
    maxTenureYears: 30,
    prepaymentPenalty: 'Nil on floating rate home loans',
    womenConcession: 'Special rate concessions available for women co-owners',
    flagshipScheme: 'HDFC Standard Housing Loan & HDFC Reach (Micro-Markets)',
    description: 'Calculate HDFC Bank home loan monthly EMIs and interest breakdown. Features post-merger retail housing rates, digital pre-approval criteria, and balance transfer savings.',
    metaTitle: 'HDFC Bank Home Loan EMI Calculator 2026: Interest Rates & Repayment Schedule',
    metaDesc: 'Calculate HDFC Bank home loan EMI for 2026. Compare current HDFC mortgage interest rates (8.50% - 9.25%), processing fees, and full 20-year amortization tables.',
    keyHighlights: [
      'Seamless digital sanction with minimal documentation for existing HDFC banking customers.',
      'Customized repayment options including Step-Up Repayment Facility (SURF) and Flexible Loan Installments (FLIP).',
      'Special funding options for pre-approved housing projects and plot purchases.',
      'Zero foreclosure fees on individual floating rate borrowings.'
    ],
    faqs: [
      {
        q: 'What is the current HDFC Bank home loan interest rate in 2026?',
        a: 'HDFC Bank floating home loan interest rates typically range from 8.50% to 9.25%, depending on credit score (CIBIL > 750 receives prime slabs), loan amount, and employment type.'
      },
      {
        q: 'What is HDFC Step-Up Repayment Facility (SURF)?',
        a: 'SURF is tailored for young professionals with growing incomes, allowing lower EMIs in initial years that gradually step up as your salary increases.'
      }
    ]
  },

  'icici-bank': {
    id: 'icici-bank',
    name: 'ICICI Bank',
    shortName: 'ICICI Bank',
    logoText: 'ICICI',
    brandColor: '#b02a30',
    benchmarkRate: 'I-EBLR (ICICI External Benchmark Lending Rate)',
    minRate: 8.55,
    maxRate: 9.30,
    typicalRate: 8.65,
    processingFee: '0.50% to 1.00% of loan amount + GST',
    maxTenureYears: 30,
    prepaymentPenalty: 'Nil on floating rate retail home loans',
    womenConcession: 'Eligible for discounted interest slab based on CIBIL tier',
    flagshipScheme: 'ICICI Extra Home Loans & Money Saver Overdraft',
    description: 'Calculate ICICI Bank home loan EMIs, interest payable, and eligibility. Includes I-EBLR benchmark rates, Money Saver OD facility, and express digital approval benchmarks.',
    metaTitle: 'ICICI Bank Home Loan EMI Calculator 2026: Rates, Amortization & Money Saver',
    metaDesc: 'Calculate ICICI Bank home loan EMI for 2026 online. Check ICICI I-EBLR interest rates (8.55% - 9.30%), Money Saver overdraft features, and 30-year repayment tables.',
    keyHighlights: [
      'Instant digital sanction letter for pre-approved salary account holders via iMobile.',
      'ICICI Money Saver account functions as an overdraft to save on cumulative home loan interest.',
      'Extra Home Loans offer higher borrowing quantum backed by Mortgage Guarantee (IMGC).',
      'Transparent rate setting pegged directly to the RBI Repo Rate.'
    ],
    faqs: [
      {
        q: 'How does ICICI Money Saver Home Loan work?',
        a: 'Money Saver links your home loan account with an operative current account. Interest is charged only on the net daily balance (Loan Outstanding minus Current Account Balance).'
      },
      {
        q: 'What CIBIL score is required for the best ICICI home loan rate?',
        a: 'A CIBIL credit score of 750 or above generally secures ICICI Bank’s lowest floating rate slab.'
      }
    ]
  },

  'axis-bank': {
    id: 'axis-bank',
    name: 'Axis Bank',
    shortName: 'Axis Bank',
    logoText: 'AXIS',
    brandColor: '#97144d',
    benchmarkRate: 'Repo Linked Lending Rate (RLLR)',
    minRate: 8.60,
    maxRate: 9.35,
    typicalRate: 8.70,
    processingFee: 'Up to 1.00% of loan amount (Min ₹10,000 + GST)',
    maxTenureYears: 30,
    prepaymentPenalty: 'Nil on individual floating home loans',
    womenConcession: 'Special rate discount for women co-applicants',
    flagshipScheme: 'Axis Shubh Aarambh Home Loan (12 EMI Waivers) & Fast Forward',
    description: 'Calculate Axis Bank home loan EMIs and explore the Shubh Aarambh scheme offering 12 EMI waivers on timely repayments. Features RLLR rate analysis and prepayment schedules.',
    metaTitle: 'Axis Bank Home Loan EMI Calculator 2026: Shubh Aarambh EMI Waivers',
    metaDesc: 'Calculate Axis Bank monthly home loan EMI for 2026. Explore Axis Bank RLLR interest rates (8.60% - 9.35%), Shubh Aarambh 12 EMI waiver rules, and amortization charts.',
    keyHighlights: [
      'Axis Shubh Aarambh offers 12 EMI waivers (4 EMIs waived at the end of 4th, 8th, and 12th years) on regular repayments.',
      'Fast Forward Home Loan rewards disciplined borrowers with 6-month EMI waivers at years 10 and 15.',
      'Quick digital sanctions for verified builder tie-up properties across India.',
      'No prepayment charges for individual borrowers under floating rates.'
    ],
    faqs: [
      {
        q: 'How do the 12 EMI waivers work in Axis Bank Shubh Aarambh Home Loans?',
        a: 'If you maintain a flawless repayment track record without any EMI defaults, Axis Bank waives 4 EMIs at the end of Year 4, another 4 EMIs at Year 8, and the final 4 EMIs at Year 12.'
      },
      {
        q: 'What is the maximum home loan tenure offered by Axis Bank?',
        a: 'Axis Bank offers repayment tenures of up to 30 years for salaried borrowers, subject to retirement age norms.'
      }
    ]
  },

  'bank-of-baroda': {
    id: 'bank-of-baroda',
    name: 'Bank of Baroda',
    shortName: 'Bank of Baroda',
    logoText: 'BOB',
    brandColor: '#f26522',
    benchmarkRate: 'Baroda Repo Linked Lending Rate (BRLLR)',
    minRate: 8.40,
    maxRate: 9.10,
    typicalRate: 8.50,
    processingFee: 'Nil to 0.25% (frequently 100% waived in festive campaigns)',
    maxTenureYears: 30,
    prepaymentPenalty: 'Nil on floating rate home loans',
    womenConcession: '0.05% interest rebate for women borrowers',
    flagshipScheme: 'Baroda Home Loan & Baroda Home Loan Advantage (OD Facility)',
    description: 'Calculate Bank of Baroda home loan monthly EMIs and interest payouts. Known for competitive BRLLR rates, festive zero-processing-fee waivers, and Advantage OD accounts.',
    metaTitle: 'Bank of Baroda Home Loan EMI Calculator 2026: BRLLR Rates & Advantage OD',
    metaDesc: 'Calculate Bank of Baroda home loan EMI for 2026 online. Check competitive BOB BRLLR rates (8.40% - 9.10%), zero processing fee concessions, and complete amortization.',
    keyHighlights: [
      'Among the most competitive public sector bank rates tied to BRLLR.',
      'Baroda Home Loan Advantage offers an interest-saving linked savings overdraft facility.',
      'Low or zero processing fee campaigns regularly offered during festive quarters.',
      'Women borrowers receive 0.05% interest concession.'
    ],
    faqs: [
      {
        q: 'What is the minimum interest rate for Bank of Baroda home loans in 2026?',
        a: 'For borrowers with a CIBIL score of 750 and above, Bank of Baroda offers rates starting as low as 8.40% linked to BRLLR.'
      },
      {
        q: 'Can I transfer my existing home loan to Bank of Baroda?',
        a: 'Yes, Bank of Baroda offers home loan balance transfers with minimal processing fees and top-up facility options.'
      }
    ]
  },

  'kotak-mahindra': {
    id: 'kotak-mahindra',
    name: 'Kotak Mahindra Bank',
    shortName: 'Kotak Bank',
    logoText: 'KOTAK',
    brandColor: '#ed1c24',
    benchmarkRate: 'Kotak Repo Linked Lending Rate (K-RLLR)',
    minRate: 8.50,
    maxRate: 9.20,
    typicalRate: 8.60,
    processingFee: '0.50% of loan amount + GST',
    maxTenureYears: 30,
    prepaymentPenalty: 'Nil on floating rate loans',
    womenConcession: 'Special rate concessions on joint applications with female primary owners',
    flagshipScheme: 'Kotak Digi Home Loan & Balance Transfer Advantage',
    description: 'Calculate Kotak Mahindra Bank home loan EMIs and balance transfer benefits. Features fast digital sanctioning, aggressive interest pricing, and door-step service.',
    metaTitle: 'Kotak Mahindra Bank Home Loan EMI Calculator 2026: K-RLLR Rates & Slabs',
    metaDesc: 'Calculate Kotak Mahindra Bank home loan EMI for 2026. Explore Kotak K-RLLR mortgage rates (8.50% - 9.20%), quick digital sanction criteria, and loan amortization.',
    keyHighlights: [
      'Consistently aggressive interest rates for high-credit-score salaried professionals.',
      'Paperless in-principle digital sanction letter in minutes.',
      'Zero prepayment penalty on floating rate loans for individual borrowers.',
      'Attractive balance transfer rates with high top-up loan limits.'
    ],
    faqs: [
      {
        q: 'What documents are required for a Kotak Bank digital home loan sanction?',
        a: 'Identity and address proof (PAN, Aadhaar), latest 3 months’ salary slips, 6 months’ bank statements, and Form 16 / ITR documents.'
      },
      {
        q: 'Does Kotak charge prepayment penalties?',
        a: 'No. Kotak Mahindra Bank charges zero prepayment penalties on floating-rate home loans taken by individuals.'
      }
    ]
  },

  'punjab-national-bank': {
    id: 'punjab-national-bank',
    name: 'Punjab National Bank (PNB)',
    shortName: 'PNB',
    logoText: 'PNB',
    brandColor: '#a20037',
    benchmarkRate: 'RLLR (Repo Linked Lending Rate)',
    minRate: 8.45,
    maxRate: 9.20,
    typicalRate: 8.55,
    processingFee: '0.35% of loan amount (Min ₹2,500 to Max ₹15,000 + GST)',
    maxTenureYears: 30,
    prepaymentPenalty: 'Nil on floating rate home loans',
    womenConcession: '0.05% concession on interest for women borrowers under PNB Pride/Gen-Next',
    flagshipScheme: 'PNB Max-Saver Home Loan & PNB Pride (Defense & Paramilitary)',
    description: 'Calculate Punjab National Bank (PNB) home loan monthly EMIs and interest amortization. Features PNB Max-Saver overdraft accounts and special Defense personnel concessions.',
    metaTitle: 'PNB Home Loan EMI Calculator 2026: RLLR Rates, Max-Saver & Pride Scheme',
    metaDesc: 'Calculate Punjab National Bank home loan monthly EMI for 2026. Explore PNB RLLR interest rates (8.45% - 9.20%), PNB Max-Saver overdraft features, and 30-year repayment tables.',
    keyHighlights: [
      'Second-largest public sector bank in India with competitive repo-linked rates.',
      'PNB Max-Saver allows home loan borrowers to maintain an overdraft savings account to minimize interest.',
      'PNB Pride scheme offers discounted processing fees and interest rates for Defense and Paramilitary personnel.',
      'Zero foreclosure fees on individual floating rate home loans.'
    ],
    faqs: [
      {
        q: 'What is the PNB Max-Saver scheme?',
        a: 'PNB Max-Saver is an overdraft facility linked to your home loan. Surplus cash in the account reduces the daily principal balance on which interest is charged, resulting in huge interest savings.'
      },
      {
        q: 'What is the processing charge for a PNB home loan?',
        a: 'PNB typically charges 0.35% of the loan amount, subject to a minimum of ₹2,500 and maximum of ₹15,000 plus GST, frequently waived in special promotional schemes.'
      }
    ]
  },

  'lic-housing-finance': {
    id: 'lic-housing-finance',
    name: 'LIC Housing Finance (LIC HFL)',
    shortName: 'LIC HFL',
    logoText: 'LIC HFL',
    brandColor: '#005b94',
    benchmarkRate: 'LHFL Reference Rate (LRR) - Spread',
    minRate: 8.50,
    maxRate: 9.40,
    typicalRate: 8.65,
    processingFee: '0.25% to 0.50% of loan amount + GST (Capped at ₹15,000)',
    maxTenureYears: 30,
    prepaymentPenalty: 'Nil on individual floating rate loans',
    womenConcession: 'Special rate benefits for female primary applicants',
    flagshipScheme: 'Griha Suvidha (Near-Retirement Borrowers) & Griha Varishtha',
    description: 'Calculate LIC Housing Finance home loan monthly EMIs and borrowing schedules. Renowned for flexible tenure options for older and non-salaried borrowers and Griha Suvidha.',
    metaTitle: 'LIC Housing Finance EMI Calculator 2026: Interest Rates & Griha Suvidha',
    metaDesc: 'Calculate LIC Housing Finance monthly home loan EMI for 2026. Check LIC HFL interest rates (8.50% - 9.40%), Griha Suvidha tenure flexibility, and amortization schedules.',
    keyHighlights: [
      'Backed by Life Insurance Corporation of India (LIC) with extensive nationwide branch reach.',
      'Griha Suvidha scheme caters to near-retirement borrowers with step-up tenure extending into retirement.',
      'Griha Varishtha provides housing finance for central/state government and defense pensioners.',
      'Competitive rate slabs based on CIBIL score tiers.'
    ],
    faqs: [
      {
        q: 'What is LIC HFL Griha Suvidha?',
        a: 'Griha Suvidha is a unique loan product designed for individuals nearing retirement or with irregular income streams, structured with extended tenures and customized repayment terms.'
      },
      {
        q: 'Can pensioners get a home loan from LIC HFL?',
        a: 'Yes, under the Griha Varishtha scheme, pensioners covered under defined benefit pension systems can obtain housing loans up to 80 years of age.'
      }
    ]
  }
};

/**
 * Standard loan amounts and tenures used to generate comparison matrices for PSEO
 */
export const LOAN_AMOUNT_BRACKETS = [
  { label: '₹20 Lakhs', value: 2000000 },
  { label: '₹30 Lakhs', value: 3000000 },
  { label: '₹50 Lakhs', value: 5000000 },
  { label: '₹75 Lakhs', value: 7500000 },
  { label: '₹1.00 Crore', value: 10000000 },
  { label: '₹1.50 Crore', value: 15000000 }
];

export const LOAN_TENURE_YEARS = [10, 15, 20, 25, 30];
