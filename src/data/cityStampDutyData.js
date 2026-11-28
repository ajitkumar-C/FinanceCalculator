/**
 * Programmatic SEO (PSEO) Data Matrix: Indian City-Wise Stamp Duty & Registration
 * Contains statutory rates, cess, registration caps, female concessions, local authority rules,
 * and pre-calculated reference brackets for India's top 10 metropolitan real estate markets.
 */

export const CITIES_STAMP_DUTY = {
  mumbai: {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    stateKey: 'MAHARASHTRA',
    authority: 'MMRDA & IGR Maharashtra',
    governingAct: 'Maharashtra Stamp Act, 1958 (Schedule I, Article 25)',
    maleRate: 6.0,
    femaleRate: 5.0,
    jointRate: 5.5,
    cessRate: 1.0, // 1% Metro Cess across MMRDA
    cessName: 'MMRDA Metro Cess & Transport Surcharge',
    registrationFeeRate: 1.0,
    registrationCap: 30000, // Capped at ₹30,000 for properties above ₹30 Lakhs
    femaleConcessionText: '1% concession on stamp duty for individual female buyers (subject to 15-year non-resale condition).',
    description: 'Calculate property stamp duty and registration fees in Mumbai, Navi Mumbai, and Thane under MMRDA limits. Features 1% Metro Cess and statutory ₹30,000 registration fee cap.',
    metaTitle: 'Stamp Duty in Mumbai 2026: Property Registration Charges & Metro Cess',
    metaDesc: 'Calculate Mumbai property stamp duty and registration charges for 2026. Includes 1% MMRDA Metro Cess, ₹30,000 registration fee cap, and female buyer concessions.',
    keyHighlights: [
      'Base stamp duty is 5% for male buyers, plus 1% Metro Cess = 6% total.',
      'Women homebuyers receive 1% rebate (5% total including Metro Cess).',
      'Registration charges are strictly capped at ₹30,000 for properties priced above ₹30 Lakhs.',
      'Ready Reckoner Rates (ASR) updated annually by the Maharashtra Government dictate minimum stampable value.'
    ],
    faqs: [
      {
        q: 'What is the total stamp duty and registration fee for a ₹1 Crore flat in Mumbai?',
        a: 'For a ₹1 Crore flat in Mumbai, a male buyer pays 6% total stamp duty (5% base + 1% Metro Cess) = ₹6,00,000. Registration fee is capped at ₹30,000. Total government outgo is ₹6,30,000.'
      },
      {
        q: 'Is there a stamp duty concession for female buyers in Mumbai?',
        a: 'Yes. Under Maharashtra Government policy, female buyers get a 1% rebate on base stamp duty (4% base + 1% Metro Cess = 5% total), saving ₹1 Lakh on a ₹1 Crore property.'
      },
      {
        q: 'What is the registration charge cap in Mumbai?',
        a: 'For properties valued above ₹30 Lakhs, the registration fee in Maharashtra is capped at a flat ₹30,000 rather than an uncapped 1%.'
      }
    ]
  },

  bangalore: {
    id: 'bangalore',
    name: 'Bangalore (Bengaluru)',
    state: 'Karnataka',
    stateKey: 'KARNATAKA',
    authority: 'BBMP / BDA & Kaveri 2.0 Portal',
    governingAct: 'Karnataka Stamp Act, 1957 & Registration Rules',
    maleRate: 5.0,
    femaleRate: 5.0,
    jointRate: 5.0,
    cessRate: 0.6, // 10% cess on stamp duty (0.5% effective on property value) + 2% surcharge in BBMP/BDA
    cessName: 'BBMP / BDA Urban Surcharge & Infrastructure Cess',
    registrationFeeRate: 1.0,
    registrationCap: 0, // No cap in Karnataka
    femaleConcessionText: 'Karnataka currently does not offer an additional gender-based stamp duty concession for female buyers.',
    description: 'Calculate Bangalore stamp duty and registration fees online via Kaveri 2.0 guidance. Includes BBMP/BDA urban surcharges, guidance value slabs, and uncapped 1% registration fees.',
    metaTitle: 'Stamp Duty in Bangalore 2026: BBMP Charges & Kaveri 2.0 Guidance Rates',
    metaDesc: 'Calculate Bangalore property stamp duty and registration charges for 2026. Includes revised Karnataka guidance values, BBMP urban surcharges, and Kaveri 2.0 calculations.',
    keyHighlights: [
      'Standard stamp duty is 5% on properties valued above ₹45 Lakhs in Bangalore urban areas.',
      'Properties priced between ₹21L and ₹45L attract a reduced 3% stamp duty; properties under ₹21L attract 2%.',
      'BBMP / BDA areas levy a 10% cess on stamp duty and a 2% municipal surcharge.',
      'Registration fee is 1% of the property value with no upper ceiling.'
    ],
    faqs: [
      {
        q: 'What are the stamp duty rates in Bangalore for properties above ₹45 Lakhs?',
        a: 'Properties exceeding ₹45 Lakhs attract a 5% basic stamp duty plus urban cesses, resulting in approximately 5.6% total duty, plus 1% registration fee.'
      },
      {
        q: 'Is registration fee capped in Karnataka?',
        a: 'No. Karnataka levies a flat 1% registration fee on the registered guidance value with no maximum monetary ceiling.'
      },
      {
        q: 'How does Kaveri 2.0 affect property registration in Bangalore?',
        a: 'Kaveri 2.0 is Karnataka’s paperless registration portal requiring e-stamping and online pre-verification of sale deeds before sub-registrar booking.'
      }
    ]
  },

  delhi: {
    id: 'delhi',
    name: 'Delhi NCR',
    state: 'Delhi (NCT)',
    stateKey: 'DELHI',
    authority: 'Delhi Revenue Department & DDA / MCD',
    governingAct: 'Indian Stamp Act, 1899 (Delhi Amendment) & Registration Act 1908',
    maleRate: 6.0,
    femaleRate: 4.0, // Huge 2% discount
    jointRate: 5.0,
    cessRate: 0.0,
    cessName: 'Municipal Corporation of Delhi (MCD) Transfer Duty included in Base',
    registrationFeeRate: 1.0,
    registrationCap: 0,
    femaleConcessionText: 'Delhi offers an industry-leading 2% stamp duty concession for female buyers (4% vs 6% for males).',
    description: 'Calculate Delhi property stamp duty and registration charges across MCD and NDMC circles. Features 2% female ownership rebate and Category A to H circle rates.',
    metaTitle: 'Stamp Duty in Delhi 2026: MCD Property Registration Rates & 2% Female Rebate',
    metaDesc: 'Calculate Delhi stamp duty and property registration charges for 2026. Learn circle rates for Category A-H properties, MCD transfer duty, and the 2% women buyer concession.',
    keyHighlights: [
      'Male buyers pay 6% total stamp duty (including 3% MCD transfer duty).',
      'Female buyers pay only 4% total stamp duty, representing substantial savings.',
      'Joint ownership (Male + Female) is charged at a blended 5% rate.',
      'Registration charges are 1% of property consideration or circle rate, whichever is higher.'
    ],
    faqs: [
      {
        q: 'How much can a woman save on stamp duty in Delhi?',
        a: 'A female buyer in Delhi pays 4% stamp duty compared to 6% for a male buyer. On a ₹1 Crore property, this represents an immediate cash saving of ₹2,00,000.'
      },
      {
        q: 'What are Delhi Circle Rate categories?',
        a: 'Delhi categorizes residential areas from Category A (posh areas like Vasant Vihar, Golf Links) down to Category H (unauthorized regularized colonies) with differing base rates per square meter.'
      },
      {
        q: 'Is MCD transfer duty included in Delhi stamp duty?',
        a: 'Yes, the 6% rate comprises 3% basic stamp duty and 3% MCD transfer duty.'
      }
    ]
  },

  pune: {
    id: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    stateKey: 'MAHARASHTRA',
    authority: 'PMC / PCMC & IGR Maharashtra',
    governingAct: 'Maharashtra Stamp Act, 1958',
    maleRate: 6.0,
    femaleRate: 5.0,
    jointRate: 5.5,
    cessRate: 1.0, // 1% Metro Cess in PMC & PCMC
    cessName: 'Pune Metro Rail Cess (PMC & PCMC limits)',
    registrationFeeRate: 1.0,
    registrationCap: 30000,
    femaleConcessionText: '1% stamp duty concession for sole female property purchasers in Pune municipal limits.',
    description: 'Calculate Pune and PCMC property stamp duty and registration charges. Includes 1% Pune Metro Rail cess, female concession, and ₹30,000 registration fee cap.',
    metaTitle: 'Stamp Duty in Pune 2026: PMC & PCMC Registration Charges & Metro Cess',
    metaDesc: 'Accurate Pune property stamp duty calculator for 2026. Calculate PMC & PCMC charges with 1% Pune Metro Cess, female buyer discounts, and ₹30k registration fee cap.',
    keyHighlights: [
      'Total stamp duty in PMC and PCMC is 6% for male buyers (5% base + 1% Pune Metro Cess).',
      'Female buyers pay 5% total duty (4% base + 1% Metro Cess).',
      'Flat registration charge of ₹30,000 applies to properties above ₹30 Lakhs.',
      'PMRDA fringe areas without Metro rail notifications may be exempt from the 1% Metro Cess.'
    ],
    faqs: [
      {
        q: 'Is Pune Metro Cess applicable across all parts of Pune?',
        a: 'The 1% Metro Cess applies within the municipal limits of Pune Municipal Corporation (PMC) and Pimpri-Chinchwad Municipal Corporation (PCMC).'
      },
      {
        q: 'What is the registration fee for a ₹60 Lakh flat in Pune?',
        a: 'Because ₹60 Lakhs exceeds the ₹30 Lakh threshold in Maharashtra, registration fee is capped at ₹30,000.'
      }
    ]
  },

  hyderabad: {
    id: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    stateKey: 'TELANGANA',
    authority: 'GHMC & IGRS Telangana Portal',
    governingAct: 'Indian Stamp Act, 1899 (Telangana Amendment)',
    maleRate: 6.0,
    femaleRate: 6.0,
    jointRate: 6.0,
    cessRate: 0.5,
    cessName: 'Telangana Transfer of Property Duty (0.5%)',
    registrationFeeRate: 1.5, // 1.5% in Telangana
    registrationCap: 0,
    femaleConcessionText: 'Telangana does not currently offer a dedicated stamp duty discount for female property buyers.',
    description: 'Calculate Hyderabad stamp duty and registration fees for apartments and plots in GHMC, Cyberabad, and HMDA limits. Uses 7.5% composite government charges.',
    metaTitle: 'Stamp Duty in Hyderabad 2026: GHMC Flat Registration Charges & IGRS Rates',
    metaDesc: 'Calculate Hyderabad property stamp duty and registration charges for 2026. Covers GHMC, HMDA, and Gachibowli flat registrations with total 7.5% government duties.',
    keyHighlights: [
      'Total government charges in Hyderabad equal 7.5% (4% basic stamp duty + 1.5% transfer duty + 0.5% cess + 1.5% registration fee).',
      'Rates apply uniformly to male, female, and joint owners.',
      'IGRS Telangana provides online market value assistance for non-agricultural plots and apartments.'
    ],
    faqs: [
      {
        q: 'What is the total property registration cost in Hyderabad?',
        a: 'In Hyderabad (GHMC limits), total government charges are 7.5% of the market value or consideration, consisting of 6% total stamp duty and 1.5% registration fee.'
      },
      {
        q: 'Is there a stamp duty concession for women in Hyderabad?',
        a: 'No. Telangana levies a uniform 7.5% total rate regardless of the buyer’s gender.'
      }
    ]
  },

  chennai: {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    stateKey: 'TAMIL_NADU',
    authority: 'Greater Chennai Corporation (GCC) & TNREGINET',
    governingAct: 'Tamil Nadu Stamp Act & Registration (Tamil Nadu Amendment) Act',
    maleRate: 7.0,
    femaleRate: 7.0,
    jointRate: 7.0,
    cessRate: 0.0,
    cessName: 'Included in 7% Composite Stamp Duty',
    registrationFeeRate: 2.0, // 2% registration in Tamil Nadu (lowered from 4% under revised composite scheme)
    registrationCap: 0,
    femaleConcessionText: 'Tamil Nadu does not offer a female buyer stamp duty concession.',
    description: 'Calculate Chennai property stamp duty and registration fees via TNREGINET guidelines. Covers Composite Value System for multi-story apartments and villas.',
    metaTitle: 'Stamp Duty in Chennai 2026: TNREGINET Registration Charges & Composite Value',
    metaDesc: 'Calculate Chennai property stamp duty and registration charges for 2026. Features the Tamil Nadu composite value system, 7% stamp duty, and 2% registration fees.',
    keyHighlights: [
      'Standard stamp duty in Chennai is 7% of property market value.',
      'Registration fee is 2% (revised from 4% under the Tamil Nadu composite value regime).',
      'Total government outgo is 9% on residential property transfers.',
      'TNREGINET portal requires digital biometric verification for document execution.'
    ],
    faqs: [
      {
        q: 'What is the total stamp duty and registration fee in Chennai?',
        a: 'The total government levy in Chennai is 9% (7% stamp duty + 2% registration fee) calculated on the guideline value or consideration.'
      },
      {
        q: 'What is the Composite Value System in Tamil Nadu?',
        a: 'Tamil Nadu introduced composite valuation for apartments to combine undivided share of land (UDS) and built-up area into a single fair valuation metric.'
      }
    ]
  },

  gurgaon: {
    id: 'gurgaon',
    name: 'Gurgaon (Gurugram)',
    state: 'Haryana',
    stateKey: 'HARYANA',
    authority: 'MCG / GMDA & Jamabandi Haryana Portal',
    governingAct: 'Indian Stamp (Haryana Amendment) Act',
    maleRate: 7.0, // Urban areas
    femaleRate: 5.0, // 2% concession
    jointRate: 6.0,
    cessRate: 0.0,
    cessName: 'Municipal Surcharge integrated into 7% rate',
    registrationFeeRate: 0.0,
    registrationCap: 50000, // Haryana uses tiered slab up to ₹50,000 max
    femaleConcessionText: 'Haryana grants a 2% stamp duty concession for female buyers in Gurgaon urban areas (5% vs 7%).',
    description: 'Calculate Gurgaon and DLF/Golf Course Road stamp duty and registry charges. Includes 2% female buyer concession and Haryana’s ₹50,000 maximum slab registration cap.',
    metaTitle: 'Stamp Duty in Gurgaon 2026: MCG Registry Charges & 2% Female Rebate',
    metaDesc: 'Calculate Gurgaon (Gurugram) property stamp duty and registration fees for 2026. Covers MCG urban areas, 2% women discount, and Haryana tiered registration fee caps.',
    keyHighlights: [
      'In Gurgaon municipal (urban) limits, male buyers pay 7% stamp duty.',
      'Female buyers pay 5% stamp duty, saving ₹2 Lakhs on a ₹1 Crore flat purchase.',
      'Joint ownership is taxed at 6%.',
      'Registration fee uses a statutory slab system capped at ₹50,000 for high-value properties.'
    ],
    faqs: [
      {
        q: 'What is the stamp duty in Gurgaon for a woman buyer?',
        a: 'A female buyer pays 5% stamp duty in urban Gurgaon, compared to 7% for a male buyer, plus statutory registration slab charges.'
      },
      {
        q: 'What is the maximum registration charge in Haryana?',
        a: 'For properties valued above ₹25 Lakhs, Haryana’s registration fee is capped at ₹50,000.'
      }
    ]
  },

  noida: {
    id: 'noida',
    name: 'Noida & Greater Noida',
    state: 'Uttar Pradesh',
    stateKey: 'UTTAR_PRADESH',
    authority: 'NOIDA / YEIDA & IGRS UP Portal',
    governingAct: 'Indian Stamp (Uttar Pradesh Amendment) Act',
    maleRate: 7.0,
    femaleRate: 6.0, // Concession on up to ₹10 Lakhs of value (effectively ₹10,000 max saving in UP)
    jointRate: 6.5,
    cessRate: 0.0,
    cessName: 'Included in 7% UP Stamp Duty',
    registrationFeeRate: 1.0,
    registrationCap: 0,
    femaleConcessionText: 'UP offers a 1% rebate on up to ₹10 Lakhs of property value for female owners (maximum ₹10,000 benefit).',
    description: 'Calculate Noida, Greater Noida, and Yamuna Expressway property stamp duty and sub-registrar charges under IGRS UP circle rates. Includes 7% base duty and 1% registration fee.',
    metaTitle: 'Stamp Duty in Noida 2026: Greater Noida Registry Charges & Circle Rates',
    metaDesc: 'Calculate Noida and Greater Noida property stamp duty and registry fees for 2026. Understand UP 7% stamp duty, 1% registry charges, and authority lease deed rules.',
    keyHighlights: [
      'Standard stamp duty in Noida and Greater Noida is 7% of circle rate or sale agreement value.',
      'Registration fee is an uncapped 1% of property value.',
      'Total government charges equal 8% on typical apartment registry.',
      'Sub-registrar deeds in Noida also require Authority tripartite execution compliance.'
    ],
    faqs: [
      {
        q: 'How much is the registry cost for a ₹50 Lakh apartment in Noida?',
        a: 'On a ₹50 Lakh property in Noida, 7% stamp duty equals ₹3,50,000 and 1% registration fee equals ₹50,000, for a total government cost of ₹4,00,000.'
      },
      {
        q: 'Does Noida offer female stamp duty concessions?',
        a: 'Uttar Pradesh offers a 1% rebate on the first ₹10 Lakhs of property valuation for female buyers, yielding a maximum discount of ₹10,000.'
      }
    ]
  },

  kolkata: {
    id: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    stateKey: 'WEST_BENGAL',
    authority: 'KMC & Directorate of Registrations West Bengal',
    governingAct: 'Indian Stamp (West Bengal Amendment) Act',
    maleRate: 6.0, // 6% on properties > ₹1 Crore in urban KMC limits (5% on <= ₹1 Crore)
    femaleRate: 6.0,
    jointRate: 6.0,
    cessRate: 0.0,
    cessName: 'Corporation Area Surcharge incorporated in base',
    registrationFeeRate: 1.0,
    registrationCap: 0,
    femaleConcessionText: 'West Bengal does not provide a gender-specific stamp duty rebate.',
    description: 'Calculate Kolkata property stamp duty and registration fees under KMC and GMDA circles. Features tiered duty rates for properties above and below ₹1 Crore.',
    metaTitle: 'Stamp Duty in Kolkata 2026: KMC Property Registration Rates & Slabs',
    metaDesc: 'Calculate Kolkata property stamp duty and registration charges for 2026. Includes KMC urban rates, post-pandemic duty rationalization, and 1% registration fees.',
    keyHighlights: [
      'Properties priced up to ₹1 Crore in Kolkata urban areas attract 5% stamp duty.',
      'Properties exceeding ₹1 Crore attract 6% stamp duty.',
      'Registration charges are 1% of the assessed market value with no cap.',
      'Stamp duty is calculated based on market valuation determined by the Inspector General of Registration (e-Nathikaran).'
    ],
    faqs: [
      {
        q: 'What is the stamp duty on properties above ₹1 Crore in Kolkata?',
        a: 'In KMC urban areas, properties valued above ₹1 Crore attract 6% stamp duty plus 1% registration fee, making the total levy 7%.'
      },
      {
        q: 'Does West Bengal offer lower rates for rural or panchayat areas?',
        a: 'Yes, properties in panchayat areas typically enjoy a 1% lower stamp duty rate (4% up to ₹1 Crore and 5% above ₹1 Crore).'
      }
    ]
  },

  ahmedabad: {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    stateKey: 'GUJARAT',
    authority: 'AMC / AUDA & Garvi Gujarat Portal',
    governingAct: 'Gujarat Stamp Act, 1958',
    maleRate: 4.9,
    femaleRate: 3.9, // 1% concession for female buyers
    jointRate: 4.4,
    cessRate: 0.0,
    cessName: 'Included in Basic Stamp Duty',
    registrationFeeRate: 1.0,
    registrationCap: 0,
    femaleConcessionText: 'Gujarat offers full 1% basic stamp duty exemption for female property purchasers.',
    description: 'Calculate Ahmedabad and Gandhinagar property stamp duty and registration fees via Garvi Gujarat. Features 1% female buyer exemption and AMC jantri valuation guidelines.',
    metaTitle: 'Stamp Duty in Ahmedabad 2026: AMC Property Registration Charges & Jantri Rates',
    metaDesc: 'Calculate Ahmedabad stamp duty and registration charges for 2026. Features Garvi Gujarat e-stamping, 1% female buyer concession, and AMC jantri market valuation.',
    keyHighlights: [
      'Base stamp duty for male buyers in Ahmedabad is 4.9% of consideration or Jantri value.',
      'Female buyers pay only 3.9% stamp duty (a full 1% concession).',
      'Registration fee is 1% of property value with no upper monetary cap.',
      'Jantri rates fixed by the Revenue Department serve as the statutory benchmark.'
    ],
    faqs: [
      {
        q: 'What is the stamp duty for women buyers in Ahmedabad?',
        a: 'Female buyers in Gujarat pay 3.9% stamp duty compared to 4.9% for male buyers, saving ₹1 Lakh on a ₹1 Crore property.'
      },
      {
        q: 'What is Jantri in Gujarat property registration?',
        a: 'Jantri is the government’s benchmark valuation index for land and buildings in Gujarat. Stamp duty must be paid on Jantri or actual sale value, whichever is higher.'
      }
    ]
  }
};

/**
 * Standard property price brackets used to generate comparison tables for PSEO
 */
export const PROPERTY_PRICE_BRACKETS = [
  { label: '₹30 Lakhs', value: 3000000 },
  { label: '₹50 Lakhs', value: 5000000 },
  { label: '₹75 Lakhs', value: 7500000 },
  { label: '₹1.00 Crore', value: 10000000 },
  { label: '₹1.50 Crore', value: 15000000 },
  { label: '₹2.00 Crore', value: 20000000 },
  { label: '₹3.00 Crore', value: 30000000 }
];
