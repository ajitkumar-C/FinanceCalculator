/**
 * RupeeBuddy.in - Static Site Generation (SSG) & Prerendering Engine
 * 
 * Generates pre-rendered HTML files for all Calculators, Guides, Categories, and Legal/E-E-A-T pages.
 * Injects rich JSON-LD schemas (FAQPage, HowTo, BreadcrumbList, WebApplication, BlogPosting),
 * semantic HTML fallback content for instant Googlebot indexing (zero JS delay),
 * and builds a clean XML Sitemap for Search Console and IndexNow submission.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'vite';
import { renderToStaticMarkup } from 'react-dom/server';
import { CITIES_STAMP_DUTY, PROPERTY_PRICE_BRACKETS } from '../src/data/cityStampDutyData.js';
import { BANKS_HOME_LOAN, LOAN_AMOUNT_BRACKETS, LOAN_TENURE_YEARS } from '../src/data/bankHomeLoanData.js';
import { STAMP_DUTY_RATES, calculateEMI } from '../src/utils/formulas.js';
import { formatINR } from '../src/utils/format.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const HOST = 'https://rupeebuddy.in';

// 1. Calculators Master Registry
const calculators = [
  {
    id: 'tax',
    slug: 'income-tax-calculator',
    name: 'Income Tax Calculator FY 2026-27: Old vs New Regime (Zero Tax up to ₹12L)',
    shortName: 'Income Tax Calculator',
    description: 'Compare Old vs New Tax Regime for FY 2026-27 (AY 2027-28). Includes ₹75k Standard Deduction, Sec 87A ₹12L zero-tax rebate & Employer NPS 80CCD(2).',
    keywords: 'income tax calculator, old vs new tax regime, budget 2025 tax slabs, tax calculator fy 2026-27, section 87a rebate, employer nps deduction 80ccd 2, tax slabs india',
    category: 'TaxCalculator',
    citation: 'Income Tax Act 1961 - Sections 115BAC, 87A, 80C, 80CCD(2) & Finance Acts',
    formula: 'Net Tax = Tax on Taxable Income - Section 87A Rebate + 4% Health & Education Cess',
    example: 'For a salary of ₹12,00,000 under the New Regime: Standard Deduction ₹75,000 reduces taxable salary to ₹11,25,000. With Section 87A rebate, tax liability is ₹0.',
    faqs: [
      {
        q: 'Which tax regime is better for FY 2026-27?',
        a: 'For salaried taxpayers earning up to ₹12 Lakhs without significant home loan interest or Chapter VI-A deductions, the New Tax Regime is virtually always better due to the ₹75,000 standard deduction and Section 87A rebate resulting in zero tax.'
      },
      {
        q: 'Is Section 87A rebate available in the New Tax Regime?',
        a: 'Yes, Section 87A rebate provides full tax relief for taxable income up to ₹12 Lakhs under the revised New Tax Regime.'
      },
      {
        q: 'Can I claim Employer NPS under Section 80CCD(2) in the New Regime?',
        a: 'Yes. Employer contributions to your NPS account up to 14% of Basic + DA (Central/State Govt) or 10% (Private Sector) are fully deductible under Section 80CCD(2) in the New Tax Regime.'
      }
    ]
  },
  {
    id: 'emi',
    slug: 'home-loan-emi-calculator',
    name: 'Home Loan EMI Calculator 2026: SBI, HDFC, ICICI & Personal Loan EMI',
    shortName: 'Home Loan EMI Calculator',
    description: 'Calculate monthly Home Loan, Car Loan & Personal Loan EMIs in seconds. View exact total interest, principal breakdown & 20-year amortization schedules for SBI, HDFC, ICICI & Axis.',
    keywords: 'home loan emi calculator, emi calculator, car loan emi, personal loan emi, sbi home loan emi, emi calculation formula',
    category: 'FinancialCalculator',
    citation: 'Reserve Bank of India (RBI) Retail Lending Master Directions',
    formula: 'EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)',
    example: 'For a loan of ₹50,00,000 at 8.5% interest for 20 years (240 months): Monthly EMI is ₹43,391. Total interest payable is ₹54,13,879.',
    faqs: [
      {
        q: 'How is home loan EMI calculated in India?',
        a: 'Banks calculate EMI using the monthly reducing balance formula: EMI = P × r × (1+r)^n / ((1+r)^n - 1), where P is principal, r is monthly interest rate, and n is tenure in months.'
      },
      {
        q: 'Can I prepay my home loan without penalty in India?',
        a: 'Yes. Under RBI guidelines, commercial banks and housing finance companies cannot charge any prepayment penalty or foreclosure fee on floating-rate individual home loans.'
      },
      {
        q: 'What happens if I make one extra EMI payment every year?',
        a: 'Paying one extra EMI per year on a 20-year home loan can reduce your overall repayment tenure by 3 to 4 years and save lakhs in compound interest.'
      }
    ]
  },
  {
    id: 'sip',
    slug: 'sip-calculator',
    name: 'SIP Calculator: Calculate Mutual Fund Returns & Wealth Growth',
    shortName: 'SIP Calculator',
    description: 'Free SIP return calculator with visual charts. Calculate expected maturity wealth, compounding returns, and capital appreciation for monthly mutual fund SIPs instantly.',
    keywords: 'sip calculator, mutual fund sip calculator, sip return calculator, systematic investment plan, step up sip, mutual fund cagr',
    category: 'InvestmentCalculator',
    citation: 'Association of Mutual Funds in India (AMFI) Compounding Conventions',
    formula: 'M = P × [((1 + i)^n - 1) / i] × (1 + i)',
    example: 'Investing ₹10,000 monthly for 15 years at an expected 12% CAGR: Total investment ₹18,00,000 grows to an estimated maturity corpus of ₹50,45,760.',
    faqs: [
      {
        q: 'What is a Systematic Investment Plan (SIP)?',
        a: 'A SIP is an automated investment method where a fixed sum is invested periodically into a chosen mutual fund scheme, taking advantage of rupee cost averaging and compounding.'
      },
      {
        q: 'What return should I expect from equity SIPs in India?',
        a: 'Historical 10-year rolling returns of broad Indian market indices (like Nifty 50 and Nifty 500) have averaged between 11% and 13% CAGR.'
      }
    ]
  },
  {
    id: 'eligibility',
    slug: 'loan-eligibility-calculator',
    name: 'Loan Eligibility & FOIR Calculator: Calculate Maximum Borrowing Limit',
    shortName: 'Loan Eligibility Calculator',
    description: 'Check your home loan and personal loan eligibility based on salary, existing EMIs, and banking Fixed Obligation to Income Ratio (FOIR) standards.',
    keywords: 'loan eligibility calculator, foir calculator, home loan eligibility based on salary, maximum loan limit',
    category: 'FinancialCalculator',
    citation: 'IBA & RBI Retail Underwriting Norms',
    formula: 'Maximum Eligible EMI = (Net Monthly Salary × FOIR %) - Existing EMIs',
    example: 'On a net salary of ₹1,00,000 with a 50% bank FOIR limit and ₹10,000 existing car EMI, maximum permissible new EMI is ₹40,000, qualifying for roughly ₹46 Lakhs loan at 8.5% for 20 years.',
    faqs: [
      {
        q: 'What is FOIR in loan eligibility?',
        a: 'FOIR stands for Fixed Obligation to Income Ratio. It is the percentage of your monthly income that banks allow for total debt repayments (typically 40% to 60%).'
      }
    ]
  },
  {
    id: 'clp',
    slug: 'construction-linked-plan-calculator',
    name: 'CLP Calculator: Stage-Wise Builder Payment & Pre-EMI Schedule (MahaRERA)',
    shortName: 'CLP & Pre-EMI Calculator',
    description: 'Calculate exact slab-wise Construction Linked Plan (CLP) demands, Pre-EMI interest & 5% GST for under-construction flats across 10+ floors.',
    keywords: 'construction linked plan calculator, clp calculator, pre emi calculator, slab wise payment calculator, maharera payment schedule',
    category: 'FinancialCalculator',
    citation: 'Real Estate (Regulation and Development) Act 2016, Section 2(k) & MahaRERA Milestones',
    formula: 'Stage Demand = Total Agreement Value × Stage Percentage; Pre-EMI = Cumulative Disbursed Loan × Monthly Interest Rate',
    example: 'For an agreement value of ₹80,00,000 with 80% loan: At Plinth stage (15% demand), ₹12,00,000 is demanded, of which bank disburses ₹9,60,000, incurring Pre-EMI interest of ₹6,800/month at 8.5%.',
    faqs: [
      {
        q: 'What is a Construction Linked Payment Plan (CLP)?',
        a: 'A CLP is a real estate payment plan where property buyers make payments in instalments linked directly to physical construction milestones verified under RERA regulations.'
      },
      {
        q: 'What is the difference between Pre-EMI and Full EMI?',
        a: 'Pre-EMI is interest charged only on the partial loan amount disbursed by the bank to the builder during construction. Full EMI (principal + interest) starts only after possession.'
      }
    ]
  },
  {
    id: 'ppf',
    slug: 'ppf-calculator',
    name: 'PPF Calculator: Public Provident Fund Calculator Online',
    shortName: 'PPF Calculator',
    description: 'Calculate your PPF interest returns and maturity corpus using this online Public Provident Fund calculator. Plan your tax-free savings with the latest PPF interest rates of 7.1%.',
    keywords: 'ppf calculator, public provident fund calculator, ppf interest rate, ppf calculation, ppf online',
    category: 'InvestmentCalculator',
    citation: 'Public Provident Fund Scheme 2019 & Ministry of Finance Notifications',
    formula: 'A = P × [((1 + r)^n - 1) / r] with annual compounding',
    example: 'Investing ₹1,50,000 annually for 15 years at 7.1% interest yields a total tax-free maturity corpus of ₹40,68,209.',
    faqs: [
      {
        q: 'What is the current PPF interest rate in India?',
        a: 'The current PPF interest rate is 7.1% per annum, compounded annually and backed by a sovereign government guarantee.'
      }
    ]
  },
  {
    id: 'pf',
    slug: 'epf-calculator',
    name: 'EPF / PF Calculator 2026: Calculate PF Balance & 8.25% Interest Online',
    shortName: 'EPF / PF Calculator',
    description: 'Estimate your EPF retirement balance at 8.25% interest rate. Includes Employee 12%, Employer 3.67% EPF + EPS split, annual salary hike & VPF contribution.',
    keywords: 'epf calculator, pf calculator, online pf calculator, epf balance check online, epf interest rate 8.25',
    category: 'RetirementCalculator',
    citation: 'Employees Provident Funds and Miscellaneous Provisions Act, 1952',
    formula: 'Monthly Interest Accrual = (Opening Balance + Monthly Contribution) × (8.25% / 12)',
    example: 'With Basic + DA of ₹50,000 and 12% employee contribution matched by employer, your EPF balance grows with monthly compounding at 8.25% p.a.',
    faqs: [
      {
        q: 'What is the EPF interest rate for FY 2026-27?',
        a: 'The EPFO Central Board of Trustees has set the annual EPF interest rate at 8.25%.'
      }
    ]
  },
  {
    id: 'mutualfund',
    slug: 'mutual-fund-calculator',
    name: 'Mutual Fund Calculator: Lumpsum & SIP Growth Calculator',
    shortName: 'Mutual Fund Calculator',
    description: 'Estimate your mutual fund returns online. Calculate lumpsum investments and Systematic Investment Plan (SIP) growth based on historical CAGR returns.',
    keywords: 'mutual fund calculator, lumpsum mutual fund calculator, mf calculator, mutual fund return calculator',
    category: 'InvestmentCalculator',
    citation: 'SEBI (Mutual Funds) Regulations, 1996 and AMFI Benchmark Standards',
    formula: 'A = P × (1 + r)^n for lumpsum compounding',
    example: 'A lumpsum investment of ₹5,00,000 compounded at 12% CAGR for 10 years grows to ₹15,52,924.',
    faqs: [
      {
        q: 'What is CAGR in mutual funds?',
        a: 'CAGR (Compound Annual Growth Rate) represents the annualized rate of return that an investment provides over a multi-year holding period.'
      }
    ]
  },
  {
    id: 'nps',
    slug: 'nps-calculator',
    name: 'National Pension Scheme India Calculator: How to Calculate NPS Pension',
    shortName: 'NPS Pension Calculator',
    description: 'Learn how to calculate NPS pension and maturity corpus. Use our National Pension Scheme India calculator to project tax-free lump sum and monthly annuity pension payouts.',
    keywords: 'national pension scheme india calculator, how to calculate nps pension, nps calculator online, nps tier 1',
    category: 'RetirementCalculator',
    citation: 'Pension Fund Regulatory and Development Authority (PFRDA) Guidelines',
    formula: 'Total Corpus = Monthly Contribution Compounded at Return %; Annuity = 40% of Corpus × Annuity Yield',
    example: 'Investing ₹10,000/month for 30 years at 10% expected return yields ₹2.28 Crore corpus, providing ₹1.37 Crore tax-free cash and ₹60,000+ monthly lifetime pension.',
    faqs: [
      {
        q: 'Is NPS withdrawal tax-free at age 60?',
        a: 'Yes, up to 60% of the total accumulated NPS corpus can be withdrawn as a 100% tax-free lump sum at age 60.'
      }
    ]
  },
  {
    id: 'retirement',
    slug: 'retirement-planner',
    name: 'Retirement Planner: Pension Planner & Retirement Planning Tools',
    shortName: 'Retirement Planner',
    description: 'Plan your financial independence with this free retirement planner. Estimate your required pension corpus and monthly savings adjusted for inflation.',
    keywords: 'retirement planner, pension planner, early retirement calculator, financial independence india',
    category: 'RetirementCalculator',
    citation: 'Actuarial Society of India Life Expectancy & Post-Retirement Inflation Models',
    formula: 'Target Corpus = Annual Expenses at Retirement × (1 - (1+r)^-n) / r',
    example: 'If your current monthly expenditure is ₹50,000, in 25 years with 6% inflation you will require ₹2,14,500/month, necessitating a retirement corpus of approximately ₹5.2 Crore.',
    faqs: [
      {
        q: 'How much corpus is required to retire comfortably in India?',
        a: 'As a rule of thumb, target 25 to 30 times your estimated annual living expenses at retirement age.'
      }
    ]
  },
  {
    id: 'fd',
    slug: 'fd-calculator',
    name: 'FD Calculator: Fixed Deposit Interest Calculator Online',
    shortName: 'FD Interest Calculator',
    description: 'Calculate SBI, HDFC, and Post Office Fixed Deposit (FD) interest and maturity amount using our online fixed deposit return calculator with quarterly compounding.',
    keywords: 'fd calculator, fixed deposit calculator, sbi fd calculator, post office fd interest rate',
    category: 'SavingsCalculator',
    citation: 'Indian Banks Association (IBA) Standard Quarterly Compounding Norms',
    formula: 'A = P × (1 + r/4)^(4 × n)',
    example: 'A 5-year fixed deposit of ₹10,00,000 at 7.0% interest compounded quarterly matures to ₹14,14,778.',
    faqs: [
      {
        q: 'How often is interest compounded on bank FDs in India?',
        a: 'Indian commercial banks compound FD interest on a quarterly basis (every 3 months).'
      }
    ]
  },
  {
    id: 'rd',
    slug: 'rd-calculator',
    name: 'RD Calculator 2026: Recurring Deposit Monthly Savings & Maturity',
    shortName: 'RD Calculator',
    description: 'Calculate SBI, HDFC & Post Office Recurring Deposit (RD) maturity amount and interest earned with exact quarterly bank compounding formulas.',
    keywords: 'rd calculator, recurring deposit calculator, sbi rd calculator, post office rd calculator',
    category: 'SavingsCalculator',
    citation: 'Post Office RD Rules 2019 & RBI Commercial Banking Regulations',
    formula: 'Quarterly Compounded Sum of Periodic Cash Flows',
    example: 'Depositing ₹5,000 monthly for 5 years at 6.7% interest yields total deposits of ₹3,00,000 and interest of ₹56,830 for a maturity sum of ₹3,56,830.',
    faqs: [
      {
        q: 'Can I withdraw my RD before maturity?',
        a: 'Yes, premature withdrawal is permitted subject to a penalty of typically 1% on the effective interest rate.'
      }
    ]
  },
  {
    id: 'compound',
    slug: 'compound-interest-calculator',
    name: 'Compound Interest & Cumulative Calculator India: Daily, Monthly & Yearly',
    shortName: 'Compound Interest Calculator',
    description: 'Calculate compound interest and cumulative returns online with daily, monthly, quarterly, or yearly compounding frequencies using our free cumulative calculator.',
    keywords: 'compound interest calculator, cumulative calculator, daily compound interest, compound interest formula',
    category: 'SavingsCalculator',
    citation: 'Standard Mathematical Compound Growth Models',
    formula: 'A = P × (1 + r/n)^(n × t)',
    example: 'An initial principal of ₹1,00,000 at 10% compounded annually for 20 years yields ₹6,72,750.',
    faqs: [
      {
        q: 'What is the Rule of 72 in compound interest?',
        a: 'Dividing 72 by your annual interest rate estimates how many years it takes for your investment to double. At 12%, money doubles in approximately 6 years.'
      }
    ]
  },
  {
    id: 'stampduty',
    slug: 'stamp-duty-calculator',
    name: 'Stamp Duty & Registration Charges Calculator 2026: All Indian States',
    shortName: 'Stamp Duty Calculator',
    description: 'Calculate exact property Stamp Duty, Metro Cess & Registration Fee across 15+ Indian states (Maharashtra, Karnataka, Delhi, UP, TN, Gujarat) with female rebates.',
    keywords: 'stamp duty calculator, property registration charges, maharashtra stamp duty, stamp duty calculator bangalore',
    category: 'RealEstateCalculator',
    citation: 'Indian Stamp Act 1899 & Respective State Revenue Department Circulars',
    formula: 'Total Sunk Cost = Property Agreement Value × (Stamp Duty % + Surcharge / Metro Cess %) + Registration Fee',
    example: 'In Maharashtra for a ₹1 Crore flat: Standard Stamp Duty (5%) + Metro Cess (1%) = ₹6,00,000 + Registration Fee ₹30,000 = ₹6,30,000 total government duty.',
    faqs: [
      {
        q: 'Do women buyers get a stamp duty concession in India?',
        a: 'Yes. Several states including Maharashtra (1% rebate), Delhi (2% rebate), Uttar Pradesh (1% rebate up to ₹10L), and Haryana offer lower stamp duty rates for female property owners.'
      }
    ]
  },
  {
    id: 'capitalgains',
    slug: 'capital-gains-tax-calculator',
    name: 'Property Capital Gains Tax Calculator: Budget 2024 (20% vs 12.5%)',
    shortName: 'Capital Gains Tax Calculator',
    description: 'Calculate short-term and long-term capital gains tax on property sale. Compare Budget 2024 Old Regime (20% with CII indexation) vs New Regime (12.5% flat) and Section 54 deductions.',
    keywords: 'property capital gains tax calculator, ltcg on property, budget 2024 property tax, cii cost inflation index',
    category: 'TaxCalculator',
    citation: 'Sections 48, 54 & 112 of Income Tax Act 1961 as amended by Finance (No. 2) Act 2024',
    formula: 'Old LTCG = 20% on (Sale Price - Indexed Cost); New LTCG = 12.5% on (Sale Price - Purchase Price)',
    example: 'For a property purchased in 2010 for ₹30 Lakhs and sold in 2024 for ₹90 Lakhs, the calculator compares the 20% indexation route against the 12.5% flat rate to determine lowest tax.',
    faqs: [
      {
        q: 'What is the grandfathering clause for property capital gains in Budget 2024?',
        a: 'For properties acquired before July 23, 2024 by resident individuals and HUFs, taxpayers can compute tax under both 20% with indexation and 12.5% without indexation, and pay whichever is lower.'
      }
    ]
  },
  {
    id: 'carpetarea',
    slug: 'carpet-area-calculator',
    name: 'RERA Carpet Area Calculator: Loading % & Sq.Ft to Gaj, Guntha Converter',
    shortName: 'Carpet Area Converter',
    description: 'Convert Super Built-Up Area to RERA Net Carpet Area with exact builder loading %. Instant land converter for Sq.Ft, Gaj, Guntha, Bigha, Kanal & Acres.',
    keywords: 'carpet area calculator, rera carpet area, super built up area, loading percentage calculator, sq ft to gaj converter',
    category: 'RealEstateCalculator',
    citation: 'Section 2(k) of Real Estate (Regulation and Development) Act, 2016',
    formula: 'RERA Carpet Area = Super Built-up Area / (1 + (Loading % / 100))',
    example: 'A flat with 1,200 sq.ft super built-up area and 25% builder loading has a true RERA usable carpet area of 960 sq.ft.',
    faqs: [
      {
        q: 'What is RERA Carpet Area?',
        a: 'Under RERA, carpet area is defined as the net usable floor area of an apartment, excluding walls, common areas, and external balconies.'
      }
    ]
  },
  {
    id: 'propertytax',
    slug: 'property-tax-calculator',
    name: 'Property Tax Calculator India: Municipal Tax for Mumbai, Bangalore, Delhi, Pune',
    shortName: 'Property Tax Calculator',
    description: 'Estimate annual municipal property tax online for Mumbai (BMC), Bangalore (BBMP), Delhi (MCD), Pune (PMC), Hyderabad (GHMC), and Chennai (GCC).',
    keywords: 'property tax calculator, bmc property tax, bbmp property tax calculator, mcd property tax, pmc property tax',
    category: 'RealEstateCalculator',
    citation: 'State Municipal Corporation Acts & Capital Value / Unit Area Systems',
    formula: 'Tax = Base Capital Value / Unit Rate × Built-up Area × Age Factor × Use Factor',
    example: 'Calculates the civic property tax for residential and commercial units across India’s top metropolitan municipal corporations.',
    faqs: [
      {
        q: 'What happens if I delay municipal property tax payment?',
        a: 'Most municipal corporations (such as BMC, BBMP, and MCD) levy a 1% to 2% monthly penal interest on unpaid property taxes.'
      }
    ]
  },
  {
    id: 'brokerage',
    slug: 'brokerage-calculator',
    name: 'Real Estate Brokerage Calculator: Commission %, 18% GST & 5% TDS (194H)',
    shortName: 'Brokerage & TDS Calculator',
    description: 'Calculate property sale & rental broker commission (1-2% or 1-month rent) with exact 18% GST and 5% Section 194H TDS deduction breakdown.',
    keywords: 'brokerage calculator, real estate commission calculator, property broker commission, section 194h tds',
    category: 'RealEstateCalculator',
    citation: 'Section 194H Income Tax Act 1961 & CGST Act 2017',
    formula: 'Brokerage = Transaction Value × Commission %; Total = Brokerage + 18% GST - 5% TDS (if applicable)',
    example: 'On a ₹1 Crore property sale with 1% brokerage (₹1,00,000), 18% GST adds ₹18,000, bringing total bill to ₹1,18,000.',
    faqs: [
      {
        q: 'Is GST applicable on real estate brokerage in India?',
        a: 'Yes. Brokerage services attract 18% GST in India.'
      }
    ]
  },
  {
    id: 'rentalyield',
    slug: 'rental-yield-calculator',
    name: 'Rental Yield & Real Estate ROI Calculator: Gross & Net Property Returns',
    shortName: 'Rental Yield Calculator',
    description: 'Calculate gross and net rental yield, annual cash flow, and 10-year property appreciation CAGR for residential and commercial real estate investments.',
    keywords: 'rental yield calculator, property roi calculator, rental yield india, gross vs net rental yield',
    category: 'InvestmentCalculator',
    citation: 'Real Estate Appraisal Financial Modeling Principles',
    formula: 'Gross Yield = (Annual Rent / Total Property Cost) × 100; Net Yield = (Net Annual Rent - Expenses) / Total Cost × 100',
    example: 'A ₹75 Lakh flat generating ₹25,000/month (₹3,00,000/year) produces a gross rental yield of 4.0% and net yield of ~3.2% after maintenance and property tax.',
    faqs: [
      {
        q: 'What is an average residential rental yield in Indian metro cities?',
        a: 'Average residential rental yield in Indian cities like Mumbai, Bangalore, and Delhi-NCR ranges between 2.5% and 4.0% per annum.'
      }
    ]
  },
  {
    id: 'reralookup',
    slug: 'rera-project-lookup',
    name: 'RERA Project Lookup & State Directory: Verify Builder Compliance & Approvals',
    shortName: 'RERA Project Lookup',
    description: 'Search registered real estate projects across 20+ Indian State RERA portals (MahaRERA, UP RERA, K-RERA). Verify approved floor plans, builder escrow bank accounts, and legal checklists.',
    keywords: 'rera lookup, rera project search, maharera project lookup, up rera search, verify rera registration',
    category: 'RealEstateDirectory',
    citation: 'Section 4(2)(l)(D) of Real Estate (Regulation and Development) Act 2016',
    formula: 'Verification Checklist: RERA Number + Escrow Bank Account + OC Date + Quarterly Progress Reports',
    example: 'Provides direct official links and verification checklists for all 20+ State RERA regulatory authority websites.',
    faqs: [
      {
        q: 'Why must every Indian homebuyer verify RERA registration?',
        a: 'RERA registration legally binds developers to deposit 70% of buyer funds in an escrow account, complete projects on schedule, and face statutory penalties for project delays.'
      }
    ]
  },
  {
    id: 'rentalagreement',
    slug: 'rental-agreement-generator',
    name: 'Rental Agreement Generator: Free 11-Month Leave & License Draft Online',
    shortName: 'Rental Agreement Draft',
    description: 'Generate customized, legally formatted Indian residential and commercial leave and license agreements. Includes lock-in period, maintenance, deposit, and one-click PDF print.',
    keywords: 'rental agreement generator, rent agreement draft, leave and license agreement format, 11 month rent agreement',
    category: 'LegalDocumentGenerator',
    citation: 'Indian Easements Act 1882 & Registration Act 1908',
    formula: 'Standard 11-Month Non-Lease Tenancy Clauses pursuant to Indian Registration Law',
    example: 'Generates an immediate, printable residential agreement draft with security deposit refund clauses and notice periods.',
    faqs: [
      {
        q: 'Why are rent agreements in India typically drafted for 11 months?',
        a: 'Under Section 17 of the Registration Act 1908, leases exceeding 11 months require mandatory registration and higher stamp duty fees. An 11-month agreement avoids these requirements.'
      }
    ]
  },
  {
    id: 'prepay',
    slug: 'loan-prepayment-calculator',
    name: 'Home Loan Prepayment vs SIP Calculator: Prepay vs Invest Battlefield',
    shortName: 'Loan Prepay vs SIP Battle',
    description: 'Compare home loan prepayment against investing surplus in an equity Mutual Fund SIP. Calculate interest saved, tenure cut, and the exact debt-free crossover year where SIP portfolio surpasses outstanding loan debt.',
    keywords: 'home loan prepayment calculator, prepay vs sip, loan prepayment vs mutual fund, sbi home loan prepayment calculator, extra emi calculator, prepay home loan or invest in mutual fund',
    category: 'FinancialCalculator',
    citation: 'RBI Master Directions on Floating Rate Loans DBOD.No.Dir.BC.107/13.03.00/2011-12 & AMFI Compounding Guidelines',
    formula: 'Monthly Reducing Balance: Balance_{t} = (Balance_{t-1} × (1 + r)) - EMI - ExtraPrepayment; vs SIP FV = P × [((1+i)^n - 1)/i] × (1+i)',
    example: 'On a ₹50 Lakh home loan @ 8.50% for 20 years, paying just 1 extra EMI of ₹43,391 each year slashes loan tenure by 44 months and saves ₹11.2 Lakhs in interest. Alternatively, investing ₹5,000/month into an equity SIP @ 12% CAGR yields ₹49.9 Lakhs over the same period.',
    faqs: [
      {
        q: 'Is it better to prepay a home loan or invest in a Mutual Fund SIP in India?',
        a: 'Mathematically, if your expected post-tax equity SIP returns (typically 11% to 13% CAGR) exceed your home loan effective interest rate (typically 8.0% to 9.5%), investing surplus money in a SIP generates greater net wealth. However, prepayment offers guaranteed risk-free savings on interest and psychological freedom.'
      },
      {
        q: 'Are there prepayment penalties on home loans in India?',
        a: 'No. As per Reserve Bank of India (RBI) regulations, banks and housing finance companies (HFCs) cannot charge prepayment or foreclosure penalties on floating-rate individual home loans.'
      },
      {
        q: 'What is the crossover year in Loan Prepayment vs SIP?',
        a: 'The crossover year is the exact year in your loan tenure where the accumulated corpus of your parallel SIP investment matches or exceeds the outstanding principal balance of your home loan, giving you the choice to become debt-free in a single cheque.'
      }
    ]
  },
  {
    id: 'rentvsbuy',
    slug: 'rent-vs-buy-calculator',
    name: 'True Rent vs Buy Calculator India: Real Estate Opportunity Cost Engine',
    shortName: 'True Rent vs Buy Calculator',
    description: 'Evaluate whether buying a home or renting and investing in equity mutual funds builds more wealth in India. Factors down payment opportunity cost, stamp duty, maintenance, property tax, and 20-year net worth.',
    keywords: 'rent vs buy calculator, rent or buy home calculator india, real estate opportunity cost, buy vs rent apartment bangalore mumbai, house buying vs renting mutual fund returns',
    category: 'RealEstateCalculator',
    citation: 'National Housing Bank (NHB) RESIDEX Data & SEBI Wealth Creation Benchmark Studies',
    formula: 'Net Wealth (Buy) = Appreciated Property Value - Outstanding Principal; Net Wealth (Rent) = Initial Down Payment & Stamp Duty Compounded in Equity SIP + Compounded Monthly EMI Savings',
    example: 'Comparing an ₹80 Lakh apartment purchase (₹16L down payment + ₹5.6L stamp duty @ 8.5% EMI) against renting at ₹25,000/month: Investing the ₹21.6 Lakh upfront capital into an index SIP at 12% CAGR often generates ₹2.3 Crores in 15 years, outpacing real estate appreciation in top metros.',
    faqs: [
      {
        q: 'Why does renting often build more wealth than buying a house in Indian metro cities?',
        a: 'In Indian metros like Mumbai, Bangalore, and Gurgaon, rental yield is only 2.5% to 3.5%, while home loan interest is 8.5% to 9.0%. By renting and investing the 20% down payment and 6% stamp duty into equity mutual funds compounding at 12% to 14%, your compounding returns often surpass real estate capital appreciation.'
      },
      {
        q: 'What is the break-even year in Rent vs Buy analysis?',
        a: 'The break-even year is the point in time where the total net equity of homeownership (property value minus remaining loan debt) surpasses the accumulated investment corpus of a disciplined renter.'
      },
      {
        q: 'How does tax deduction under Section 24(b) impact the decision?',
        a: 'Section 24(b) provides up to ₹2 Lakh annual deduction on home loan interest under the Old Tax Regime. However, under the New Tax Regime (which most taxpayers now choose), Section 24(b) deductions for self-occupied properties are not available, tilting the mathematical balance further towards renting and investing.'
      }
    ]
  },
  {
    id: 'taxarbitrage',
    slug: 'tax-arbitrage-optimizer',
    name: 'Tax Arbitrage & Capital Gains Optimizer 2026: Salary, Equity & Property',
    shortName: 'Tax Arbitrage Optimizer',
    description: 'Optimize total annual tax across Salary (Old vs New Regime FY 2026-27), Equity STCG (20%) & LTCG (12.5% above ₹1.25L), and Real Estate pre-2024 indexation grandfathering.',
    keywords: 'capital gains tax optimizer, tax arbitrage calculator india, equity stcg 20 ltcg 12.5 calculator, budget 2024 capital gains calculator, ltcg tax harvesting 1.25 lakh',
    category: 'TaxCalculator',
    citation: 'Finance (No. 2) Act 2024 & Income Tax Act 1961 Sections 111A, 112A, 112 & 115BAC',
    formula: 'Optimal Total Tax = min(Salary Old, Salary New) + Equity STCG(20%) + Equity LTCG(12.5% > ₹1.25L) + min(Property 20% CII, Property 12.5%)',
    example: 'On ₹18L salary + ₹2.5L equity LTCG + ₹1Cr property sale: choosing the optimal salary regime, using ₹1.25L LTCG exemption, and picking the lower property grandfathering route saves lakhs in annual tax.',
    faqs: [
      {
        q: 'What are the revised Equity STCG and LTCG tax rates in India?',
        a: 'Equity Short-Term Capital Gains (held under 12 months) attract 20% tax u/s 111A, while Long-Term Capital Gains above ₹1,25,000 per financial year attract 12.5% tax u/s 112A.'
      },
      {
        q: 'Who is eligible for the 20% CII indexation vs 12.5% property grandfathering rule?',
        a: 'Resident individuals and HUFs selling land or building acquired before July 23, 2024 can calculate property LTCG tax both ways and pay whichever is lower.'
      }
    ]
  }
];

// 2. Guide Categories
const categories = [
  {
    id: 'investment',
    title: 'Investment Guides: Stocks, Mutual Funds, Algos & Wealth Strategies',
    subtitle: 'Explore expert Indian investment guides covering SIP compounding, mutual fund vs gold comparison, Sovereign Gold Bonds, arbitrage taxation, and portfolio allocation.'
  },
  {
    id: 'loans',
    title: 'Loan & Debt Guides: Home Loans, FOIR, Prepayments & CIBIL',
    subtitle: 'Explore practical borrowing guides on reducing home loan interest, calculating bank FOIR ratios, RBI repo-linked resets, balance transfers, and boosting CIBIL scores.'
  },
  {
    id: 'realestate',
    title: 'Real Estate Guides: Stamp Duty, RERA, Capital Gains & Property',
    subtitle: 'Explore in-depth property guides on state-wise stamp duty, property capital gains tax, Construction Linked Plans (CLP), RERA compliance, and rental agreements.'
  },
  {
    id: 'retirement',
    title: 'Retirement & Pension Guides: NPS, EPF, PPF & Senior Citizen Plans',
    subtitle: 'Explore sovereign retirement guides comparing NPS vs PPF vs EPF, Unified Pension Scheme (UPS), Senior Citizen Savings Scheme (SCSS), and SWP pension planning.'
  },
  {
    id: 'tax',
    title: 'Tax Slabs & Exemption Guides: Old vs New Regime & Section 80C',
    subtitle: 'Explore comprehensive Indian income tax guides breaking down Union Budget slabs, Standard Deduction ₹75,000, Section 80C/80D limits, and Capital Gains exemptions.'
  }
];

// 3. Static Pages
const staticPages = [
  {
    path: 'about-us',
    title: 'About Us | RupeeBuddy.in - Free Indian Financial Tools',
    description: 'Learn about RupeeBuddy.in. Our mission is to provide clean, interactive, math-driven personal finance calculators with 100% data privacy.',
    h1: 'About Us - RupeeBuddy.in',
    content: '<p><strong>RupeeBuddy.in</strong> provides free, private, client-side financial and real estate calculators designed specifically for Indian taxpayers, homebuyers, and retail investors.</p><h2>Why We Built RupeeBuddy</h2><p>Personal finance decisions in India—choosing between Old vs New Tax Regimes, evaluating home loan balance transfers, verifying RERA carpet area, or planning PPF/EPF/NPS retirement savings—often involve confusing spreadsheets or intrusive lead-generation forms that demand mobile numbers and trigger telemarketing calls.</p><p>RupeeBuddy replaces dark patterns with fast, transparent, browser-based mathematical utilities supported cleanly by non-intrusive display advertising.</p><h2>Core Principles</h2><ul><li><strong>100% Client-Side Privacy:</strong> All salary, loan, and investment numbers stay inside your browser and are never transmitted to any server.</li><li><strong>Indian Regulatory Alignment:</strong> Every tool is aligned with FY 2026-27 Income Tax Act provisions, RBI Master Directions, EPFO compounding rules, and RERA 2016 standards.</li><li><strong>Transparent Formulas:</strong> Each calculator explains its underlying math, assumptions, and worked examples clearly.</li></ul><p>Read our <a href="/editorial-policy/">Editorial Policy</a>, <a href="/privacy-policy/">Privacy Policy</a>, or reach out via <a href="/contact-us/">Contact Us</a>.</p>'
  },
  {
    path: 'editorial-policy',
    title: 'Editorial Policy & Financial Standards | RupeeBuddy.in',
    description: 'RupeeBuddy editorial guidelines, mathematical verification protocols, and official statutory citation framework.',
    h1: 'RupeeBuddy Editorial Policy & Financial Standards',
    content: '<p>Every financial formula, income tax slab computation, banking compounding equation, and real estate stamp duty guideline published on <strong>RupeeBuddy.in</strong> is checked by the RupeeBuddy Editorial &amp; Engineering Team directly against primary Indian statutory publications.</p><h2>Official Reference Sources</h2><ul><li><strong>Income Tax Calculators:</strong> Income Tax Act, 1961 updated through Finance Act provisions (Section 115BAC slabs, ₹75,000 standard deduction, Section 87A rebate, and Section 111A/112A/112 capital gains).</li><li><strong>Home Loan &amp; EMI Tools:</strong> Reserve Bank of India (RBI) floating-rate reset, EBLR/RLLR transparency rules, and zero foreclosure penalty mandates for individual floating-rate housing loans.</li><li><strong>Retirement &amp; Sovereign Savings:</strong> EPFO annual interest declarations (8.25%), Ministry of Finance PPF (7.1%) / NSC / SCSS rules, and PFRDA NPS guidelines.</li><li><strong>Real Estate Calculators:</strong> Section 2(k) of RERA 2016 carpet area rules, state Inspector General of Registration (IGR) stamp duty notifications, and municipal assessment methods.</li></ul><h2>Disclaimer &amp; Corrections</h2><p>RupeeBuddy provides educational simulations and mathematical estimates. For personalized tax, legal, or investment decisions, please consult a qualified financial or tax professional. Report any discrepancy via <a href="mailto:support@rupeebuddy.in">support@rupeebuddy.in</a> or our <a href="/contact-us/">Contact Us</a> page.</p>'
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | RupeeBuddy.in',
    description: 'Read our privacy policy covering 100% client-side calculator privacy, Google Analytics, and Google AdSense cookie and personalization opt-out disclosures.',
    h1: 'Privacy Policy - RupeeBuddy.in',
    content: '<p><strong>Last Updated:</strong> December 18, 2026.</p><p>At <strong>RupeeBuddy.in</strong>, visitor privacy is foundational. All calculator inputs (salary, loan amounts, SIP contributions, and tax deductions) are processed strictly inside your local web browser using JavaScript and are never stored on or transmitted to our servers.</p><h2>Log Files &amp; Google Analytics</h2><p>We use standard server logs and Google Analytics (GA4) to analyze aggregate traffic metrics such as popular pages, device types, and approximate region in order to improve performance and reliability.</p><h2>Google AdSense &amp; Third-Party Advertising Cookies</h2><p>Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to RupeeBuddy.in or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve personalized ads based on visits across the Internet. You may opt out of personalized advertising by visiting <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google My Ad Center</a> or <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info/choices</a>, and read <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use our services</a>.</p><h2>Contact &amp; Consent</h2><p>By using RupeeBuddy.in, you consent to this Privacy Policy. For any privacy questions, email <a href="mailto:support@rupeebuddy.in">support@rupeebuddy.in</a> or use our <a href="/contact-us/">Contact Us</a> page.</p>'
  },
  {
    path: 'contact-us',
    title: 'Contact Us & Support | RupeeBuddy.in',
    description: 'Get in touch with the RupeeBuddy team for inquiries, feature requests, or calculator feedback.',
    h1: 'Contact Us & Support',
    content: '<p>Have questions about a financial formula, suggestions for a new Indian finance calculator, or partnership inquiries? We welcome feedback from taxpayers, homebuyers, and investors across India.</p><h2>How to Reach Us</h2><ul><li><strong>Interactive Contact Form:</strong> Submit your inquiry directly via the form on this page (messages route directly to our support inbox).</li><li><strong>Direct Email:</strong> <a href="mailto:support@rupeebuddy.in">support@rupeebuddy.in</a></li><li><strong>Support Hours:</strong> Monday to Friday, 9:00 AM – 6:00 PM IST (typical response within 24–48 business hours).</li></ul><p>Please avoid sharing sensitive personal identity documents (such as PAN or bank passwords) in support messages. Review our <a href="/privacy-policy/">Privacy Policy</a> and <a href="/editorial-policy/">Editorial Policy</a> for more information.</p>'
  }
];

/**
 * Loads all unique articles with full JSX content via Vite SSR so prerendered
 * static HTML contains complete article bodies, tables, and FAQs.
 */
