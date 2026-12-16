/**
 * Utility to dynamically inject JSON-LD Schema markup into the head element.
 * Fully optimized for Google E-E-A-T, Clean Canonical URLs, and Rich Search Snippets.
 */

import { getCanonicalUrl, getCleanPath, CALCULATOR_ROUTES, STATIC_ROUTES } from './routes';
import { CITIES_STAMP_DUTY } from '../data/cityStampDutyData';
import { BANKS_HOME_LOAN } from '../data/bankHomeLoanData';

const schemas = {
  emi: {
    name: "Home Loan EMI Calculator 2026: SBI, HDFC, ICICI & Personal Loan EMI",
    description: "Calculate monthly Home Loan, Car Loan & Personal Loan EMIs in seconds. View exact total interest, principal breakdown & 20-year amortization schedules for SBI, HDFC, ICICI & Axis.",
    keywords: "emi calculator, home loan emi, car loan emi, personal loan emi, emi cal, sbi home loan emi calculator, vehicle loan emi, auto emi",
    category: "FinancialCalculator",
    citation: "RBI Master Direction on Floating Rate Loans & Prepayment Charges DBOD.No.Dir.BC.107/13.03.00/2011-12"
  },
  eligibility: {
    name: "Home Loan Eligibility & FOIR Calculator 2026: Check Borrowing Limit",
    description: "Find your maximum Home Loan & Personal Loan limit instantly using bank FOIR norms (50-60%). Enter salary & existing EMIs to view exact eligible loan amount.",
    keywords: "loan eligibility, loan eligibility calculator, foir calculator, foir calculation, home loan eligibility, personal loan eligibility, check loan eligibility, sbi home loan eligibility based on salary",
    category: "FinancialCalculator",
    citation: "Indian Banking Association (IBA) & RBI Retail Lending Guidelines"
  },
  clp: {
    name: "CLP Calculator: Stage-Wise Builder Payment & Pre-EMI Schedule (MahaRERA)",
    description: "Calculate exact slab-wise Construction Linked Plan (CLP) demands, Pre-EMI interest & 5% GST for under-construction flats across 10+ floors.",
    keywords: "construction linked plan calculator, clp calculator, pre emi calculator, slab wise payment calculator, maharera payment schedule, under construction flat calculator, building construction payment plan, pre emi vs full emi calculator",
    category: "FinancialCalculator",
    citation: "Real Estate (Regulation and Development) Act 2016, Section 2(k) & MahaRERA Model Agreement"
  },
  ppf: {
    name: "PPF Calculator 2026: Public Provident Fund 7.1% Tax-Free Returns",
    description: "Calculate 15-year PPF maturity corpus and tax-free interest at 7.1% p.a. Compare monthly vs annual before-5th-of-month deposits and 5-year extension blocks.",
    keywords: "ppf calculator, public provident fund calculator, ppf calculation, ppf interest rate, ppf online, ppf return calculator",
    category: "InvestmentCalculator",
    citation: "Public Provident Fund Scheme, 2019 & Ministry of Finance Small Savings Gazette Notifications"
  },
  pf: {
    name: "EPF / PF Calculator 2026: Calculate PF Balance & 8.25% Interest Online",
    description: "Estimate your EPF retirement balance at 8.25% interest rate. Includes Employee 12%, Employer 3.67% EPF + EPS split, annual salary hike & VPF contribution.",
    keywords: "epf calculator, pf calculator, online pf calculator, pf balance calculator, epf interest rate 8.25, provident fund calculator, epf balance check online",
    category: "RetirementCalculator",
    citation: "Employees Provident Funds and Miscellaneous Provisions Act, 1952 (EPFO Notification for 8.25% Interest)"
  },
  sip: {
    name: "SIP Calculator 2026: Mutual Fund Returns, Step-Up SIP & Wealth Chart",
    description: "Free Mutual Fund SIP calculator with year-by-year compounding charts. Estimate maturity wealth, total invested amount & step-up SIP returns instantly.",
    keywords: "sip calculator, sip return calculator, systematic investment plan, mutual fund sip calculator, sip compounding calculator, sip wealth planner, step up sip",
    category: "InvestmentCalculator",
    citation: "Association of Mutual Funds in India (AMFI) Compound Growth Standards"
  },
  fd: {
    name: "FD Calculator 2026: SBI, HDFC & Post Office Fixed Deposit Interest",
    description: "Calculate Fixed Deposit maturity value and quarterly compounded interest for SBI, HDFC, ICICI & Post Office FDs. Includes Senior Citizen +0.50% rate comparison.",
    keywords: "fd calculator, fixed deposit calculator, sbi fd calculator, post office fd interest rate, fd compounding calculator",
    category: "SavingsCalculator",
    citation: "Indian Banks Association (IBA) Standard Rules on Quarterly Interest Compounding"
  },
  rd: {
    name: "RD Calculator 2026: Recurring Deposit Monthly Savings & Maturity",
    description: "Calculate SBI, HDFC & Post Office Recurring Deposit (RD) maturity amount and interest earned with exact quarterly bank compounding formulas.",
    keywords: "rd calculator, recurring deposit calculator, sbi rd calculator, post office rd calculator, rd interest rate, rd maturity calculator, recurring deposit interest calculator",
    category: "SavingsCalculator",
    citation: "Post Office Recurring Deposit Rules 2019 & RBI Commercial Banking Regulations"
  },
  nps: {
    name: "NPS Calculator 2026: National Pension Scheme Corpus & Monthly Pension",
    description: "Calculate NPS Tier-1 retirement corpus, 60% tax-free lumpsum withdrawal, and monthly annuity pension payouts. Includes Section 80CCD(1B) & 80CCD(2) tax savings.",
    keywords: "national pension scheme india calculator, how to calculate nps, how to calculate nps pension, nps calculator, nps calculator online, nps calculation formula, national pension scheme, nps tier 1, nps tier 2, best nps calculator, pension calculator",
    category: "RetirementCalculator",
    citation: "Pension Fund Regulatory and Development Authority (PFRDA) Exit & Withdrawal Guidelines"
  },
  retirement: {
    name: "Retirement Planner India: Inflation-Adjusted Corpus & SWP Calculator",
    description: "Calculate how much corpus you need to retire in India adjusted for 6-7% inflation. Check required monthly SIP and post-retirement SWP drawdown survival.",
    keywords: "retirement planner, pension planner, retirement planning tools, retirement corpus, financial independence retirement, early retirement calculator",
    category: "RetirementCalculator",
    citation: "Indian Life Insurance Council Actuarial Life Expectancy & Inflation Models"
  },
  tax: {
    name: "Income Tax Calculator FY 2026-27: Old vs New Regime (Zero Tax up to ₹12L)",
    description: "Compare Old vs New Tax Regime for FY 2026-27 (AY 2027-28). Includes ₹75k Standard Deduction, Sec 87A ₹12L zero-tax rebate & Employer NPS 80CCD(2).",
    keywords: "income tax calculator, old vs new tax regime, budget 2025 tax slabs, tax calculator fy 2026-27, section 87a rebate, employer nps deduction 80ccd 2, tax slabs india",
    category: "TaxCalculator",
    citation: "Income Tax Act, 1961 - Sections 115BAC, 87A, 80C, 80CCD(2) & Finance Acts"
  },
  mutualfund: {
    name: "Mutual Fund Calculator: Lumpsum & SIP CAGR Returns Calculator",
    description: "Estimate your mutual fund returns online. Calculate lumpsum investments and Systematic Investment Plan (SIP) growth based on historical CAGR returns.",
    keywords: "mutual fund calculator, lumpsum mutual fund calculator, mf calculator, mutual fund return calculator, mutual fund cagr, mutual fund growth calculator",
    category: "InvestmentCalculator",
    citation: "SEBI (Mutual Funds) Regulations, 1996 and AMFI Benchmark CAGR Conventions"
  },
  compound: {
    name: "Compound Interest Calculator India: Daily, Monthly & Yearly Returns",
    description: "Calculate compound interest and cumulative returns online in Rupees (₹) with daily, monthly, quarterly, or yearly compounding frequencies.",
    keywords: "cumulative calculator, cumulative interest calculator, compound interest calculator, daily compound interest, compound interest formula, compound savings calculator, interest on interest calculator",
    category: "SavingsCalculator",
    citation: "Standard Compound Interest Mathematics & Financial Compounding Formulae"
  },
  stampduty: {
    name: "Stamp Duty & Registration Charges Calculator 2026: All Indian States",
    description: "Calculate exact property Stamp Duty, Metro Cess & Registration Fee across 15+ Indian states (Maharashtra, Karnataka, Delhi, UP, TN, Gujarat) with female rebates.",
    keywords: "stamp duty calculator, property registration charges, maharashtra stamp duty, stamp duty calculator delhi, stamp duty calculator bangalore, female stamp duty concession",
    category: "RealEstateCalculator",
    citation: "Indian Stamp Act, 1899 & Respective State Stamp & Registration Department Gazette Rules"
  },
  capitalgains: {
    name: "Property Capital Gains Tax Calculator 2026: 20% Indexation vs 12.5%",
    description: "Compare Budget 2024 Old Regime (20% with CII Indexation) vs New Regime (12.5% flat) for property LTCG tax plus Section 54 / 54EC exemptions.",
    keywords: "property capital gains tax calculator, ltcg on property, budget 2024 property tax, cii cost inflation index, section 54 exemption, capital gains on flat sale",
    category: "TaxCalculator",
    citation: "Section 48, 54 & 112 of Income Tax Act 1961 as amended by Finance (No. 2) Act 2024"
  },
  carpetarea: {
    name: "RERA Carpet Area Calculator: Loading % & Sq.Ft to Gaj, Guntha Converter",
    description: "Convert Super Built-Up Area to RERA Net Carpet Area with exact builder loading %. Instant land converter for Sq.Ft, Gaj, Guntha, Bigha, Kanal & Acres.",
    keywords: "carpet area calculator, rera carpet area, super built up area, loading percentage calculator, sq ft to gaj converter, guntha to sq ft, bigha to sq ft",
    category: "RealEstateCalculator",
    citation: "RERA Act 2016, Section 2(k) Net Usable Floor Area Definition"
  },
  propertytax: {
    name: "Property Tax Calculator India: Mumbai BMC, Bangalore BBMP, Delhi MCD",
    description: "Estimate annual municipal property tax online for Mumbai (BMC), Bangalore (BBMP), Delhi (MCD), Pune (PMC), Hyderabad (GHMC), and Chennai (GCC).",
    keywords: "property tax calculator, bmc property tax, bbmp property tax calculator, mcd property tax, pmc property tax, municipal tax calculator india",
    category: "RealEstateCalculator",
    citation: "Municipal Corporation Property Tax Assessment Rules & Unit Area / Capital Value Systems"
  },
  brokerage: {
    name: "Real Estate Brokerage Calculator: Commission %, 18% GST & 5% TDS (194H)",
    description: "Calculate property sale & rental broker commission (1-2% or 1-month rent) with exact 18% GST and 5% Section 194H TDS deduction breakdown.",
    keywords: "brokerage calculator, real estate commission calculator, property broker commission, section 194h tds brokerage, 18 gst on brokerage",
    category: "RealEstateCalculator",
    citation: "Section 194H of Income Tax Act 1961 & CGST Act 2017 (18% Service Tax on Brokerage)"
  },
  rentalyield: {
    name: "Rental Yield & Real Estate ROI Calculator: Gross & Net Property Returns",
    description: "Calculate gross and net rental yield, annual cash flow, and 10-year property appreciation CAGR for residential and commercial real estate investments.",
    keywords: "rental yield calculator, property roi calculator, rental yield india, gross vs net rental yield, cap rate calculator property, real estate return calculator",
    category: "InvestmentCalculator",
    citation: "Standard Real Estate Investment Appraisal & Net Operating Income (NOI) Financial Modeling"
  },
  reralookup: {
    name: "RERA Project Lookup & State Directory: Verify Builder Compliance & Approvals",
    description: "Search registered real estate projects across 20+ Indian State RERA portals (MahaRERA, UP RERA, K-RERA, WBRERA). Verify approvals & escrow bank accounts.",
    keywords: "rera lookup, rera project search, maharera project lookup, up rera search, karnataka rera lookup, verify rera registration, rera compliance checklist",
    category: "RealEstateDirectory",
    citation: "Section 4(2)(l)(D) of RERA Act 2016 (Mandatory 70% Project Escrow Account)"
  },
  rentalagreement: {
    name: "Free Rental Agreement Generator: 11-Month Leave & License PDF Draft",
    description: "Generate customized, legally formatted Indian residential & commercial 11-month leave and license agreements with lock-in, deposit & one-click PDF print.",
    keywords: "rental agreement generator, rent agreement draft, leave and license agreement format, 11 month rent agreement format, printable rental agreement pdf",
    category: "LegalDocumentGenerator",
    citation: "Indian Easements Act, 1882 & Registration Act, 1908 (11-Month Lease Conventions)"
  },
  prepay: {
    name: "Home Loan Prepayment vs SIP Calculator: Prepay vs Invest Battlefield",
    description: "Compare home loan prepayment against investing in a Mutual Fund SIP. Calculate interest saved, tenure cut, and the exact debt-free crossover year where SIP exceeds loan debt.",
    keywords: "home loan prepayment calculator, prepay vs sip, loan prepayment vs mutual fund, sbi home loan prepayment calculator, extra emi calculator",
    category: "FinancialCalculator",
    citation: "RBI Master Direction on Floating Rate Loans DBOD.No.Dir.BC.107/13.03.00/2011-12 & AMFI Compounding Guidelines"
  },
  rentvsbuy: {
    name: "Rent vs Buy Calculator India 2026: Exact Break-Even & Opportunity Cost",
    description: "Evaluate whether buying a home or renting and investing in equity mutual funds builds more wealth in India. Factors down payment opportunity cost, stamp duty, maintenance, and rent inflation.",
    keywords: "rent vs buy calculator, rent or buy home calculator india, real estate opportunity cost, buy vs rent apartment bangalore mumbai",
    category: "RealEstateCalculator",
    citation: "National Housing Bank (NHB) RESIDEX Data & Long-Term Real Estate vs Equity Returns"
  },
  taxarbitrage: {
    name: "Tax Arbitrage & Capital Gains Optimizer 2026: Salary, Equity & Property",
    description: "Optimize total annual tax across Salary (Old vs New Regime), Equity STCG (20%) & LTCG (12.5% above ₹1.25L), and Real Estate pre-2024 grandfathering.",
    keywords: "capital gains tax optimizer, tax arbitrage calculator india, equity stcg 20 ltcg 12.5 calculator, budget 2024 capital gains calculator, property grandfathering tax",
    category: "TaxCalculator",
    citation: "Finance (No. 2) Act 2024 & Income Tax Act 1961 Sections 111A, 112A, 112 & 115BAC"
  },
  home: {
    name: "RupeeBuddy: Free Indian Financial & Real Estate Calculators",
    description: "Free online financial calculators for India. Calculate Income Tax (Old vs New Regime with NPS), Home Loan EMI, Mutual Fund SIP returns, PPF, and EPF balances instantly.",
    keywords: "rupee buddy, rupeebuddy, finance calculator, emi calculator, sip calculator, income tax calculator, old vs new tax regime, ppf calculator, epf calculator, nps calculator, india finance",
    category: "FinancialSuite",
  },
  about: {
    name: "About Us | RupeeBuddy",
    description: "Learn about RupeeBuddy.in. Our mission is to provide clean, interactive, math-driven personal finance calculators with 100% data privacy.",
    keywords: "about rupeebuddy, personal finance india, zero data collection, about us rupeebuddy",
    category: "AboutPage",
  },
  privacy: {
    name: "Privacy Policy | RupeeBuddy",
    description: "Read our privacy policy. We commit to a zero-data-collection policy for all our financial calculator tools. Your data remains on your local browser.",
    keywords: "privacy policy rupeebuddy, zero tracking, ad free finance",
    category: "PrivacyPage",
  },
  contact: {
    name: "Contact Us & Support | RupeeBuddy",
    description: "Get in touch with the RupeeBuddy team for inquiries, feature requests, or calculator feedback.",
    keywords: "contact rupeebuddy, support team, email rupeebuddy, support page",
    category: "ContactPage",
  },
  editorial: {
    name: "Editorial Policy & Financial Standards | RupeeBuddy",
    description: "RupeeBuddy editorial guidelines, mathematical verification protocols, and statutory citation framework vetted by Chartered Accountants and SEBI RIAs.",
    keywords: "editorial policy, financial review board, statutory citations, rbi guidelines, income tax act",
    category: "AboutPage",
  },
  blogs: {
    name: "RupeeBuddy Financial Guides & Wealth Library",
    description: "Explore comprehensive expert financial guides and articles on income tax planning, mutual fund compound interest growth, retirement corpus accumulation, and debt reduction strategies in India.",
    keywords: "finance guides, investment articles, wealth strategies india, personal finance blogs, saving tips",
    category: "FinanceGuides",
  },
  'blogs-investment': {
    name: "Investment Guides: Stocks, Mutual Funds, Algos & Wealth Strategies",
    description: "Explore 33 expert investment guides covering AI trading bots, no-code algorithmic portfolios, SIP compounding, mutual fund vs gold comparison, and SGB strategies in India.",
    keywords: "investment guides, stock trading bots, mutual fund compounding, sip calculator guides, sovereign gold bond, index fund investing",
    category: "FinanceGuides",
  },
  'blogs-loans': {
    name: "Loan & Debt Guides: Home Loans, FOIR, Prepayments & CIBIL",
    description: "Explore 17 practical borrowing guides on reducing home loan interest, calculating bank FOIR ratios, debt avalanche methods, and boosting CIBIL credit score.",
    keywords: "loan guides, home loan prepayment, foir ratio, cibil score boost, reduce emi, repo rate cut impact",
    category: "FinanceGuides",
  },
  'blogs-realestate': {
    name: "Real Estate Guides: Stamp Duty, RERA, Capital Gains & Property",
    description: "Explore 14 in-depth property guides on state-wise stamp duty, Budget 2024 property capital gains tax, Construction Linked Plans (CLP), and RERA project verification.",
    keywords: "real estate guides, stamp duty rates india, property capital gains 12.5%, rera project verification, 11 month rental agreement",
    category: "FinanceGuides",
  },
  'blogs-retirement': {
    name: "Retirement & Pension Guides: NPS, EPF, PPF & Senior Citizen Plans",
    description: "Explore 14 sovereign retirement guides comparing NPS vs PPF vs EPF, Unified Pension Scheme (UPS), Senior Citizen Savings Scheme (SCSS), and SWP pension strategies.",
    keywords: "retirement guides, nps vs ppf vs epf, unified pension scheme, epf withdrawal rules, scss interest rate, systematic withdrawal plan",
    category: "FinanceGuides",
  },
  'blogs-tax': {
    name: "Tax Slabs & Exemption Guides: Old vs New Regime & Section 80C",
    description: "Explore 11 comprehensive income tax guides breaking down Union Budget tax slabs, Standard Deduction ₹75,000, Section 80C limits, and Capital Gains exemptions.",
    keywords: "tax guides india, old vs new tax regime, section 80c exemptions, budget 2025 tax slabs, save income tax legally",
    category: "FinanceGuides",
  }
};

