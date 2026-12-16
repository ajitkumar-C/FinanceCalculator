import React, { useState, useEffect } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Building2 } from 'lucide-react';
import { calculateEMI } from '../../utils/formulas';
import { formatINR } from '../../utils/format';
import NumericInput from '../common/NumericInput';

export default function EmiCalculator({ setResultText }) {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const results = calculateEMI(amount, rate, tenure);

  // Set parent result text for PDF/sharing
  useEffect(() => {
    setResultText(
      `Loan Amount: ${formatINR(amount)}\nInterest Rate: ${rate}%\nTenure: ${tenure} Years\nMonthly EMI: ${formatINR(results.emi)}\nTotal Interest: ${formatINR(results.totalInterest)}\nTotal Payment: ${formatINR(results.totalPayment)}`
    );
  }, [amount, rate, tenure, results.emi]);

  const chartData = {
    labels: ['Principal Amount', 'Total Interest'],
    datasets: [
      {
        data: [amount, results.totalInterest],
        backgroundColor: ['#1e3a8a', '#f59e0b'],
        hoverBackgroundColor: ['#1d4ed8', '#d97706'],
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
        labels: {
          font: { family: 'Inter', size: 12 },
          color: '#1e293b',
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.label}: ${formatINR(context.raw)}`,
        },
      },
    },
  };

  return (
    <div className="calculator-container">
      <div className="calculator-wrapper-grid">
        {/* Input Panel */}
        <div className="calculator-panel">
          {/* Loan Amount */}
          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Loan Amount</span>
              <NumericInput
                value={amount}
                onChange={setAmount}
                min={10000}
                max={100000000}
                step={10000}
                prefix="₹"
                ariaLabel="Loan Amount"
              />
            </div>
            <div className="slider-control-row">
              <input
                type="range"
                min="100000"
                max="20000000"
                step="50000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="slider-input"
              />
            </div>
            <div className="slider-limits">
              <span>1 Lakh</span>
              <span>2 Crore</span>
            </div>
            <div className="quick-options-row no-print">
              <button className="quick-option-btn" onClick={() => setAmount(1000000)}>10L</button>
              <button className="quick-option-btn" onClick={() => setAmount(2500000)}>25L</button>
              <button className="quick-option-btn" onClick={() => setAmount(5000000)}>50L</button>
              <button className="quick-option-btn" onClick={() => setAmount(10000000)}>1 Cr</button>
            </div>
          </div>

          {/* Interest Rate */}
          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Interest Rate (p.a.)</span>
              <NumericInput
                value={rate}
                onChange={setRate}
                min={1}
                max={40}
                step={0.1}
                suffix="%"
                ariaLabel="Interest Rate"
              />
            </div>
            <div className="slider-control-row">
              <input
                type="range"
                min="5"
                max="20"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="slider-input"
              />
            </div>
            <div className="slider-limits">
              <span>5%</span>
              <span>20%</span>
            </div>
            <div className="quick-options-row no-print">
              <button className="quick-option-btn" onClick={() => setRate(7.5)}>7.5%</button>
              <button className="quick-option-btn" onClick={() => setRate(8.5)}>8.5%</button>
              <button className="quick-option-btn" onClick={() => setRate(10.5)}>10.5%</button>
              <button className="quick-option-btn" onClick={() => setRate(12.0)}>12%</button>
            </div>
          </div>

          {/* Loan Tenure */}
          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Tenure (Years)</span>
              <NumericInput
                value={tenure}
                onChange={setTenure}
                min={1}
                max={40}
                step={1}
                suffix=" Yr"
                ariaLabel="Tenure in Years"
              />
            </div>
            <div className="slider-control-row">
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="slider-input"
              />
            </div>
            <div className="slider-limits">
              <span>1 Year</span>
              <span>30 Years</span>
            </div>
            <div className="quick-options-row no-print">
              <button className="quick-option-btn" onClick={() => setTenure(5)}>5 Yr</button>
              <button className="quick-option-btn" onClick={() => setTenure(10)}>10 Yr</button>
              <button className="quick-option-btn" onClick={() => setTenure(15)}>15 Yr</button>
              <button className="quick-option-btn" onClick={() => setTenure(20)}>20 Yr</button>
              <button className="quick-option-btn" onClick={() => setTenure(30)}>30 Yr</button>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="results-panel">
          <div className="output-summary-card">
            <div className="summary-card-title">Monthly Home Loan EMI</div>
            <div className="summary-card-value">{formatINR(results.emi)}</div>
            
            <div className="summary-card-grid">
              <div className="summary-card-item">
                <span className="summary-card-item-label">Principal Amount</span>
                <span className="summary-card-item-value">{formatINR(amount)}</span>
              </div>
              <div className="summary-card-item">
                <span className="summary-card-item-label">Total Interest</span>
                <span className="summary-card-item-value">{formatINR(results.totalInterest)}</span>
              </div>
            </div>

            <div className="summary-card-grid" style={{ marginTop: '12px', borderTop: '1px dashed rgba(255,255,255,0.2)' }}>
              <div className="summary-card-item" style={{ gridColumn: 'span 2' }}>
                <span className="summary-card-item-label">Total Amount Payable</span>
                <span className="summary-card-item-value">{formatINR(results.totalPayment)}</span>
              </div>
            </div>
          </div>

          <div className="output-chart-card">
            <span className="chart-title">Breakup of Total Payment</span>
            <div className="chart-wrapper">
              <Doughnut data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* SEO Rich Text Section */}
      <section className="seo-rich-content-section" id="faq-section">
        <h2>About EMI Calculator</h2>
        <p>
          Equated Monthly Installment (EMI) is the monthly amount payable to the bank or any other financial institution until the loan amount is fully paid off. It consists of the interest on loan as well as part of the principal amount to be repaid. The interest component constitutes the major portion of the EMI in the initial years, but gradually, the principal component increases.
        </p>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px', marginBottom: '20px' }}>
          *Note: To verify your estimates, you can compare results with the official <a href="https://sbi.bank.in/web/student-platform/emi-calculator" target="_blank" rel="noopener noreferrer">SBI EMI Calculator</a> or check direct rates on the <a href="https://www.hdfc.bank.in/personal-loan/emi-calculator" target="_blank" rel="noopener noreferrer">HDFC Loan EMI Calculator</a>.
        </p>

        <h3>Mathematical Formula for EMI Calculation</h3>
        <p>The standard mathematical formula to calculate EMI is:</p>
        <div className="formula-block">
          EMI = [P x R x (1+R)^N] / [(1+R)^N - 1]
        </div>
        <p>Where:</p>
        <ul style={{ paddingLeft: '20px', fontSize: '14px', color: 'var(--text-main)' }}>
          <li><strong>P</strong> represents the Principal Loan Amount.</li>
          <li><strong>R</strong> represents the monthly interest rate (Annual Rate / 12 / 100).</li>
          <li><strong>N</strong> represents the number of monthly installments (Tenure in Years x 12).</li>
        </ul>

        <h3>Frequently Asked Questions (FAQs)</h3>
        <div className="faq-list">
          <div className="faq-item">
            <h4 className="faq-question">1. How does tenure impact EMI and total interest?</h4>
            <p className="faq-answer">
              A longer tenure decreases your monthly EMI, making it easier to manage on a monthly basis. However, a longer tenure increases the interest accrued, significantly driving up the overall cost of the loan.
            </p>
          </div>
          <div className="faq-item">
            <h4 className="faq-question">2. Can I prepay my loan to reduce interest?</h4>
            <p className="faq-answer">
              Yes, in India, most floating-rate home loans do not charge prepayment penalties. Making partial prepayments directly reduces the principal balance, which reduces the loan tenure or monthly EMI, saving you substantial interest.
            </p>
          </div>
          <div className="faq-item">
            <h4 className="faq-question">3. What is the difference between flat interest rate and reducing balance rate?</h4>
            <p className="faq-answer">
              A flat rate calculates interest on the initial loan amount for the entire tenure. A reducing balance rate calculates interest on the outstanding principal balance, which decreases monthly as you pay off the principal. The reducing balance method is standard in Indian retail loans.
            </p>
          </div>
          <div className="faq-item">
            <h4 className="faq-question">4. Does this tool work for a reducing balance personal loan?</h4>
            <p className="faq-answer">
              Yes! Whether it is a home loan, car loan, or a <strong>reducing balance personal loan</strong>, our EMI calculation engine is built entirely on the reducing balance methodology, which is the exact standard used by all Indian banks and financial institutions.
            </p>
          </div>
        </div>
      </section>

      {/* Leading Indian Banks Home Loan EMI Hubs */}
      <section style={{ marginTop: '36px', padding: '24px', background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--primary-color)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Building2 size={18} color="var(--brand-navy)" />
            Bank-Wise Home Loan EMI Calculators (2026)
          </h3>
          <a
            href="/home-loan-emi/"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/home-loan-emi/');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            style={{ fontSize: '12px', fontWeight: '700', color: 'var(--brand-blue)', textDecoration: 'none' }}
          >
            Compare All Banks →
          </a>
        </div>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
          Compare exact benchmark repo-linked interest rates (EBLR/RLLR), processing charges, and overdraft schemes across India’s top mortgage lenders.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {[
            { id: 'sbi', name: 'SBI (8.40% - 9.15%)' },
            { id: 'hdfc-bank', name: 'HDFC Bank (8.50% - 9.25%)' },
            { id: 'icici-bank', name: 'ICICI Bank (8.55% - 9.30%)' },
            { id: 'axis-bank', name: 'Axis Bank (8.60% - 9.35%)' },
            { id: 'bank-of-baroda', name: 'Bank of Baroda (8.40% - 9.10%)' },
            { id: 'kotak-mahindra', name: 'Kotak Bank (8.50% - 9.20%)' },
            { id: 'punjab-national-bank', name: 'PNB (8.45% - 9.20%)' },
            { id: 'lic-housing-finance', name: 'LIC HFL (8.50% - 9.40%)' }
          ].map(b => (
            <a
              key={b.id}
              href={`/home-loan-emi/${b.id}/`}
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState({}, '', `/home-loan-emi/${b.id}/`);
                window.dispatchEvent(new PopStateEvent('popstate'));
              }}
              style={{
                fontSize: '12px',
                fontWeight: '600',
                color: 'var(--brand-navy)',
                background: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              🏦 {b.name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
