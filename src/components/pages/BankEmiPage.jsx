import React, { useState, useEffect } from 'react';
import { 
  Building2, Percent, ShieldCheck, ChevronDown, 
  Share2, Copy, Check, ArrowRight, Info, CheckCircle2, DollarSign, Flame 
} from 'lucide-react';
import { Doughnut } from 'react-chartjs-2';
import { BANKS_HOME_LOAN, LOAN_AMOUNT_BRACKETS, LOAN_TENURE_YEARS } from '../../data/bankHomeLoanData';
import { calculateEMI } from '../../utils/formulas';
import { formatINR } from '../../utils/format';
import NumericInput from '../common/NumericInput';

export default function BankEmiPage({ bankId = null, onNavigate }) {
  const isBankSpecific = Boolean(bankId && BANKS_HOME_LOAN[bankId]);
  const bank = isBankSpecific ? BANKS_HOME_LOAN[bankId] : null;

  // Interactive Calculator State
  const [loanAmount, setLoanAmount] = useState(5000000); // 50 Lakhs default
  const [interestRate, setInterestRate] = useState(bank ? bank.typicalRate : 8.50);
  const [tenureYears, setTenureYears] = useState(20);
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Sync rate when bank changes
  useEffect(() => {
    if (bank) {
      setInterestRate(bank.typicalRate);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [bankId]);

  // Live calculation
  const emiResult = calculateEMI(loanAmount, interestRate, tenureYears);

  const handleCopySummary = () => {
    if (!bank) return;
    const text = `${bank.name} Home Loan EMI Summary\nLoan Amount: ${formatINR(loanAmount)}\nInterest Rate: ${interestRate}% (${bank.benchmarkRate})\nTenure: ${tenureYears} Years (${tenureYears * 12} Months)\nMonthly EMI: ${formatINR(emiResult.monthlyEMI)}\nTotal Interest: ${formatINR(emiResult.totalInterest)}\nTotal Repayment: ${formatINR(emiResult.totalAmount)}\nCalculated via RupeeBuddy.in: https://rupeebuddy.in/home-loan-emi/${bank.id}/`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    if (!bank) return;
    let text = `*${bank.name} Home Loan EMI Calculation (2026)*\n`;
    text += `*Loan Amount:* ${formatINR(loanAmount)}\n`;
    text += `*Interest Rate:* ${interestRate}%\n`;
    text += `*Tenure:* ${tenureYears} Years\n\n`;
    text += `• *Monthly EMI:* ${formatINR(emiResult.monthlyEMI)}\n`;
    text += `• Total Interest: ${formatINR(emiResult.totalInterest)}\n`;
    text += `• Total Repayment: ${formatINR(emiResult.totalAmount)}\n\n`;
    text += `Calculate bank-wise home loan EMIs online: https://rupeebuddy.in/home-loan-emi/${bank.id}/`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const chartData = {
    labels: ['Principal Loan Amount', 'Total Interest Payable'],
    datasets: [
      {
        data: [loanAmount, emiResult.totalInterest],
        backgroundColor: ['#1e3a8a', '#d97706'],
        hoverBackgroundColor: ['#1d4ed8', '#b45309'],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { boxWidth: 12, font: { size: 11 } }
      }
    },
    cutout: '68%'
  };

  // If viewing the Central Bank Comparison Hub
  if (!isBankSpecific) {
    return (
      <div className="bank-emi-container" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '60px' }}>
        {/* Hub Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            <span style={{ cursor: 'pointer', color: 'var(--brand-blue)' }} onClick={() => onNavigate('home')}>Home</span>
            <span>/</span>
            <span>Loan Calculators</span>
            <span>/</span>
            <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Bank Home Loan Comparison Hub</span>
          </div>
          <h1 style={{ fontSize: '30px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '12px', letterSpacing: '-0.5px' }}>
            Top Indian Bank Home Loan Comparison & Rates (2026)
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: '1.7', maxWidth: '900px' }}>
            Compare benchmark repo-linked interest rates (EBLR / RLLR), monthly EMIs on ₹50 Lakh loans, processing fees, and overdraft schemes across SBI, HDFC, ICICI, Axis, Bank of Baroda, Kotak, PNB, and LIC HFL.
          </p>
        </div>

        {/* Bank Quick Navigation Grid */}
        <div style={{ marginBottom: '44px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px' }}>
            Leading Mortgage Lenders in India
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {Object.values(BANKS_HOME_LOAN).map((b) => {
              const standardEmi = calculateEMI(5000000, b.typicalRate, 20);
              return (
                <a
                  key={b.id}
                  href={`/home-loan-emi/${b.id}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`bankemi-${b.id}`);
                  }}
                  className="calc-card"
                  style={{
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    padding: '20px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '17px', fontWeight: '800', color: b.brandColor }}>{b.shortName}</span>
                    <span style={{ fontSize: '11px', fontWeight: '700', color: '#1e3a8a', background: 'var(--brand-navy-light)', padding: '3px 8px', borderRadius: '12px' }}>
                      {b.minRate}% - {b.maxRate}%
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    EMI on ₹50L (20 Yrs): <strong style={{ color: 'var(--primary-color)' }}>{formatINR(standardEmi.monthlyEMI)}/mo</strong>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                    {b.flagshipScheme.split('&')[0]}
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--brand-blue)', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Calculate {b.shortName} EMI →
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Bank Master Comparison Table */}
        <section style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--border-color)', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '8px' }}>
            Comprehensive Bank Home Loan Rates & Fee Comparison (2026)
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Standard monthly EMI computed for a benchmark ₹50 Lakh loan for 20-year tenure at typical repo-linked interest rates.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--brand-navy-light)', borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Bank / Lender</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Benchmark Rate</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Interest Band</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>EMI on ₹50L (20 Yrs)</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Processing Fee</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Prepayment Penalty</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(BANKS_HOME_LOAN).map((b, idx) => {
                  const res = calculateEMI(5000000, b.typicalRate, 20);
                  return (
                    <tr key={b.id} style={{ borderBottom: '1px solid var(--border-color)', background: idx % 2 === 0 ? 'transparent' : '#f8fafc' }}>
                      <td style={{ padding: '12px 14px', fontWeight: '700', color: b.brandColor }}>{b.name}</td>
                      <td style={{ padding: '12px 14px', fontSize: '12px', color: 'var(--text-muted)' }}>{b.benchmarkRate.split('(')[0]}</td>
                      <td style={{ padding: '12px 14px', fontWeight: '700' }}>{b.minRate}% - {b.maxRate}%</td>
                      <td style={{ padding: '12px 14px', fontWeight: '700', color: '#047857' }}>{formatINR(res.monthlyEMI)}</td>
                      <td style={{ padding: '12px 14px', fontSize: '12px' }}>{b.processingFee.split('(')[0]}</td>
                      <td style={{ padding: '12px 14px', color: '#047857', fontWeight: '600' }}>Nil (0%)</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Regulatory & Advisory Framework */}
        <section style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border-color)', lineHeight: '1.8' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px' }}>
            RBI Master Directions on Home Loans in India
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', fontSize: '13px', color: 'var(--text-muted)' }}>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--brand-navy)', marginBottom: '8px' }}>
                1. External Benchmark Lending Rate (EBLR)
              </h3>
              <p>
                Since October 1, 2019, the Reserve Bank of India mandates that all floating rate retail loans extended by commercial banks must be pegged to an external benchmark—most commonly the RBI Policy Repo Rate. Any repo rate adjustment automatically transmits to your home loan interest within three months.
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--brand-navy)', marginBottom: '8px' }}>
                2. Prohibition of Prepayment Penalties
              </h3>
              <p>
                Under RBI Circular DBOD.No.Dir.BC.107/13.03.00/2011-12, banks and housing finance companies are legally prohibited from levying any prepayment penalty or foreclosure charges on floating-rate individual home loans, regardless of whether prepayment is made through own funds or refinancing.
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--brand-navy)', marginBottom: '8px' }}>
                3. Fixed Obligation to Income Ratio (FOIR)
              </h3>
              <p>
                Lenders evaluate borrowing eligibility by ensuring total monthly debt commitments (existing EMIs + proposed home loan EMI) do not exceed 50% to 60% of net monthly take-home salary. Maintaining a CIBIL score above 750 provides access to the lowest spread brackets.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // --- BANK-SPECIFIC PROGRAMMATIC LANDING PAGE ---
  return (
    <div className="bank-emi-container" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '60px' }}>
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', flexWrap: 'wrap' }}>
        <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} style={{ color: 'var(--brand-blue)', textDecoration: 'none' }}>Home</a>
        <span>/</span>
        <a href="/calculators/home-loan-emi-calculator/" onClick={(e) => { e.preventDefault(); onNavigate('emi'); }} style={{ color: 'var(--brand-blue)', textDecoration: 'none' }}>EMI Calculator</a>
        <span>/</span>
        <a href="/home-loan-emi/" onClick={(e) => { e.preventDefault(); onNavigate('bankemi-hub'); }} style={{ color: 'var(--brand-blue)', textDecoration: 'none' }}>Bank Comparison</a>
        <span>/</span>
        <span style={{ color: 'var(--primary-color)', fontWeight: '700' }}>{bank.name}</span>
      </nav>

      {/* Hero Card */}
      <div style={{
        background: `linear-gradient(135deg, ${bank.brandColor} 0%, #0f172a 100%)`,
        borderRadius: 'var(--radius-lg)',
        padding: '32px',
        color: '#ffffff',
        marginBottom: '28px',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span style={{ background: 'rgba(255, 255, 255, 0.2)', padding: '4px 12px', borderRadius: '12px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {bank.benchmarkRate.split('(')[0].trim()}
              </span>
              <span style={{ background: 'rgba(16, 185, 129, 0.3)', padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '700' }}>
                RBI Compliant
              </span>
            </div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#ffffff', margin: '0 0 10px 0', letterSpacing: '-0.5px' }}>
              {bank.name} Home Loan EMI Calculator (2026)
            </h1>
            <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.85)', margin: 0, maxWidth: '780px', lineHeight: '1.6' }}>
              {bank.description} Current interest band: <strong>{bank.minRate}% to {bank.maxRate}%</strong>.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handleWhatsAppShare}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#25d366',
                color: '#ffffff',
                border: 'none',
                padding: '10px 16px',
                borderRadius: 'var(--radius-sm)',
                fontWeight: '700',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              <Share2 size={16} /> Share on WhatsApp
            </button>
            <button
              onClick={handleCopySummary}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                padding: '10px 16px',
                borderRadius: 'var(--radius-sm)',
                fontWeight: '600',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              {copied ? <Check size={16} color="#4ade80" /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy Summary'}
            </button>
          </div>
        </div>

        {/* Quick Statutory Metrics Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '16px', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.15)' }}>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Interest Rate Band</div>
            <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px' }}>{bank.minRate}% - {bank.maxRate}%</div>
            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>Typical: {bank.typicalRate}%</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Women Concession</div>
            <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px', color: '#4ade80' }}>0.05% Discount</div>
            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>On primary female co-borrower</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Maximum Tenure</div>
            <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px' }}>{bank.maxTenureYears} Years</div>
            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>Up to 360 monthly EMIs</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Prepayment Penalty</div>
            <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px', color: '#38bdf8' }}>0% (Nil)</div>
            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>RBI Floating Rate Rule</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive Live Calculator (Left) + EMI Summary (Right) */}
      <div className="calculator-wrapper-grid" style={{ marginBottom: '40px' }}>
        
        {/* Left Column: Interactive Inputs */}
        <div className="calculator-panel" style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Percent size={20} color="var(--brand-navy)" />
            Calculate {bank.shortName} Monthly EMI
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <NumericInput
              label="Loan Amount Required"
              value={loanAmount}
              onChange={setLoanAmount}
              min={100000}
              max={100000000}
              step={100000}
              isCurrency={true}
              tooltip="The net home loan disbursement amount from the bank."
            />

            <NumericInput
              label="Applicable Interest Rate (% p.a.)"
              value={interestRate}
              onChange={setInterestRate}
              min={5.0}
              max={15.0}
              step={0.05}
              isCurrency={false}
              unit="%"
              tooltip={`${bank.shortName} floating benchmark rate based on your credit score.`}
            />

            <NumericInput
              label="Loan Repayment Tenure (Years)"
              value={tenureYears}
              onChange={setTenureYears}
              min={1}
              max={bank.maxTenureYears}
              step={1}
              isCurrency={false}
              unit="Years"
              tooltip="Total loan duration in years."
            />

            {/* Cross-Link to Loan Prepayment vs SIP Battlefield */}
            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '12px', lineHeight: '1.5' }}>
              <div style={{ fontWeight: '700', color: 'var(--primary-color)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Flame size={14} color="#ea580c" />
                Planning to prepay your {bank.shortName} loan?
              </div>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                Compare paying extra EMIs vs investing surplus funds into an equity SIP with our{' '}
                <a
                  href="/calculators/loan-prepayment-calculator/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('prepay');
                  }}
                  style={{ color: 'var(--brand-blue)', fontWeight: '700', textDecoration: 'none' }}
                >
                  Loan Prepayment vs SIP Battlefield Engine →
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Live Output & Payment Breakdown */}
        <div className="results-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="output-summary-card" style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>
              Monthly EMI Payable to {bank.shortName}
            </span>
            <div style={{ fontSize: '32px', fontWeight: '900', color: 'var(--brand-navy)', margin: '6px 0 16px 0' }}>
              {formatINR(emiResult.monthlyEMI)}
              <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-muted)' }}> / month</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Principal Loan:</span>
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--primary-color)' }}>
                  {formatINR(loanAmount)}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Total Interest:</span>
                <div style={{ fontSize: '15px', fontWeight: '700', color: '#b45309' }}>
                  {formatINR(emiResult.totalInterest)}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Total Repayment:</span>
                <div style={{ fontSize: '15px', fontWeight: '700', color: '#047857' }}>
                  {formatINR(emiResult.totalAmount)}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Total Installments:</span>
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--primary-color)' }}>
                  {tenureYears * 12} EMIs
                </div>
              </div>
            </div>
          </div>

          {/* Principal vs Interest Doughnut Chart */}
          <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '20px', border: '1px solid var(--border-color)', height: '220px' }}>
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Pre-Calculated Amortization Table for Top Loan Brackets */}
      <section style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--border-color)', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '8px' }}>
          {bank.shortName} Home Loan EMI Matrix Across Tenures (at {bank.typicalRate}% p.a.)
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          Monthly EMI comparisons across standard loan amounts and repayment periods from 10 to 30 years.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--brand-navy-light)', borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Loan Amount</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>10 Years</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>15 Years</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>20 Years</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>25 Years</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>30 Years</th>
              </tr>
            </thead>
            <tbody>
              {LOAN_AMOUNT_BRACKETS.map((bracket, idx) => (
                <tr key={bracket.value} style={{ borderBottom: '1px solid var(--border-color)', background: idx % 2 === 0 ? 'transparent' : '#f8fafc' }}>
                  <td style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--primary-color)' }}>{bracket.label}</td>
                  {LOAN_TENURE_YEARS.map((yrs) => {
                    const res = calculateEMI(bracket.value, bank.typicalRate, yrs);
                    return (
                      <td key={yrs} style={{ padding: '12px 14px', fontWeight: yrs === 20 ? '700' : '500', color: yrs === 20 ? '#047857' : 'inherit' }}>
                        {formatINR(res.monthlyEMI)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Key Highlights and Flagship Schemes */}
      <section style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--border-color)', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px' }}>
          {bank.shortName} Home Loan Features & Schemes
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {bank.keyHighlights.map((hl, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13px', lineHeight: '1.6', color: 'var(--text-muted)' }}>
              <CheckCircle2 size={18} color="var(--finance-green-dark)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{hl}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions (SEO FAQs) */}
      <section style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--border-color)', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px' }}>
          Frequently Asked Questions on {bank.shortName} Home Loans
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {bank.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  background: isOpen ? '#f8fafc' : '#ffffff',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: 'var(--primary-color)'
                  }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                      flexShrink: 0
                    }}
                  />
                </button>
                {isOpen && (
                  <div style={{ padding: '0 20px 16px 20px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.7' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Compare Other Major Banks */}
      <section>
        <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '14px' }}>
          Compare Home Loan EMIs with Other Top Lenders
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {Object.values(BANKS_HOME_LOAN)
            .filter((b) => b.id !== bank.id)
            .map((b) => (
              <a
                key={b.id}
                href={`/home-loan-emi/${b.id}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`bankemi-${b.id}`);
                }}
                style={{
                  textDecoration: 'none',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: b.brandColor,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Building2 size={12} />
                {b.shortName} EMI Calculator
              </a>
            ))}
        </div>
      </section>
    </div>
  );
}