export function injectCalculatorSchema(calculatorId, category = 'all', articleId = null) {
  // 1. Determine clean canonical URL
  const canonicalUrl = getCanonicalUrl({ calc: calculatorId, category, article: articleId });

  // If an article is specified, set clean article canonical immediately and let Blogs.jsx handle article-specific schema
  if (calculatorId === 'blogs' && articleId) {
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    return;
  }

  // 2. Remove existing schema scripts if any
  const existingScript = document.getElementById("calculator-schema");
  if (existingScript) existingScript.remove();
  const existingBreadcrumb = document.getElementById("breadcrumb-schema");
  if (existingBreadcrumb) existingBreadcrumb.remove();

  const lookupKey = (calculatorId === 'blogs' && category && category !== 'all') 
    ? `blogs-${category}` 
    : calculatorId;
  let details = schemas[lookupKey] || schemas[calculatorId];

  // Dynamic PSEO Resolution for City Stamp Duty
  if (!details && calculatorId === 'stampduty-hub') {
    details = {
      name: "Stamp Duty & Property Registration Charges Across India (2026)",
      description: "Compare state-wise and city-wise property stamp duty rates, registration fees, and female buyer concessions across 15 states and top 10 metropolitan cities.",
      keywords: "stamp duty rates india, property registration charges, state stamp duty comparison, female stamp duty concession",
      category: "FinanceGuides",
      citation: "Indian Stamp Act, 1899 & Respective State Stamp Enactments"
    };
  } else if (!details && calculatorId?.startsWith?.('stampduty-')) {
    const city = CITIES_STAMP_DUTY[calculatorId.replace('stampduty-', '')];
    if (city) {
      details = {
        name: city.metaTitle,
        description: city.metaDesc,
        keywords: `stamp duty in ${city.name.toLowerCase()}, property registration charges ${city.name.toLowerCase()}, ${city.name.toLowerCase()} registry rates 2026, stamp duty female concession ${city.name.toLowerCase()}`,
        category: "RealEstateCalculator",
        citation: `${city.governingAct} under ${city.authority}`,
        faqs: city.faqs
      };
    }
  }

  // Dynamic PSEO Resolution for Bank Home Loan EMI
  if (!details && calculatorId === 'bankemi-hub') {
    details = {
      name: "Top Indian Bank Home Loan Comparison & Rates (2026)",
      description: "Compare home loan interest rates (EBLR/RLLR), monthly EMIs on ₹50L, processing fees, and overdraft schemes across SBI, HDFC, ICICI, Axis, and Bank of Baroda.",
      keywords: "bank home loan comparison, sbi vs hdfc home loan, home loan interest rates 2026, lowest home loan emi",
      category: "FinanceGuides",
      citation: "RBI Master Direction on External Benchmark Lending Rates (EBLR) & Floating Rate Guidelines"
    };
  } else if (!details && calculatorId?.startsWith?.('bankemi-')) {
    const bank = BANKS_HOME_LOAN[calculatorId.replace('bankemi-', '')];
    if (bank) {
      details = {
        name: bank.metaTitle,
        description: bank.metaDesc,
        keywords: `${bank.shortName.toLowerCase()} home loan emi, ${bank.shortName.toLowerCase()} home loan interest rate 2026, calculate ${bank.shortName.toLowerCase()} emi, ${bank.shortName.toLowerCase()} home loan calculator`,
        category: "FinancialCalculator",
        citation: `Reserve Bank of India (RBI) Lending Guidelines & ${bank.name} Master Schedule`,
        faqs: bank.faqs
      };
    }
  }

  if (!details) return;

  // 3. Determine and create main schema object
  let schemaData;
  if (calculatorId === 'home') {
    schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://rupeebuddy.in/#website",
          "url": "https://rupeebuddy.in/",
          "name": "RupeeBuddy",
          "alternateName": ["Rupee Buddy", "RupeeBuddy.in", "rupeebuddy"],
          "description": "Free online financial calculators for India - Income Tax, EMI, SIP, PPF, EPF, and Stamp Duty.",
          "publisher": {
            "@id": "https://rupeebuddy.in/#organization"
          },
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://rupeebuddy.in/calculators/{search_term_string}/"
            },
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": "Organization",
          "@id": "https://rupeebuddy.in/#organization",
          "name": "RupeeBuddy",
          "alternateName": ["Rupee Buddy"],
          "url": "https://rupeebuddy.in/",
          "logo": {
            "@type": "ImageObject",
            "@id": "https://rupeebuddy.in/#logo",
            "url": "https://rupeebuddy.in/favicon.svg",
            "caption": "RupeeBuddy Logo"
          },
          "image": {
            "@id": "https://rupeebuddy.in/#logo"
          },
          "description": "RupeeBuddy is a free Indian personal finance portal providing private client-side calculators for income tax, SIP, loans, and real estate.",
          "sameAs": [
            "https://twitter.com/RupeeBuddy"
          ]
        },
        {
          "@type": "SiteNavigationElement",
          "name": "Income Tax Calculator",
          "url": "https://rupeebuddy.in/calculators/income-tax-calculator/",
          "description": "Compare Old vs New Tax Regime with NPS and Section 87A rebate"
        },
        {
          "@type": "SiteNavigationElement",
          "name": "SIP Calculator",
          "url": "https://rupeebuddy.in/calculators/sip-calculator/",
          "description": "Calculate Mutual Fund Systematic Investment Plan returns"
        },
        {
          "@type": "SiteNavigationElement",
          "name": "Home Loan EMI Calculator",
          "url": "https://rupeebuddy.in/calculators/home-loan-emi-calculator/",
          "description": "Calculate monthly loan EMIs and interest amortization"
        },
        {
          "@type": "SiteNavigationElement",
          "name": "EPF / PF Calculator",
          "url": "https://rupeebuddy.in/calculators/epf-calculator/",
          "description": "Calculate EPF balance and 8.25% interest growth"
        },
        {
          "@type": "SiteNavigationElement",
          "name": "Stamp Duty Calculator",
          "url": "https://rupeebuddy.in/calculators/stamp-duty-calculator/",
          "description": "State-wise property registration and stamp duty calculator"
        },
        {
          "@type": "SiteNavigationElement",
          "name": "Financial Guides & Articles",
          "url": "https://rupeebuddy.in/guides/",
          "description": "Explore personal finance guides and market strategies"
        },
        {
          "@type": "SiteNavigationElement",
          "name": "Editorial Policy",
          "url": "https://rupeebuddy.in/editorial-policy/",
          "description": "Financial Review Standards & Verification Policy"
        },
        {
          "@type": "SiteNavigationElement",
          "name": "About Us",
          "url": "https://rupeebuddy.in/about-us/",
          "description": "About the RupeeBuddy team and mission"
        }
      ]
    };
  } else {
    // Map Schema Type based on category
    let type = "WebApplication";
    if (details.category === "AboutPage") type = "AboutPage";
    else if (details.category === "PrivacyPage") type = "WebPage";
    else if (details.category === "ContactPage") type = "ContactPage";
    else if (details.category === "FinanceGuides") type = "CollectionPage";

    schemaData = {
      "@context": "https://schema.org",
      "@type": type,
      "name": `${details.name} - RupeeBuddy.in`,
      "description": details.description,
      "url": canonicalUrl,
      "inLanguage": "en-IN",
      "author": {
        "@type": "Organization",
        "name": "RupeeBuddy Research Team",
        "url": "https://rupeebuddy.in/about-us/"
      },
      "reviewedBy": {
        "@type": "Person",
        "name": "RupeeBuddy Financial Review Panel",
        "jobTitle": "Chartered Accountants & Financial Advisors",
        "sameAs": "https://rupeebuddy.in/editorial-policy/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "RupeeBuddy",
        "url": "https://rupeebuddy.in/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://rupeebuddy.in/favicon.svg"
        }
      }
    };

    if (details.citation) {
      schemaData.citation = details.citation;
    }

    if (type === "WebApplication") {
      schemaData.applicationCategory = "FinanceApplication";
      schemaData.operatingSystem = "All";
      schemaData.browserRequirements = "Requires JavaScript. Requires HTML5.";
      schemaData.isAccessibleForFree = true;
      schemaData.offers = {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR"
      };
      schemaData.featureList = [
        "Real-time calculations as sliders move",
        "Interactive charts and amortization tables",
        "Printable PDF reports",
        "100% Client-Side Privacy: No data stored or transmitted",
        "Optimized for Indian financial terms and Budget provisions"
      ];
      schemaData.about = {
        "@type": "Thing",
        "name": details.name,
        "description": details.description
      };
    }
  }

  // 4. Create BreadcrumbList schema with Clean URLs
  let breadcrumbData = null;
  if (calculatorId !== 'home') {
    const isCalc = CALCULATOR_ROUTES[calculatorId];
    const isGuide = calculatorId === 'blogs';
    
    const items = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://rupeebuddy.in/"
      }
    ];

    if (isCalc) {
      items.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Calculators",
        "item": "https://rupeebuddy.in/"
      });
      items.push({
        "@type": "ListItem",
        "position": 3,
        "name": details.name.split(':')[0],
        "item": canonicalUrl
      });
    } else if (calculatorId === 'stampduty-hub') {
      items.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Stamp Duty & Property Registration",
        "item": "https://rupeebuddy.in/calculators/stamp-duty-calculator/"
      });
      items.push({
        "@type": "ListItem",
        "position": 3,
        "name": "City Stamp Duty Matrix",
        "item": canonicalUrl
      });
    } else if (calculatorId?.startsWith?.('stampduty-')) {
      const city = CITIES_STAMP_DUTY[calculatorId.replace('stampduty-', '')];
      items.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Stamp Duty & Property Registration",
        "item": "https://rupeebuddy.in/calculators/stamp-duty-calculator/"
      });
      items.push({
        "@type": "ListItem",
        "position": 3,
        "name": "City Matrix",
        "item": "https://rupeebuddy.in/stamp-duty/"
      });
      items.push({
        "@type": "ListItem",
        "position": 4,
        "name": city ? `${city.name} Stamp Duty` : 'City Stamp Duty',
        "item": canonicalUrl
      });
    } else if (calculatorId === 'bankemi-hub') {
      items.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Home Loan EMI Calculator",
        "item": "https://rupeebuddy.in/calculators/home-loan-emi-calculator/"
      });
      items.push({
        "@type": "ListItem",
        "position": 3,
        "name": "Bank Comparison Hub",
        "item": canonicalUrl
      });
    } else if (calculatorId?.startsWith?.('bankemi-')) {
      const bank = BANKS_HOME_LOAN[calculatorId.replace('bankemi-', '')];
      items.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Home Loan EMI Calculator",
        "item": "https://rupeebuddy.in/calculators/home-loan-emi-calculator/"
      });
      items.push({
        "@type": "ListItem",
        "position": 3,
        "name": "Bank Comparison",
        "item": "https://rupeebuddy.in/home-loan-emi/"
      });
      items.push({
        "@type": "ListItem",
        "position": 4,
        "name": bank ? `${bank.shortName} Home Loan EMI` : 'Bank Home Loan EMI',
        "item": canonicalUrl
      });
    } else if (isGuide) {
      items.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Financial Guides",
        "item": "https://rupeebuddy.in/guides/"
      });
      if (category && category !== 'all') {
        items.push({
          "@type": "ListItem",
          "position": 3,
          "name": details.name.split(':')[0],
          "item": canonicalUrl
        });
      }
    } else {
      items.push({
        "@type": "ListItem",
        "position": 2,
        "name": details.name.split('|')[0].trim(),
        "item": canonicalUrl
      });
    }

    breadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": items
    };
  }

  // 5. Clean up old schemas
  const oldFaq = document.getElementById("faq-schema");
  if (oldFaq) oldFaq.remove();
  const oldHowTo = document.getElementById("howto-schema");
  if (oldHowTo) oldHowTo.remove();

  // 6. Inject main schema script into head
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = "calculator-schema";
  script.text = JSON.stringify(schemaData, null, 2);
  document.head.appendChild(script);

  // 7. Inject breadcrumb schema script if applicable
  if (breadcrumbData) {
    const breadcrumbScript = document.createElement("script");
    breadcrumbScript.type = "application/ld+json";
    breadcrumbScript.id = "breadcrumb-schema";
    breadcrumbScript.text = JSON.stringify(breadcrumbData, null, 2);
    document.head.appendChild(breadcrumbScript);
  }

  // 8. Inject FAQPage and HowTo Schema for Construction Linked Plan
  if (calculatorId === 'clp') {
    const clpHowToData = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Calculate a Construction Linked Plan Payment Schedule",
      "description": "Calculate your Construction Linked Plan instalments stage-wise, including Pre-EMI interest during construction and full EMI after possession.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Enter Property Agreement Price",
          "text": "Enter the total agreement value of the under-construction flat or commercial property."
        },
        {
          "@type": "HowToStep",
          "name": "Choose Construction Milestone Schedule",
          "text": "Select the Standard 10-Stage Plan, 18-Month Compressed Plan, or Custom Multi-Storey Building Floors."
        },
        {
          "@type": "HowToStep",
          "name": "Configure Home Loan & Interest Rate",
          "text": "Enter your loan funding percentage (e.g. 80%), bank interest rate (e.g. 8.5%), and tenure to compute Pre-EMI interest during construction."
        },
        {
          "@type": "HowToStep",
          "name": "Review Stage-Wise Schedule & Taxes",
          "text": "Inspect the stage-by-stage demand amounts, bank loan disbursals, Pre-EMI per month, and post-possession EMI."
        }
      ]
    };

    const clpHowToScript = document.createElement("script");
    clpHowToScript.type = "application/ld+json";
    clpHowToScript.id = "howto-schema";
    clpHowToScript.text = JSON.stringify(clpHowToData, null, 2);
    document.head.appendChild(clpHowToScript);

    const clpFaqData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a Construction Linked Payment Plan (CLP)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Construction Linked Plan (CLP) is a property payment schedule where the buyer pays instalments linked directly to physical construction milestones achieved by the builder, rather than fixed calendar dates."
          }
        },
        {
          "@type": "Question",
          "name": "What is Pre-EMI in a Construction Linked Plan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pre-EMI is the monthly interest payable only on the portion of the home loan disbursed by the bank to the builder based on completed construction stages. Full EMI (principal + interest) begins only after possession."
          }
        },
        {
          "@type": "Question",
          "name": "Does GST apply on Construction Linked Plan instalments in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. For under-construction properties, each Construction Linked Plan instalment attracts 5% GST for standard residential units (or 1% GST for affordable housing under ₹45 Lakhs). Ready-to-move-in properties sold after the Occupancy Certificate (OC) are GST-free."
          }
        },
        {
          "@type": "Question",
          "name": "Is a Construction Linked Plan better than a Down Payment Plan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Construction Linked Plan spreads your financial risk across the construction timeline — you pay only as physical work is completed on-site. A Down Payment Plan requires paying 80% to 95% upfront; while it offers a 5% to 8% discount, it puts your capital at high risk if the project is delayed."
          }
        }
      ]
    };

    const clpFaqScript = document.createElement("script");
    clpFaqScript.type = "application/ld+json";
    clpFaqScript.id = "faq-schema";
    clpFaqScript.text = JSON.stringify(clpFaqData, null, 2);
    document.head.appendChild(clpFaqScript);
  }

  // Inject FAQPage Schema if FAQs are provided (e.g. for PSEO City & Bank pages)
  if (details.faqs && details.faqs.length > 0 && calculatorId !== 'clp') {
    const dynamicFaqData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": details.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    };

    const dynamicFaqScript = document.createElement("script");
    dynamicFaqScript.type = "application/ld+json";
    dynamicFaqScript.id = "faq-schema";
    dynamicFaqScript.text = JSON.stringify(dynamicFaqData, null, 2);
    document.head.appendChild(dynamicFaqScript);
  }

  // 9. Update Page Title, Description & Keywords
  document.title = details.name.includes("RupeeBuddy") ? details.name : `${details.name} | RupeeBuddy`;
  
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.name = "description";
    document.head.appendChild(metaDesc);
  }
  metaDesc.content = details.description;

  let metaKeywords = document.querySelector('meta[name="keywords"]');
  if (!metaKeywords) {
    metaKeywords = document.createElement('meta');
    metaKeywords.name = "keywords";
    document.head.appendChild(metaKeywords);
  }
  metaKeywords.content = details.keywords;

  // 10. Update Canonical Link
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  // Helper to safely set meta tags
  function setMetaTag(attribute, value, isProperty = false) {
    const selector = isProperty ? `meta[property="${attribute}"]` : `meta[name="${attribute}"]`;
    let element = document.querySelector(selector);
    if (!element) {
      element = document.createElement('meta');
      if (isProperty) {
        element.setAttribute('property', attribute);
      } else {
        element.name = attribute;
      }
      document.head.appendChild(element);
    }
    element.content = value;
  }

  // 11. Sync Open Graph Meta tags dynamically
  setMetaTag('og:title', details.name.includes("RupeeBuddy") ? details.name : `${details.name} | RupeeBuddy`, true);
  setMetaTag('og:description', details.description, true);
  setMetaTag('og:type', 'website', true);
  setMetaTag('og:url', canonicalUrl, true);
  setMetaTag('og:image', 'https://rupeebuddy.in/favicon.svg', true);
}