async function loadAllArticlesSSR() {
  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
    optimizeDeps: { noDiscovery: true }
  });

  try {
    const [b, s1, s2, strat, t1, t2, feat, lat, newer] = await Promise.all([
      vite.ssrLoadModule('/src/data/baseArticles.jsx'),
      vite.ssrLoadModule('/src/components/pages/trendingPostsSuitePart1.jsx'),
      vite.ssrLoadModule('/src/components/pages/trendingPostsSuitePart2.jsx'),
      vite.ssrLoadModule('/src/components/pages/strategicFinancePosts.jsx'),
      vite.ssrLoadModule('/src/components/pages/topTrendingPostsPart1.jsx'),
      vite.ssrLoadModule('/src/components/pages/topTrendingPostsPart2.jsx'),
      vite.ssrLoadModule('/src/components/pages/featuredFinanceArticles.jsx'),
      vite.ssrLoadModule('/src/components/pages/latestTrendingPosts.jsx'),
      vite.ssrLoadModule('/src/components/pages/newTrendingArticles.jsx')
    ]);

    const combined = [
      ...(s1.trendingPostsSuitePart1 || []),
      ...(s2.trendingPostsSuitePart2 || []),
      ...(strat.strategicFinancePosts || []),
      ...(t1.topTrendingPostsPart1 || []),
      ...(t2.topTrendingPostsPart2 || []),
      ...(feat.featuredFinanceArticles || []),
      ...(lat.latestTrendingPosts || []),
      ...(newer.newTrendingArticles || []),
      ...(b.baseArticles || [])
    ];

    const articlesMap = new Map();
    combined.forEach(art => {
      if (art && art.id && !articlesMap.has(art.id)) {
        articlesMap.set(art.id, art);
      }
    });

    return Array.from(articlesMap.values());
  } finally {
    await vite.close();
  }
}

