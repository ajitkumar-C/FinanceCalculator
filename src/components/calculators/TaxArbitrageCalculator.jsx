import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  CII_TABLE,
  calculatePropertyCapitalGains,
  calculateTaxArbitrage
} from '../../utils/formulas';
import { formatINR } from '../../utils/format';
import NumericInput from '../common/NumericInput';
import {
  ShieldCheck, Share2, Copy, Check, Printer,
  TrendingUp, ChevronDown, Building2, FileText
} from 'lucide-react';
import { exportToPDF } from '../../utils/pdfExport';

export default function TaxArbitrageCalculator({ setResultText }) {
  // 1. Salary & Deductions (FY 2026-27)
  const [salaryIncome, setSalaryIncome] = useState(1800000);
  const [deductions80C, setDeductions80C] = useState(150000);
  const [healthInsurance80D, setHealthInsurance80D] = useState(25000);
  const [homeLoanInterest24b, setHomeLoanInterest24b] = useState(200000);
  const [employerNps, setEmployerNps] = useState(100000);

  // 2. Equity & Mutual Fund Capital Gains
  const [equityStcg, setEquityStcg] = useState(100000);
  const [equityLtcg, setEquityLtcg] = useState(250000);

  // 3. Real Estate Capital Gains
  const [includeProperty, setIncludeProperty] = useState(true);
  const [isPropertyPre2024, setIsPropertyPre2024] = useState(true);
  const [salePrice, setSalePrice] = useState(12000000);
  const [purchasePrice, setPurchasePrice] = useState(5000000);
  const [buyYear, setBuyYear] = useState('2014-15');
  const [sellYear, setSellYear] = useState('2026-27');
  const [exemptionSection54, setExemptionSection54] = useState(0);

  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Compute property capital gains first if enabled
  const propCalc = includeProperty
    ? calculatePropertyCapitalGains(salePrice, purchasePrice, buyYear, sellYear, 0, 0, exemptionSection54)
    : { totalTaxOld: 0, totalTaxNew: 0, grossCapitalGainNew: 0 };

  const results = calculateTaxArbitrage({
    salaryIncome,
    equityStcg,
    equityLtcg,
    propertySaleProfit: propCalc.grossCapitalGainNew,
    isPropertyPre2024,
    propertyOldRegimeTax: includeProperty ? propCalc.totalTaxOld : 0,
    propertyNewRegimeTax: includeProperty ? propCalc.totalTaxNew : 0,
    deductions80C,
    healthInsurance80D,
    homeLoanInterest24b,
    employerNps
  });

  const totalArbitrageSavings = results.salaryTaxSavings + results.propertyTaxSaved;
  const remainingLtcgHarvest = Math.max(0, 125000 - (Number(equityLtcg) || 0));

  useEffect(() => {
    if (setResultText) {
      setResultText(
        `Gross Salary: ${formatINR(salaryIncome)} -> Optimal Regime: ${results.optimalSalaryRegime} (${formatINR(results.optimalSalaryTax)}, saves ${formatINR(results.salaryTaxSavings)})\nEquity Capital Gains Tax (20% STCG / 12.5% LTCG): ${formatINR(results.totalEquityTax)}\nProperty Capital Gains Tax: ${includeProperty ? `${formatINR(results.optimalPropertyTax)} via ${results.optimalPropertyRegime} (saves ${formatINR(results.propertyTaxSaved)})` : 'Not included'}\nGrand Total Optimal Annual Tax: ${formatINR(results.grandTotalTax)}`
      );
    }
  }, [
    salaryIncome, deductions80C, healthInsurance80D, homeLoanInterest24b, employerNps,
    equityStcg, equityLtcg, includeProperty, isPropertyPre2024, salePrice, purchasePrice,
    buyYear, sellYear, exemptionSection54, results, setResultText
  ]);

  const handleWhatsAppShare = () => {
    let text = `*⚖️ Budget 2026-27 Tax Arbitrage & Capital Gains Report*\n`;
    text += `*Salary:* ${formatINR(salaryIncome)}/yr\n`;
    text += `• Recommended Regime: *${results.optimalSalaryRegime}*\n`;
    text += `• Salary Tax: ${formatINR(results.optimalSalaryTax)} (Saves ${formatINR(results.salaryTaxSavings)})\n\n`;
    text += `*Equity & Mutual Fund Tax:*\n`;
    text += `• STCG (20%): ${formatINR(results.equityStcgTax)} | LTCG (12.5% > ₹1.25L): ${formatINR(results.equityLtcgTax)}\n`;
    if (includeProperty) {
      text += `\n*Real Estate LTCG Grandfathering:*\n`;
      text += `• Optimal Route: *${results.optimalPropertyRegime}*\n`;
      text += `• Property Tax: ${formatINR(results.optimalPropertyTax)} (Saves ${formatINR(results.propertyTaxSaved)})\n`;
    }
    text += `\n*Grand Total Optimal Tax Outgo:* ${formatINR(results.grandTotalTax)}\n`;
    text += `Optimize your taxes at: https://rupeebuddy.in/calculators/tax-arbitrage-optimizer/`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleCopySummary = () => {
    const text = `Tax Arbitrage & Capital Gains Optimizer (FY 2026-27)\nSalary: ${formatINR(salaryIncome)} | Best Regime: ${results.optimalSalaryRegime} (${formatINR(results.optimalSalaryTax)})\nEquity Capital Gains Tax: ${formatINR(results.totalEquityTax)}\nProperty LTCG Tax: ${includeProperty ? `${formatINR(results.optimalPropertyTax)} (${results.optimalPropertyRegime})` : '₹0'}\nTotal Arbitrage Tax Saved: ${formatINR(totalArbitrageSavings)}\nGrand Total Tax: ${formatINR(results.grandTotalTax)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const chartData = {
    labels: ['Salary (Old)', 'Salary (New)', 'Equity STCG + LTCG', ...(includeProperty ? ['Property (20% CII)', 'Property (12.5% Flat)'] : [])],
    datasets: [
      {
        label: 'Tax Outgo (₹)',
        data: [
          results.totalSalaryTaxOld,
          results.totalSalaryTaxNew,
          results.totalEquityTax,
          ...(includeProperty ? [propCalc.totalTaxOld, propCalc.totalTaxNew] : [])
        ],
        backgroundColor: [
          results.optimalSalaryRegime === 'Old Tax Regime' ? '#10b981' : '#94a3b8',
          results.optimalSalaryRegime === 'New Tax Regime' ? '#10b981' : '#94a3b8',
          '#2563eb',
          ...(includeProperty
            ? [
                results.optimalPropertyRegime === '20% with CII Indexation' ? '#10b981' : '#f59e0b',
                results.optimalPropertyRegime === '12.5% Flat Rate' ? '#10b981' : '#f59e0b'
              ]
            : [])
        ],
        borderRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `Tax: ${formatINR(ctx.raw)}`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (val) => val >= 100000 ? `₹${(val / 100000).toFixed(1)}L` : `₹${(val / 1000).toFixed(0)}k`
        }
      }
    }
  };

  const faqs = [
    {
      q: 'What are the revised Equity STCG and LTCG rates after Budget 2024?',
      a: 'Short-Term Capital Gains (STCG) on equity shares and equity mutual funds held for less than 12 months are taxed at 20% under Section 111A. Long-Term Capital Gains (LTCG) above ₹1,25,000 per financial year are taxed at 12.5% under Section 112A.'
    },
    {
      q: 'How does the pre-July 23, 2024 Real Estate Grandfathering Rule work?',
      a: 'Resident individuals and HUFs selling property acquired before July 23, 2024 can compute their Long-Term Capital Gains under both 20% with CII Indexation and 12.5% without Indexation, and legally pay whichever results in a lower tax liability.'
    },
    {
      q: 'Can I still use Section 80CCD(2) Employer NPS under the New Tax Regime?',
      a: 'Yes. Employer contributions to NPS under Section 80CCD(2) (up to 14% of Basic + DA for govt or up to 10–14% under New Regime rules) remain fully deductible over and above the ₹75,000 standard deduction.'
    },
    {
      q: 'What is ₹1.25 Lakh LTCG Tax Harvesting in mutual funds?',
      a: 'Every financial year, the first ₹1,25,000 of realized equity LTCG is 100% exempt from tax. Selling and immediately repurchasing units up to ₹1.25L gain before March 31 resets your purchase cost higher and permanently saves 12.5% tax (up to ₹15,625/year).'
    }
  ];

  const ciiYears = Object.keys(CII_TABLE);

  return (
    <div className="tax-arbitrage-container" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '48px' }}>
      {/* Optimal Tax Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px',
        color: '#ffffff',
        marginBottom: '28px',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ background: 'rgba(16, 185, 129, 0.25)', color: '#6ee7b7', padding: '4px 12px', borderRadius: '12px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase' }}>
                FY 2026-27 • Finance Act Compliant
              </span>
            </div>
            <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#ffffff', margin: '0 0 8px 0' }}>
              Tax Arbitrage & Capital Gains Optimizer
            </h1>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.82)', margin: 0, maxWidth: '720px' }}>
              Optimize combined tax across Salary (Old vs New Regime), Equity STCG/LTCG harvesting, and Real Estate pre-2024 indexation grandfathering in one unified engine.
            </p>
          </div>

          <div className="no-print" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button onClick={handleWhatsAppShare} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#25d366', color: '#fff', border: 'none', padding: '9px 14px', borderRadius: '8px', fontWeight: '700', fontSize: '12px', cursor: 'pointer' }}>
              <Share2 size={15} /> Share
            </button>
            <button onClick={handleCopySummary} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.28)', padding: '9px 14px', borderRadius: '8px', fontWeight: '600', fontSize: '12px', cursor: 'pointer' }}>
              {copied ? <Check size={15} color="#4ade80" /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <button onClick={exportToPDF} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#ffffff', color: '#0f172a', border: 'none', padding: '9px 14px', borderRadius: '8px', fontWeight: '700', fontSize: '12px', cursor: 'pointer' }}>
              <Printer size={15} /> Print PDF
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '16px', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Optimal Grand Total Tax</div>
            <div style={{ fontSize: '26px', fontWeight: '900', color: '#ffffff', marginTop: '2px' }}>{formatINR(results.grandTotalTax)}</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Arbitrage Tax Saved</div>
            <div style={{ fontSize: '26px', fontWeight: '900', color: '#4ade80', marginTop: '2px' }}>{formatINR(totalArbitrageSavings)}</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Best Salary Regime</div>
            <div style={{ fontSize: '17px', fontWeight: '800', color: '#93c5fd', marginTop: '6px' }}>{results.optimalSalaryRegime}</div>
          </div>
          {includeProperty && (
            <div>
              <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Best Property Route</div>
              <div style={{ fontSize: '17px', fontWeight: '800', color: '#fde68a', marginTop: '6px' }}>{results.optimalPropertyRegime}</div>
            </div>
          )}
        </div>
      </div>

      {/* Main 2-Column Interactive Grid */}
      <div className="calculator-wrapper-grid">
        {/* Left Inputs Panel */}
        <div className="calculator-panel" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Section 1: Salary & Deductions */}
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--brand-navy)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={18} /> 1. Salary & Chapter VI-A Deductions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <NumericInput label="Annual Gross Salary" value={salaryIncome} onChange={setSalaryIncome} min={0} max={20000000} step={50000} isCurrency={true} />
              <NumericInput label="Section 80C Investments (EPF/PPF/ELSS)" value={deductions80C} onChange={setDeductions80C} min={0} max={150000} step={10000} isCurrency={true} />
              <NumericInput label="Section 80D Health Insurance" value={healthInsurance80D} onChange={setHealthInsurance80D} min={0} max={100000} step={5000} isCurrency={true} />
              <NumericInput label="Home Loan Interest Sec 24(b)" value={homeLoanInterest24b} onChange={setHomeLoanInterest24b} min={0} max={200000} step={10000} isCurrency={true} />
              <NumericInput label="Employer NPS Sec 80CCD(2)" value={employerNps} onChange={setEmployerNps} min={0} max={1000000} step={10000} isCurrency={true} tooltip="Deductible in BOTH Old and New Tax Regimes!" />
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)' }} />

          {/* Section 2: Equity Capital Gains */}
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--brand-navy)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} /> 2. Equity & Mutual Fund Capital Gains
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <NumericInput label="Equity STCG (< 12 Months, Taxed @ 20%)" value={equityStcg} onChange={setEquityStcg} min={0} max={10000000} step={10000} isCurrency={true} />
              <NumericInput label="Equity LTCG (> 12 Months, ₹1.25L Exempt)" value={equityLtcg} onChange={setEquityLtcg} min={0} max={20000000} step={25000} isCurrency={true} />
            </div>

            {remainingLtcgHarvest > 0 && (
              <div style={{ marginTop: '12px', padding: '12px', background: 'var(--finance-green-light)', border: '1px solid #a7f3d0', borderRadius: '8px', fontSize: '12px', color: '#065f46' }}>
                💡 <strong>Tax Harvesting Opportunity:</strong> You still have <strong>{formatINR(remainingLtcgHarvest)}</strong> of tax-free LTCG quota left this financial year!
              </div>
            )}
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)' }} />

          {/* Section 3: Real Estate Property Sale */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--brand-navy)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Building2 size={18} /> 3. Property Sale (LTCG)
              </h2>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
                <input type="checkbox" checked={includeProperty} onChange={(e) => setIncludeProperty(e.target.checked)} />
                Include Property Sale
              </label>
            </div>

            {includeProperty && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '600', background: '#f8fafc', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', cursor: 'pointer' }}>
                  <input type="checkbox" checked={isPropertyPre2024} onChange={(e) => setIsPropertyPre2024(e.target.checked)} />
                  Acquired before July 23, 2024 (Eligible for 20% CII Grandfathering)
                </label>

                <NumericInput label="Property Sale Price" value={salePrice} onChange={setSalePrice} min={500000} max={200000000} step={500000} isCurrency={true} />
                <NumericInput label="Original Purchase Price" value={purchasePrice} onChange={setPurchasePrice} min={100000} max={100000000} step={250000} isCurrency={true} />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Purchase FY</label>
                    <select value={buyYear} onChange={(e) => setBuyYear(e.target.value)} style={{ width: '100%', padding: '9px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '13px' }}>
                      {ciiYears.map(y => <option key={y} value={y}>{y} (CII {CII_TABLE[y]})</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '700', display: 'block', marginBottom: '6px' }}>Sale FY</label>
                    <select value={sellYear} onChange={(e) => setSellYear(e.target.value)} style={{ width: '100%', padding: '9px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '13px' }}>
                      {ciiYears.filter(y => y >= buyYear).map(y => <option key={y} value={y}>{y} (CII {CII_TABLE[y]})</option>)}
                    </select>
                  </div>
                </div>

                <NumericInput label="Sec 54 / 54EC Reinvestment Exemption" value={exemptionSection54} onChange={setExemptionSection54} min={0} max={50000000} step={100000} isCurrency={true} />
              </div>
            )}
          </div>
        </div>

        {/* Right Results Panel */}
        <div className="results-panel" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Pillar 1 Card: Salary Regime */}
          <div className="output-summary-card">
            <span className="summary-card-label">Pillar 1: Salary Tax Comparison (FY 2026-27)</span>
            <div style={{ fontSize: '20px', fontWeight: '800', color: '#047857', margin: '6px 0 12px 0' }}>
              Choose {results.optimalSalaryRegime} — Save {formatINR(results.salaryTaxSavings)}
            </div>
            <div className="summary-card-grid">
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>New Tax Regime Tax</div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: results.optimalSalaryRegime === 'New Tax Regime' ? '#047857' : 'var(--primary-color)' }}>
                  {formatINR(results.totalSalaryTaxNew)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Old Tax Regime Tax</div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: results.optimalSalaryRegime === 'Old Tax Regime' ? '#047857' : 'var(--primary-color)' }}>
                  {formatINR(results.totalSalaryTaxOld)}
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 2 Card: Equity Tax */}
          <div className="output-summary-card">
            <span className="summary-card-label">Pillar 2: Equity & Mutual Fund Capital Gains</span>
            <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--brand-navy)', margin: '6px 0 12px 0' }}>
              {formatINR(results.totalEquityTax)} Total Equity Tax
            </div>
            <div className="summary-card-grid">
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Equity STCG (20% u/s 111A)</div>
                <div style={{ fontSize: '15px', fontWeight: '700' }}>{formatINR(results.equityStcgTax)}</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Equity LTCG (12.5% &gt; ₹1.25L)</div>
                <div style={{ fontSize: '15px', fontWeight: '700' }}>{formatINR(results.equityLtcgTax)}</div>
              </div>
            </div>
          </div>

          {/* Pillar 3 Card: Property Tax Arbitrage */}
          {includeProperty && (
            <div className="output-summary-card">
              <span className="summary-card-label">Pillar 3: Property Capital Gains Arbitrage</span>
              <div style={{ fontSize: '20px', fontWeight: '800', color: '#b45309', margin: '6px 0 12px 0' }}>
                {results.optimalPropertyRegime} — {formatINR(results.optimalPropertyTax)}
              </div>
              <div className="summary-card-grid">
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>20% with CII Indexation</div>
                  <div style={{ fontSize: '15px', fontWeight: '700' }}>{formatINR(propCalc.totalTaxOld)}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>12.5% Flat (No Indexation)</div>
                  <div style={{ fontSize: '15px', fontWeight: '700' }}>{formatINR(propCalc.totalTaxNew)}</div>
                </div>
              </div>
            </div>
          )}

          {/* Chart */}
          <div className="output-chart-card" style={{ height: '270px', padding: '18px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>Tax Liability Comparison Across Pillars</h3>
            <div style={{ height: '210px' }}>
              <Bar data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Statutory Citation & FAQs */}
      <section style={{ marginTop: '32px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '16px' }}>Frequently Asked Questions on Tax Arbitrage</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} style={{ border: '1px solid var(--border-color)', borderRadius: '10px', overflow: 'hidden' }}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  style={{ width: '100%', padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: isOpen ? '#f8fafc' : '#fff', border: 'none', textAlign: 'left', fontWeight: '700', fontSize: '14px', cursor: 'pointer' }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                </button>
                {isOpen && (
                  <div style={{ padding: '0 18px 14px 18px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.7' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: '18px', padding: '12px 16px', background: '#eff6ff', borderRadius: '8px', fontSize: '12px', color: '#1e3a8a', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={16} />
          <span><strong>Statutory Reference:</strong> Income Tax Act, 1961 Sections 115BAC, 111A, 112A, 112, 87A, 80CCD(2), 54 & Finance (No. 2) Act 2024.</span>
        </div>
      </section>
    </div>
  );
}