/**
 * Main Prerender Routine
 */
async function prerender() {
  console.log('🚀 Starting RupeeBuddy Static Site Prerendering & SSG Engine...');

  const indexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    console.error('❌ dist/index.html not found! Run "vite build" first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(indexPath, 'utf8');
  const sitemapUrls = [];

  const staticNavHeader = `
    <nav aria-label="Primary Navigation" style="max-width: 1100px; margin: 0 auto; padding: 14px 16px; border-bottom: 1px solid #e2e8f0; display: flex; flex-wrap: wrap; gap: 14px; align-items: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px;">
      <a href="/" style="font-weight: 800; color: #0f172a; text-decoration: none; margin-right: 8px;">RupeeBuddy.in</a>
      <a href="/calculators/income-tax-calculator/" style="color: #1e3a8a; text-decoration: none;">Income Tax</a>
      <a href="/calculators/home-loan-emi-calculator/" style="color: #1e3a8a; text-decoration: none;">Home Loan EMI</a>
      <a href="/home-loan-emi/" style="color: #1e3a8a; text-decoration: none;">Bank Rates</a>
      <a href="/stamp-duty/" style="color: #1e3a8a; text-decoration: none;">Stamp Duty</a>
      <a href="/calculators/sip-calculator/" style="color: #1e3a8a; text-decoration: none;">SIP</a>
      <a href="/guides/" style="color: #1e3a8a; text-decoration: none;">Financial Guides</a>
    </nav>
  `;

  const staticSiteFooter = `
    <footer style="max-width: 1100px; margin: 32px auto 0; padding: 20px 16px 36px; border-top: 1px solid #e2e8f0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; color: #64748b; display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center;">
      <div>© 2026 RupeeBuddy.in — Free Indian Personal Finance &amp; Real Estate Calculators.</div>
      <div style="display: flex; flex-wrap: wrap; gap: 14px;">
        <a href="/about-us/" style="color: #2563eb; text-decoration: none;">About Us</a>
        <a href="/editorial-policy/" style="color: #2563eb; text-decoration: none;">Editorial Policy</a>
        <a href="/privacy-policy/" style="color: #2563eb; text-decoration: none;">Privacy Policy</a>
        <a href="/contact-us/" style="color: #2563eb; text-decoration: none;">Contact Us</a>
      </div>
    </footer>
  `;

  // Replace the homepage fallback inside <div id="root">...</div> instead of prepending duplicate homepage HTML
  function replaceRootContent(html, innerHtml) {
    return html.replace(
      /<div id="root">[\s\S]*<\/div>\s*(?=<\/body>)/i,
      `<div id="root">${staticNavHeader}${innerHtml}${staticSiteFooter}</div>\n  `
    );
  }

  // Helper to apply head title, meta, OG tags, and static canonical cleanly
  function applyHeadMeta(html, { title, description, keywords, canonicalUrl }) {
    const safeDesc = (description || '').replace(/"/g, '&quot;');
    const safeTitle = (title || '').replace(/"/g, '&quot;');
    let out = html;
    out = out.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);
    out = out.replace(/<meta name="description" content=".*?"/i, `<meta name="description" content="${safeDesc}"`);
    if (keywords) {
      out = out.replace(/<meta name="keywords" content=".*?"/i, `<meta name="keywords" content="${keywords.replace(/"/g, '&quot;')}"`);
    }
    out = out.replace(/<link rel="canonical" href=".*?"/i, `<link rel="canonical" href="${canonicalUrl}"`);
    out = out.replace(/<meta property="og:title" content=".*?"/i, `<meta property="og:title" content="${safeTitle}"`);
    out = out.replace(/<meta property="og:description" content=".*?"/i, `<meta property="og:description" content="${safeDesc}"`);
    out = out.replace(/<meta property="og:url" content=".*?"/i, `<meta property="og:url" content="${canonicalUrl}"`);
    return out;
  }

  // Helper to write file in nested directory
  function writeHtmlFile(subPath, htmlContent) {
    const fullDir = path.join(distDir, subPath);
    if (!fs.existsSync(fullDir)) {
      fs.mkdirSync(fullDir, { recursive: true });
    }
    fs.writeFileSync(path.join(fullDir, 'index.html'), htmlContent, 'utf8');
  }

  // Load articles upfront so calculators can link directly to matching guides
  const articles = await loadAllArticlesSSR();

  // Consolidate overlapping weaker duplicate guide pairs to strong master canonical URLs
  const DUPLICATE_GUIDE_CANONICAL_MAP = {
    'foir-guide': 'foir-home-loan-eligibility-formula',
    'real-estate-brokerage-commission-gst-section-194h-tds-rules': 'real-estate-brokerage-gst-tds',
    'stamp-duty-and-property-registration-charges-india': 'stamp-duty-rates-india',
    'arbitrage-mutual-funds-tax-advantage-vs-liquid-fd': 'arbitrage-funds-vs-liquid-funds-tax-advantage',
    'debt-funds-taxation-arbitrage-funds-alternative': 'arbitrage-funds-vs-liquid-funds-tax-advantage',
    'sovereign-gold-bonds-sgb-secondary-market-buying-tax-strategy': 'sgb-secondary-market-buying-discount-guide',
    'emergency-fund-calculator-and-liquid-funds': 'emergency-fund-guide'
  };
  const canonicalArticles = articles.filter(a => !DUPLICATE_GUIDE_CANONICAL_MAP[a.id]);

  // 1. Home Page
  sitemapUrls.push({
    loc: `${HOST}/`,
    priority: '1.0',
    changefreq: 'weekly'
  });

  // 2. Prerender All Calculators
  console.log(`📦 Prerendering ${calculators.length} Calculators with rich SEO & schemas...`);
  calculators.forEach(calc => {
    const canonicalUrl = `${HOST}/calculators/${calc.slug}/`;
    sitemapUrls.push({
      loc: canonicalUrl,
      priority: '0.9',
      changefreq: 'monthly'
    });

    const webAppSchema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": `${calc.name} | RupeeBuddy`,
      "description": calc.description,
      "url": canonicalUrl,
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "All",
      "inLanguage": "en-IN",
      "isAccessibleForFree": true,
      "author": {
        "@type": "Organization",
        "name": "RupeeBuddy Editorial Team",
        "url": `${HOST}/about-us/`
      },
      "publisher": {
        "@type": "Organization",
        "name": "RupeeBuddy",
        "url": HOST,
        "logo": {
          "@type": "ImageObject",
          "url": `${HOST}/favicon.svg`
        }
      }
    };

    if (calc.citation) {
      webAppSchema.citation = calc.citation;
    }

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${HOST}/` },
        { "@type": "ListItem", "position": 2, "name": "Calculators", "item": `${HOST}/` },
        { "@type": "ListItem", "position": 3, "name": calc.shortName, "item": canonicalUrl }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": calc.faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    };

    const relatedCalcGuides = canonicalArticles.filter(a => a.targetCalc === calc.id).slice(0, 4);

    // Semantic HTML injected into <div id="root">
    const semanticFallbackHtml = `
      <div class="prerender-fallback-content" style="max-width: 1100px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b;">
        <header style="margin-bottom: 24px;">
          <div style="font-size: 12px; color: #2563eb; font-weight: 700; text-transform: uppercase;">Interactive Indian Financial Utility</div>
          <h1 style="font-size: 26px; font-weight: 800; color: #0f172a; margin: 6px 0 8px 0;">${calc.name}</h1>
          <p style="font-size: 15px; color: #475569; line-height: 1.6;">${calc.description}</p>
        </header>

        <section style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #1e3a8a; margin-bottom: 8px;">Direct Answer &amp; Calculation Formula</h2>
          <p style="font-size: 14px; font-weight: 600; color: #0f172a; margin-bottom: 8px;"><strong>Formula:</strong> <code>${calc.formula}</code></p>
          <p style="font-size: 14px; color: #334155; line-height: 1.6;"><strong>Worked Example:</strong> ${calc.example}</p>
          <p style="font-size: 12px; color: #64748b; margin-top: 8px;"><em>Statutory / Regulatory Reference:</em> ${calc.citation || 'Governed by Indian Financial & Banking Standards'}</p>
        </section>

        <section style="margin-bottom: 24px;">
          <h2 style="font-size: 19px; font-weight: 700; color: #0f172a; margin-bottom: 10px;">How to Use the ${calc.shortName} Effectively</h2>
          <ol style="padding-left: 20px; font-size: 14px; color: #334155; line-height: 1.7;">
            <li><strong>Enter Accurate Baseline Inputs:</strong> Adjust your rupee amount, tenure, and applicable rate or slab using the sliders or numeric input fields.</li>
            <li><strong>Compare Scenarios Before Committing:</strong> Test optimistic and conservative assumptions side by side so you understand interest, tax, or fee sensitivity.</li>
            <li><strong>Review Amortization &amp; Export Summary:</strong> Check the year-wise schedule or summary breakdown and export a clean report—all computations stay 100% private inside your browser.</li>
          </ol>
        </section>

        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 14px;">Frequently Asked Questions</h2>
          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${calc.faqs.map(f => `
              <div style="border-left: 3px solid #2563eb; padding-left: 14px;">
                <h3 style="font-size: 15px; font-weight: 700; color: #1e293b; margin-bottom: 4px;">${f.q}</h3>
                <p style="font-size: 14px; color: #475569; line-height: 1.5; margin: 0;">${f.a}</p>
              </div>
            `).join('')}
          </div>
        </section>

        ${relatedCalcGuides.length ? `
        <section style="margin-bottom: 24px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 18px 20px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #1e3a8a; margin: 0 0 10px 0;">Related In-Depth Guides</h2>
          <ul style="padding-left: 18px; margin: 0; font-size: 14px; line-height: 1.7;">
            ${relatedCalcGuides.map(g => `<li><a href="/guides/${g.id}/" style="color: #1d4ed8; font-weight: 600; text-decoration: none;">${g.title}</a> — <span style="color: #334155;">${g.snippet}</span></li>`).join('')}
          </ul>
        </section>` : ''}

        <div style="padding-top: 14px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
          <p>RupeeBuddy.in Mathematical Tools — 100% Client-Side Private Computation. Review our <a href="/editorial-policy/">Editorial Policy</a> and <a href="/privacy-policy/">Privacy Policy</a>.</p>
        </div>
      </div>
    `;

    // Construct full HTML
    let pageHtml = applyHeadMeta(baseHtml, {
      title: `${calc.name} | RupeeBuddy`,
      description: calc.description,
      keywords: calc.keywords,
      canonicalUrl
    });

    // Inject Schemas
    const schemasTag = `
      <script type="application/ld+json">${JSON.stringify(webAppSchema)}</script>
      <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
      <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
    `;
    pageHtml = pageHtml.replace('</head>', `${schemasTag}\n</head>`);

    // Inject Semantic Fallback into root cleanly without homepage duplication
    pageHtml = replaceRootContent(pageHtml, semanticFallbackHtml);

    // Write Primary Canonical Path: dist/calculators/:slug/index.html
    writeHtmlFile(`calculators/${calc.slug}`, pageHtml);

    // Keep short alias directories functional for old bookmarks/links, marked noindex so Google only indexes the canonical /calculators/:slug/
    const noindexAliasHtml = pageHtml.replace('</head>', `  <meta name="robots" content="noindex, follow" />\n</head>`);
    if (calc.id !== calc.slug) {
      writeHtmlFile(`calculators/${calc.id}`, noindexAliasHtml);
    }
    writeHtmlFile(calc.id, noindexAliasHtml);
  });

  // 3. Prerender Static Pages
  console.log(`📄 Prerendering ${staticPages.length} Static & Legal/E-E-A-T pages...`);
  staticPages.forEach(p => {
    const canonicalUrl = `${HOST}/${p.path}/`;
    sitemapUrls.push({
      loc: canonicalUrl,
      priority: '0.6',
      changefreq: 'monthly'
    });

    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": p.title,
      "description": p.description,
      "url": canonicalUrl,
      "inLanguage": "en-IN"
    };

    let pageHtml = applyHeadMeta(baseHtml, {
      title: p.title,
      description: p.description,
      canonicalUrl
    });
    pageHtml = pageHtml.replace('</head>', `<script type="application/ld+json">${JSON.stringify(webPageSchema)}</script>\n</head>`);
    pageHtml = replaceRootContent(pageHtml, `<main style="max-width: 1000px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;"><h1>${p.h1}</h1>${p.content}</main>`);

    writeHtmlFile(p.path, pageHtml);
  });

  // 4. Prerender Guide Hub, Categories, and Full Articles
  const calcSlugById = Object.fromEntries(calculators.map(c => [c.id, c.slug]));

  console.log(`📚 Prerendering Guide Hub & ${categories.length} Categories (${canonicalArticles.length} canonical guides)...`);
  const guidesHubUrl = `${HOST}/guides/`;
  sitemapUrls.push({
    loc: guidesHubUrl,
    priority: '0.8',
    changefreq: 'weekly'
  });

  const guidesHubFallback = `
    <main style="max-width: 1050px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <header style="margin-bottom: 24px;">
        <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin-bottom: 8px;">Financial Guides &amp; Wealth Library (${canonicalArticles.length} Guides)</h1>
        <p style="font-size: 15px; color: #475569; line-height: 1.6;">Explore comprehensive Indian personal finance guides covering income tax planning, mutual fund compounding, home loans, retirement schemes, and real estate laws.</p>
      </header>
      <section style="margin-bottom: 28px;">
        <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Browse by Category</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px;">
          ${categories.map(c => {
            const catCount = canonicalArticles.filter(a => a.category === c.id).length;
            return `
              <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff;">
                <h3 style="font-size: 16px; font-weight: 700; color: #1e3a8a; margin: 0 0 6px 0;"><a href="/guides/${c.id}/" style="color: #1e3a8a; text-decoration: none;">${c.title} (${catCount})</a></h3>
                <p style="font-size: 13px; color: #475569; margin: 0; line-height: 1.5;">${c.subtitle}</p>
              </div>
            `;
          }).join('')}
        </div>
      </section>
      <section>
        <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">All Personal Finance &amp; Real Estate Guides</h2>
        <ul style="padding-left: 18px; line-height: 1.8; font-size: 14px;">
          ${canonicalArticles.map(a => `<li><a href="/guides/${a.id}/" style="color: #1d4ed8; font-weight: 600; text-decoration: none;">${a.title}</a> — <span style="color: #475569;">${a.snippet}</span></li>`).join('')}
        </ul>
      </section>
    </main>
  `;

  let hubHtml = applyHeadMeta(baseHtml, {
    title: 'Financial Guides & Wealth Library | RupeeBuddy.in',
    description: 'Explore comprehensive personal finance guides covering income tax planning, mutual fund compounding, home loans, and real estate laws in India.',
    canonicalUrl: guidesHubUrl
  });
  hubHtml = replaceRootContent(hubHtml, guidesHubFallback);
  writeHtmlFile('guides', hubHtml);

  categories.forEach(cat => {
    const canonicalUrl = `${HOST}/guides/${cat.id}/`;
    sitemapUrls.push({
      loc: canonicalUrl,
      priority: '0.8',
      changefreq: 'weekly'
    });

    const catArticles = canonicalArticles.filter(a => a.category === cat.id);
    const catFallback = `
      <main style="max-width: 1050px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <header style="margin-bottom: 24px;">
          <div style="font-size: 13px; color: #2563eb; font-weight: 700; text-transform: uppercase;"><a href="/guides/" style="color: #2563eb; text-decoration: none;">Financial Guides</a> &gt; ${cat.id}</div>
          <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 8px 0;">${cat.title} (${catArticles.length} Guides)</h1>
          <p style="font-size: 15px; color: #475569; line-height: 1.6;">${cat.subtitle}</p>
        </header>
        <section style="display: flex; flex-direction: column; gap: 16px;">
          ${catArticles.map(a => `
            <article style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff;">
              <h2 style="font-size: 18px; font-weight: 700; color: #1e3a8a; margin: 0 0 6px 0;"><a href="/guides/${a.id}/" style="color: #1e3a8a; text-decoration: none;">${a.title}</a></h2>
              <p style="font-size: 14px; color: #475569; margin: 0 0 8px 0; line-height: 1.5;">${a.snippet}</p>
              <div style="font-size: 12px; color: #64748b;">${a.date || '2026'} · ${a.readTime || '5 min read'}</div>
            </article>
          `).join('')}
        </section>
      </main>
    `;

    let catHtml = applyHeadMeta(baseHtml, {
      title: `${cat.title} | RupeeBuddy.in`,
      description: cat.subtitle,
      canonicalUrl
    });
    catHtml = replaceRootContent(catHtml, catFallback);
    writeHtmlFile(`guides/${cat.id}`, catHtml);
  });

  // 5. Prerender All Individual Articles with Full Content HTML
  console.log(`✍️ Prerendering ${articles.length} Financial Articles (${canonicalArticles.length} canonical + ${articles.length - canonicalArticles.length} consolidated)...`);

  articles.forEach(art => {
    const masterId = DUPLICATE_GUIDE_CANONICAL_MAP[art.id];
    const isConsolidatedDuplicate = Boolean(masterId);
    const canonicalUrl = `${HOST}/guides/${masterId || art.id}/`;

    if (!isConsolidatedDuplicate) {
      sitemapUrls.push({
        loc: canonicalUrl,
        priority: '0.8',
        changefreq: 'monthly'
      });
    }

    const validImgExists = art.imgUrl && fs.existsSync(path.join(rootDir, 'public', art.imgUrl));
    const articleImageUrl = validImgExists ? `${HOST}${art.imgUrl}` : `${HOST}/favicon.svg`;

    const blogPostingSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": art.title,
      "description": art.snippet,
      "image": [articleImageUrl],
      "datePublished": "2026-08-14T00:00:00Z",
      "inLanguage": "en-IN",
      "author": {
        "@type": "Organization",
        "name": "RupeeBuddy Editorial Team",
        "url": `${HOST}/editorial-policy/`
      },
      "publisher": {
        "@type": "Organization",
        "name": "RupeeBuddy",
        "logo": {
          "@type": "ImageObject",
          "url": `${HOST}/favicon.svg`
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonicalUrl
      }
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${HOST}/` },
        { "@type": "ListItem", "position": 2, "name": "Financial Guides", "item": `${HOST}/guides/` },
        { "@type": "ListItem", "position": 3, "name": art.category, "item": `${HOST}/guides/${art.category}/` },
        { "@type": "ListItem", "position": 4, "name": art.title, "item": `${HOST}/guides/${art.id}/` }
      ]
    };

    let artHtml = applyHeadMeta(baseHtml, {
      title: `${art.title} | RupeeBuddy.in`,
      description: art.snippet,
      canonicalUrl
    });

    const schemasTag = `
      ${isConsolidatedDuplicate ? '<meta name="robots" content="noindex, follow" />' : ''}
      <script type="application/ld+json">${JSON.stringify(blogPostingSchema)}</script>
      <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
    `;
    artHtml = artHtml.replace('</head>', `${schemasTag}\n</head>`);

    const renderedBodyHtml = art.content ? renderToStaticMarkup(art.content) : '';
    const targetCalcSlug = calcSlugById[art.targetCalc] || 'income-tax-calculator';
    const relatedArticles = canonicalArticles.filter(a => a.category === art.category && a.id !== art.id && a.id !== masterId).slice(0, 4);

    const fallbackArticleHtml = `
      <article style="max-width: 900px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.7; color: #1e293b;">
        <div style="font-size: 13px; color: #64748b; margin-bottom: 12px;">
          <a href="/" style="color: #2563eb; text-decoration: none;">Home</a> &rsaquo;
          <a href="/guides/" style="color: #2563eb; text-decoration: none;">Guides</a> &rsaquo;
          <a href="/guides/${art.category}/" style="color: #2563eb; text-decoration: none; text-transform: capitalize;">${art.category}</a>
        </div>
        <header style="margin-bottom: 24px;">
          <div style="font-size: 12px; color: #2563eb; font-weight: 700; text-transform: uppercase;">${art.category} Guide</div>
          <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 8px 0 10px 0; line-height: 1.3;">${art.title}</h1>
          <div style="font-size: 13px; color: #64748b; margin-bottom: 12px;">${art.date || '2026'} · ${art.readTime || '5 min read'} · RupeeBuddy Editorial Team</div>
          <p style="font-size: 16px; color: #475569; line-height: 1.6;">${art.snippet}</p>
        </header>
        ${validImgExists ? `<img src="${art.imgUrl}" alt="${art.title.replace(/"/g, '&quot;')}" style="width: 100%; max-height: 360px; object-fit: cover; border-radius: 8px; margin-bottom: 24px; border: 1px solid #e2e8f0;" />` : ''}
        <div class="prerender-article-body">
          ${renderedBodyHtml}
        </div>
        <section style="margin-top: 28px; padding: 18px 20px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px;">
          <h3 style="margin: 0 0 6px 0; color: #1e3a8a; font-size: 16px;">Try the Interactive Calculator</h3>
          <p style="margin: 0 0 10px 0; font-size: 14px; color: #334155;">Simulate your own numbers instantly using our client-side tool.</p>
          <a href="/calculators/${targetCalcSlug}/" style="display: inline-block; padding: 8px 14px; background: #2563eb; color: #ffffff; font-weight: 600; font-size: 14px; border-radius: 6px; text-decoration: none;">${art.ctaText || 'Open Calculator'} &rarr;</a>
        </section>
        ${relatedArticles.length ? `
        <section style="margin-top: 28px;">
          <h3 style="font-size: 17px; color: #0f172a; margin-bottom: 10px;">Related ${art.category} Guides</h3>
          <ul style="padding-left: 18px; font-size: 14px; line-height: 1.7;">
            ${relatedArticles.map(r => `<li><a href="/guides/${r.id}/" style="color: #1d4ed8; text-decoration: none;">${r.title}</a></li>`).join('')}
          </ul>
        </section>` : ''}
      </article>
    `;
    artHtml = replaceRootContent(artHtml, fallbackArticleHtml);

    writeHtmlFile(`guides/${art.id}`, artHtml);
  });

  // 6. Prerender PSEO City Stamp Duty & Bank Home Loan EMI Hubs
  console.log(`🏙️ Prerendering PSEO Stamp Duty Hub & 10 Metropolitan City Pages...`);

  // 6a. Stamp Duty Hub (/stamp-duty/)
  const stampDutyHubUrl = `${HOST}/stamp-duty/`;
  sitemapUrls.push({
    loc: stampDutyHubUrl,
    priority: '0.9',
    changefreq: 'weekly'
  });

  const stampDutyHubSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Stamp Duty & Property Registration Charges Across India (2026)",
    "description": "Compare state-wise and city-wise property stamp duty rates, registration fees, and female buyer concessions across 15 states and top 10 metropolitan cities.",
    "url": stampDutyHubUrl,
    "inLanguage": "en-IN"
  };

  const stampDutyHubBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${HOST}/` },
      { "@type": "ListItem", "position": 2, "name": "Stamp Duty & Property Registration", "item": `${HOST}/calculators/stamp-duty-calculator/` },
      { "@type": "ListItem", "position": 3, "name": "City Stamp Duty Matrix", "item": stampDutyHubUrl }
    ]
  };

  const stampDutyHubFallback = `
    <div style="max-width: 1000px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <header style="margin-bottom: 24px;">
        <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin-bottom: 8px;">Stamp Duty & Property Registration Charges Across India (2026)</h1>
        <p style="font-size: 15px; color: #475569; line-height: 1.6;">Comprehensive directory of property stamp duty rates, municipal cesses, female buyer concessions, and sub-registrar registration fee caps across India’s top 10 metropolitan markets and 15 major states.</p>
      </header>

      <section style="margin-bottom: 32px;">
        <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Top Metropolitan Cities</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px;">
          ${Object.values(CITIES_STAMP_DUTY).map(c => `
            <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff;">
              <h3 style="font-size: 16px; font-weight: 700; color: #1e3a8a; margin: 0 0 6px 0;">${c.name}</h3>
              <p style="font-size: 13px; color: #64748b; margin: 0 0 8px 0;">Male: ${c.maleRate}% | Female: ${c.femaleRate}%</p>
              <a href="/stamp-duty/${c.id}/" style="font-size: 12px; font-weight: 700; color: #2563eb; text-decoration: none;">Calculate ${c.name} Fees →</a>
            </div>
          `).join('')}
        </div>
      </section>

      <section style="margin-bottom: 32px;">
        <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Pan-India State-Wise Stamp Duty Table</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <thead>
            <tr style="background: #eff6ff; border-bottom: 2px solid #cbd5e1; text-align: left;">
              <th style="padding: 10px;">State</th>
              <th style="padding: 10px;">Male</th>
              <th style="padding: 10px;">Female</th>
              <th style="padding: 10px;">Registration Fee</th>
            </tr>
          </thead>
          <tbody>
            ${Object.values(STAMP_DUTY_RATES).map((s, idx) => `
              <tr style="border-bottom: 1px solid #e2e8f0; background: ${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};">
                <td style="padding: 10px; font-weight: 600;">${s.name}</td>
                <td style="padding: 10px;">${s.male}%</td>
                <td style="padding: 10px; color: ${s.female < s.male ? '#047857' : 'inherit'}; font-weight: ${s.female < s.male ? '700' : '500'};">${s.female}%</td>
                <td style="padding: 10px;">${s.regCap > 0 ? `${s.regPct}% (Max ₹${s.regCap.toLocaleString('en-IN')})` : `${s.regPct}%`}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>
    </div>
  `;

  let sdHubHtml = applyHeadMeta(baseHtml, {
    title: 'Stamp Duty & Property Registration Charges Across India (2026) | RupeeBuddy',
    description: 'Compare property stamp duty rates, registration fee caps, and female buyer concessions across 15 states and top 10 metropolitan cities in India.',
    canonicalUrl: stampDutyHubUrl
  });
  sdHubHtml = sdHubHtml.replace('</head>', `
    <script type="application/ld+json">${JSON.stringify(stampDutyHubSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(stampDutyHubBreadcrumb)}</script>
  </head>`);
  sdHubHtml = replaceRootContent(sdHubHtml, stampDutyHubFallback);
  writeHtmlFile('stamp-duty', sdHubHtml);

  // 6b. Prerender 10 Individual City Stamp Duty Pages
  Object.values(CITIES_STAMP_DUTY).forEach(city => {
    const canonicalUrl = `${HOST}/stamp-duty/${city.id}/`;
    sitemapUrls.push({
      loc: canonicalUrl,
      priority: '0.9',
      changefreq: 'weekly'
    });

    const citySchema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": city.metaTitle,
      "description": city.metaDesc,
      "url": canonicalUrl,
      "inLanguage": "en-IN",
      "applicationCategory": "FinanceApplication",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "featureList": [
        "Interactive Stamp Duty and Registration Calculator",
        `${city.name} Municipal Cess and Surcharges`,
        "Female Buyer Concession Calculations",
        "Pre-calculated Ready Reckoning Matrices",
        "100% Client-Side Privacy: No data stored"
      ]
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${HOST}/` },
        { "@type": "ListItem", "position": 2, "name": "Stamp Duty Calculator", "item": `${HOST}/calculators/stamp-duty-calculator/` },
        { "@type": "ListItem", "position": 3, "name": "City Matrix", "item": `${HOST}/stamp-duty/` },
        { "@type": "ListItem", "position": 4, "name": `${city.name} Stamp Duty`, "item": canonicalUrl }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": city.faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    };

    const fallbackHtml = `
      <div style="max-width: 1000px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <header style="margin-bottom: 24px;">
          <div style="font-size: 13px; color: #2563eb; font-weight: 700; text-transform: uppercase;">${city.state} Real Estate Authority</div>
          <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 8px 0 12px 0;">${city.metaTitle}</h1>
          <p style="font-size: 15px; color: #475569; line-height: 1.6;">${city.description}</p>
        </header>

        <section style="margin-bottom: 32px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">${city.name} Statutory Rate Slabs</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px;">
            <div><strong>Male Buyer:</strong> ${city.maleRate}%</div>
            <div><strong>Female Buyer:</strong> ${city.femaleRate}%</div>
            <div><strong>Joint Ownership:</strong> ${city.jointRate}%</div>
            <div><strong>Registration Fee:</strong> ${city.registrationCap > 0 ? `Capped at ₹${city.registrationCap.toLocaleString('en-IN')}` : `${city.registrationFeeRate}% (No Cap)`}</div>
          </div>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Pre-Calculated Stamp Duty & Registration in ${city.name}</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <thead>
              <tr style="background: #eff6ff; border-bottom: 2px solid #cbd5e1; text-align: left;">
                <th style="padding: 10px;">Property Value</th>
                <th style="padding: 10px;">Male Stamp Duty (${city.maleRate}%)</th>
                <th style="padding: 10px;">Female Stamp Duty (${city.femaleRate}%)</th>
                <th style="padding: 10px;">Registration Fee</th>
              </tr>
            </thead>
            <tbody>
              ${PROPERTY_PRICE_BRACKETS.map((b, idx) => {
                const maleDuty = Math.round((city.maleRate / 100) * b.value);
                const femaleDuty = Math.round((city.femaleRate / 100) * b.value);
                let regFee = 0;
                if (city.registrationCap > 0 && city.registrationFeeRate > 0) {
                  regFee = Math.min(city.registrationCap, Math.round((city.registrationFeeRate / 100) * b.value));
                } else if (city.registrationCap > 0 && city.registrationFeeRate === 0) {
                  regFee = city.registrationCap;
                } else if (city.registrationFeeRate > 0) {
                  regFee = Math.round((city.registrationFeeRate / 100) * b.value);
                }
                return `
                  <tr style="border-bottom: 1px solid #e2e8f0; background: ${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};">
                    <td style="padding: 10px; font-weight: 700;">${b.label}</td>
                    <td style="padding: 10px;">${formatINR(maleDuty)}</td>
                    <td style="padding: 10px; color: #047857; font-weight: 600;">${formatINR(femaleDuty)}</td>
                    <td style="padding: 10px;">${formatINR(regFee)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Frequently Asked Questions</h2>
          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${city.faqs.map(f => `
              <div style="border-left: 3px solid #2563eb; padding-left: 14px;">
                <h3 style="font-size: 15px; font-weight: 700; color: #1e3a8a; margin-bottom: 4px;">${f.q}</h3>
                <p style="font-size: 14px; color: #475569; line-height: 1.5; margin: 0;">${f.a}</p>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    let pageHtml = applyHeadMeta(baseHtml, {
      title: `${city.metaTitle} | RupeeBuddy`,
      description: city.metaDesc,
      canonicalUrl
    });
    pageHtml = pageHtml.replace('</head>', `
      <script type="application/ld+json">${JSON.stringify(citySchema)}</script>
      <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
      <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
    </head>`);
    pageHtml = replaceRootContent(pageHtml, fallbackHtml);

    writeHtmlFile(`stamp-duty/${city.id}`, pageHtml);
  });

  // 6c. Bank Home Loan EMI Hub (/home-loan-emi/)
  console.log(`🏦 Prerendering Bank Home Loan EMI Hub & 8 Top Indian Banks...`);
  const bankEmiHubUrl = `${HOST}/home-loan-emi/`;
  sitemapUrls.push({
    loc: bankEmiHubUrl,
    priority: '0.9',
    changefreq: 'weekly'
  });

  const bankEmiHubSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Top Indian Bank Home Loan Comparison & Rates (2026)",
    "description": "Compare home loan interest rates (EBLR/RLLR), monthly EMIs on ₹50L, processing fees, and overdraft schemes across SBI, HDFC, ICICI, Axis, and Bank of Baroda.",
    "url": bankEmiHubUrl,
    "inLanguage": "en-IN"
  };

  const bankEmiHubBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${HOST}/` },
      { "@type": "ListItem", "position": 2, "name": "Home Loan EMI Calculator", "item": `${HOST}/calculators/home-loan-emi-calculator/` },
      { "@type": "ListItem", "position": 3, "name": "Bank Home Loan Comparison Hub", "item": bankEmiHubUrl }
    ]
  };

  const bankEmiHubFallback = `
    <div style="max-width: 1000px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <header style="margin-bottom: 24px;">
        <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin-bottom: 8px;">Top Indian Bank Home Loan Comparison & Rates (2026)</h1>
        <p style="font-size: 15px; color: #475569; line-height: 1.6;">Compare benchmark repo-linked interest rates (EBLR / RLLR), monthly EMIs on ₹50 Lakh loans, processing fees, and overdraft schemes across SBI, HDFC, ICICI, Axis, Bank of Baroda, Kotak, PNB, and LIC HFL.</p>
      </header>

      <section style="margin-bottom: 32px;">
        <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Leading Mortgage Lenders in India</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px;">
          ${Object.values(BANKS_HOME_LOAN).map(b => {
            const standardEmi = calculateEMI(5000000, b.typicalRate, 20);
            return `
              <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff;">
                <h3 style="font-size: 16px; font-weight: 700; color: ${b.brandColor}; margin: 0 0 6px 0;">${b.shortName}</h3>
                <p style="font-size: 13px; color: #64748b; margin: 0 0 4px 0;">Rates: <strong>${b.minRate}% - ${b.maxRate}%</strong></p>
                <p style="font-size: 12px; color: #047857; margin: 0 0 8px 0;">EMI on ₹50L: <strong>${formatINR(standardEmi.emi || standardEmi.monthlyEMI)}/mo</strong></p>
                <a href="/home-loan-emi/${b.id}/" style="font-size: 12px; font-weight: 700; color: #2563eb; text-decoration: none;">Calculate ${b.shortName} EMI →</a>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section style="margin-bottom: 32px;">
        <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Master Bank Home Loan Comparison Table</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <thead>
            <tr style="background: #eff6ff; border-bottom: 2px solid #cbd5e1; text-align: left;">
              <th style="padding: 10px;">Bank / Lender</th>
              <th style="padding: 10px;">Interest Rate Band</th>
              <th style="padding: 10px;">EMI on ₹50L (20 Yrs)</th>
              <th style="padding: 10px;">Prepayment Penalty</th>
            </tr>
          </thead>
          <tbody>
            ${Object.values(BANKS_HOME_LOAN).map((b, idx) => {
              const res = calculateEMI(5000000, b.typicalRate, 20);
              return `
                <tr style="border-bottom: 1px solid #e2e8f0; background: ${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};">
                  <td style="padding: 10px; font-weight: 700; color: ${b.brandColor};">${b.name}</td>
                  <td style="padding: 10px;">${b.minRate}% - ${b.maxRate}%</td>
                  <td style="padding: 10px; font-weight: 700; color: #047857;">${formatINR(res.emi || res.monthlyEMI)}</td>
                  <td style="padding: 10px; color: #047857;">Nil (0%)</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </section>
    </div>
  `;

  let bankHubHtml = applyHeadMeta(baseHtml, {
    title: 'Top Indian Bank Home Loan Comparison & Rates (2026) | RupeeBuddy',
    description: 'Compare home loan interest rates (EBLR/RLLR), monthly EMIs on ₹50L, processing fees, and overdraft schemes across SBI, HDFC, ICICI, Axis, and Bank of Baroda.',
    canonicalUrl: bankEmiHubUrl
  });
  bankHubHtml = bankHubHtml.replace('</head>', `
    <script type="application/ld+json">${JSON.stringify(bankEmiHubSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(bankEmiHubBreadcrumb)}</script>
  </head>`);
  bankHubHtml = replaceRootContent(bankHubHtml, bankEmiHubFallback);
  writeHtmlFile('home-loan-emi', bankHubHtml);

  // 6d. Prerender 8 Individual Bank Home Loan Pages
  Object.values(BANKS_HOME_LOAN).forEach(bank => {
    const canonicalUrl = `${HOST}/home-loan-emi/${bank.id}/`;
    sitemapUrls.push({
      loc: canonicalUrl,
      priority: '0.9',
      changefreq: 'weekly'
    });

    const bankSchema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": bank.metaTitle,
      "description": bank.metaDesc,
      "url": canonicalUrl,
      "inLanguage": "en-IN",
      "applicationCategory": "FinanceApplication",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "featureList": [
        `${bank.shortName} Home Loan Monthly EMI Calculator`,
        `Benchmark Rate: ${bank.benchmarkRate}`,
        "Interest Amortization Breakdown",
        "Pre-Calculated Repayment Matrices across 10-30 Years",
        "100% Client-Side Private Computation"
      ]
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${HOST}/` },
        { "@type": "ListItem", "position": 2, "name": "Home Loan EMI Calculator", "item": `${HOST}/calculators/home-loan-emi-calculator/` },
        { "@type": "ListItem", "position": 3, "name": "Bank Comparison", "item": `${HOST}/home-loan-emi/` },
        { "@type": "ListItem", "position": 4, "name": `${bank.shortName} Home Loan EMI`, "item": canonicalUrl }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": bank.faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    };

    const fallbackHtml = `
      <div style="max-width: 1000px; margin: 0 auto; padding: 24px 16px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <header style="margin-bottom: 24px;">
          <div style="font-size: 13px; color: ${bank.brandColor}; font-weight: 700; text-transform: uppercase;">${bank.benchmarkRate.split('(')[0].trim()}</div>
          <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 8px 0 12px 0;">${bank.metaTitle}</h1>
          <p style="font-size: 15px; color: #475569; line-height: 1.6;">${bank.description}</p>
        </header>

        <section style="margin-bottom: 32px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">${bank.shortName} Loan Terms</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px;">
            <div><strong>Interest Rate:</strong> ${bank.minRate}% - ${bank.maxRate}% (Typical: ${bank.typicalRate}%)</div>
            <div><strong>Processing Fee:</strong> ${bank.processingFee.split('(')[0]}</div>
            <div><strong>Max Tenure:</strong> ${bank.maxTenureYears} Years</div>
            <div><strong>Prepayment Penalty:</strong> 0% (Nil per RBI)</div>
          </div>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">${bank.shortName} Monthly EMI Matrix Across Tenures (at ${bank.typicalRate}%)</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <thead>
              <tr style="background: #eff6ff; border-bottom: 2px solid #cbd5e1; text-align: left;">
                <th style="padding: 10px;">Loan Amount</th>
                <th style="padding: 10px;">10 Years</th>
                <th style="padding: 10px;">15 Years</th>
                <th style="padding: 10px;">20 Years</th>
                <th style="padding: 10px;">25 Years</th>
                <th style="padding: 10px;">30 Years</th>
              </tr>
            </thead>
            <tbody>
              ${LOAN_AMOUNT_BRACKETS.map((b, idx) => `
                <tr style="border-bottom: 1px solid #e2e8f0; background: ${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};">
                  <td style="padding: 10px; font-weight: 700;">${b.label}</td>
                  ${LOAN_TENURE_YEARS.map(yrs => {
                    const res = calculateEMI(b.value, bank.typicalRate, yrs);
                    return `<td style="padding: 10px; font-weight: ${yrs === 20 ? '700' : '500'}; color: ${yrs === 20 ? '#047857' : 'inherit'};">${formatINR(res.emi || res.monthlyEMI)}</td>`;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Frequently Asked Questions</h2>
          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${bank.faqs.map(f => `
              <div style="border-left: 3px solid #2563eb; padding-left: 14px;">
                <h3 style="font-size: 15px; font-weight: 700; color: #1e3a8a; margin-bottom: 4px;">${f.q}</h3>
                <p style="font-size: 14px; color: #475569; line-height: 1.5; margin: 0;">${f.a}</p>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    let pageHtml = applyHeadMeta(baseHtml, {
      title: `${bank.metaTitle} | RupeeBuddy`,
      description: bank.metaDesc,
      canonicalUrl
    });
    pageHtml = pageHtml.replace('</head>', `
      <script type="application/ld+json">${JSON.stringify(bankSchema)}</script>
      <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
      <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
    </head>`);
    pageHtml = replaceRootContent(pageHtml, fallbackHtml);

    writeHtmlFile(`home-loan-emi/${bank.id}`, pageHtml);
  });

  // 7. Build Clean XML Sitemap
  console.log(`🗺️ Generating Unified XML Sitemap with ${sitemapUrls.length} clean URLs...`);
  const currentDate = new Date().toISOString().split('T')[0];

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xmlContent, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), xmlContent, 'utf8');

  // Copy updated 404.html to dist
  const p404 = path.join(rootDir, 'public', '404.html');
  if (fs.existsSync(p404)) {
    fs.copyFileSync(p404, path.join(distDir, '404.html'));
  }

  console.log(`✅ Prerendering completed successfully! Generated ${sitemapUrls.length} clean static pages and updated sitemap.xml.`);
}

prerender().catch(err => {
  console.error('❌ Error during prerendering:', err);
  process.exit(1);
});

