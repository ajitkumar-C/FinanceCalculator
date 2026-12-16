import React, { useState, useEffect } from 'react';
import { 
  Building2, MapPin, Scale, ShieldCheck, ChevronDown, 
  Share2, Copy, Check, ArrowRight, Info, CheckCircle2, FileText, ExternalLink 
} from 'lucide-react';
import { Doughnut } from 'react-chartjs-2';
import { CITIES_STAMP_DUTY, PROPERTY_PRICE_BRACKETS } from '../../data/cityStampDutyData';
import { STAMP_DUTY_RATES, calculateStampDuty } from '../../utils/formulas';
import { formatINR } from '../../utils/format';
import NumericInput from '../common/NumericInput';

export default function CityStampDutyPage({ cityId = null, onNavigate }) {
  const isCitySpecific = Boolean(cityId && CITIES_STAMP_DUTY[cityId]);
  const city = isCitySpecific ? CITIES_STAMP_DUTY[cityId] : null;

  // Interactive Calculator State
  const [propertyPrice, setPropertyPrice] = useState(10000000); // 1 Crore default
  const [gender, setGender] = useState('male'); // 'male' | 'female' | 'joint'
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Dynamic Calculation based on active city
  const activeStateKey = city ? city.stateKey : 'MAHARASHTRA';
  const calcResult = calculateStampDuty(activeStateKey, propertyPrice, gender, true);

  // Scroll to top on city change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [cityId]);

  const handleCopySummary = () => {
    if (!city) return;
    const text = `${city.name} Property Stamp Duty & Registration Summary\nProperty Value: ${formatINR(propertyPrice)}\nOwnership: ${gender.toUpperCase()}\nStamp Duty: ${formatINR(calcResult.totalStampDuty)} (${calcResult.appliedRate}% + ${city.cessRate}% cess)\nRegistration Fee: ${formatINR(calcResult.registrationFee)}\nTotal Govt Outgo: ${formatINR(calcResult.totalGovtCharges)}\nAll-Inclusive Total: ${formatINR(calcResult.totalPropertyOutgo)}\nCalculated via RupeeBuddy.in: https://rupeebuddy.in/stamp-duty/${city.id}/`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    if (!city) return;
    let text = `*${city.name} Stamp Duty & Registration Breakdown (2026)*\n`;
    text += `*Property Value:* ${formatINR(propertyPrice)}\n`;
    text += `*Ownership:* ${gender === 'female' ? 'Female (Concession)' : gender === 'joint' ? 'Joint' : 'Male'}\n\n`;
    text += `• Stamp Duty: ${formatINR(calcResult.totalStampDuty)}\n`;
    text += `• Registration Fee: ${formatINR(calcResult.registrationFee)}\n`;
    text += `• *Total Govt Charges:* ${formatINR(calcResult.totalGovtCharges)}\n`;
    text += `• *All-Inclusive Total:* ${formatINR(calcResult.totalPropertyOutgo)}\n\n`;
    text += `Calculate property registration for all Indian cities: https://rupeebuddy.in/stamp-duty/${city.id}/`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const chartData = {
    labels: ['Base Property Cost', 'Stamp Duty & Cess', 'Registration Fee'],
    datasets: [
      {
        data: [calcResult.propertyPrice, calcResult.totalStampDuty, calcResult.registrationFee],
        backgroundColor: ['#1e3a8a', '#d97706', '#10b981'],
        hoverBackgroundColor: ['#1d4ed8', '#b45309', '#059669'],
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

  // If viewing the Central State & City Matrix Hub
  if (!isCitySpecific) {
    return (
      <div className="city-stamp-duty-container" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '60px' }}>
        {/* Hub Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            <span style={{ cursor: 'pointer', color: 'var(--brand-blue)' }} onClick={() => onNavigate('home')}>Home</span>
            <span>/</span>
            <span>Real Estate Calculators</span>
            <span>/</span>
            <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>State & City Stamp Duty Matrix</span>
          </div>
          <h1 style={{ fontSize: '30px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '12px', letterSpacing: '-0.5px' }}>
            Stamp Duty & Property Registration Charges Across India (2026)
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: '1.7', maxWidth: '900px' }}>
            Comprehensive directory of property stamp duty rates, municipal cesses, female buyer concessions, and sub-registrar registration fee caps across India’s top 10 metropolitan markets and 15 major states.
          </p>
        </div>

        {/* Top 10 Metropolitan Cities Quick Navigation Grid */}
        <div style={{ marginBottom: '44px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px' }}>
            Top Metropolitan Real Estate City Hubs
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {Object.values(CITIES_STAMP_DUTY).map((c) => (
              <a
                key={c.id}
                href={`/stamp-duty/${c.id}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`stampduty-${c.id}`);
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--brand-navy)' }}>{c.name}</span>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--finance-green-dark)', background: 'var(--finance-green-light)', padding: '3px 8px', borderRadius: '12px' }}>
                    {c.state}
                  </span>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Male: <strong>{c.maleRate}%</strong> | Female: <strong style={{ color: '#047857' }}>{c.femaleRate}%</strong>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Registration: {c.registrationCap > 0 ? `Capped at ₹${(c.registrationCap/1000).toFixed(0)}k` : `${c.registrationFeeRate}% (No Cap)`}
                </div>
                <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--brand-blue)', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Calculate {c.name} Fees →
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Pan-India State Stamp Duty Comparison Table */}
        <section style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--border-color)', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '8px' }}>
            Pan-India State-Wise Stamp Duty & Registration Rates (2026)
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Statutory baseline property transfer taxes levied under respective State Stamp Acts.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--brand-navy-light)', borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>State / UT</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Male Buyer</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Female Buyer</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Joint Ownership</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Registration Fee</th>
                  <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Metro / Urban Cess</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(STAMP_DUTY_RATES).map(([key, item], idx) => (
                  <tr key={key} style={{ borderBottom: '1px solid var(--border-color)', background: idx % 2 === 0 ? 'transparent' : '#f8fafc' }}>
                    <td style={{ padding: '12px 14px', fontWeight: '600', color: 'var(--primary-color)' }}>{item.name}</td>
                    <td style={{ padding: '12px 14px', fontWeight: '700' }}>{item.male}%</td>
                    <td style={{ padding: '12px 14px', fontWeight: '700', color: item.female < item.male ? '#047857' : 'inherit' }}>
                      {item.female}% {item.female < item.male && '✨ (Rebate)'}
                    </td>
                    <td style={{ padding: '12px 14px' }}>{item.joint}%</td>
                    <td style={{ padding: '12px 14px' }}>
                      {item.regCap > 0 ? `${item.regPct}% (Max ₹${item.regCap.toLocaleString('en-IN')})` : `${item.regPct}%`}
                    </td>
                    <td style={{ padding: '12px 14px', color: item.cess > 0 ? '#b45309' : 'var(--text-muted)' }}>
                      {item.cess > 0 ? `${item.cess}% Surcharge` : 'Nil'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Educational Content & Statutory Citations */}
        <section style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border-color)', lineHeight: '1.8' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px' }}>
            Understanding Property Registration Taxes in India
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', fontSize: '13px', color: 'var(--text-muted)' }}>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--brand-navy)', marginBottom: '8px' }}>
                1. Ready Reckoner vs Circle Rates
              </h3>
              <p>
                Every state government publishes minimum reference valuations below which a property deed cannot be officially registered. Known as Circle Rates in Delhi/NCR, Ready Reckoner Rates (ASR) in Maharashtra, Guidance Value in Karnataka, and Jantri in Gujarat. Stamp duty is levied on the actual transaction price or circle rate, whichever is higher.
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--brand-navy)', marginBottom: '8px' }}>
                2. Income Tax Deductions under Section 80C
              </h3>
              <p>
                Under Section 80C of the Income Tax Act, 1961, homebuyers under the Old Tax Regime can claim up to ₹1,50,000 for stamp duty and registration charges paid during the financial year of purchase, helping recover a portion of the transaction fees.
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--brand-navy)', marginBottom: '8px' }}>
                3. Mandatory Electronic Stamping (e-Stamping)
              </h3>
              <p>
                Physical stamp papers have been completely phased out in major states. Transactions are executed through Stock Holding Corporation of India Limited (SHCIL) e-Stamping certificates or state IGR portals (Kaveri 2.0, IGRS Maharashtra, TNREGINET), preventing duplicate conveyancing.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // --- CITY-SPECIFIC PROGRAMMATIC LANDING PAGE ---
  return (
    <div className="city-stamp-duty-container" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '60px' }}>
      
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', flexWrap: 'wrap' }}>
        <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('home'); }} style={{ color: 'var(--brand-blue)', textDecoration: 'none' }}>Home</a>
        <span>/</span>
        <a href="/calculators/stamp-duty-calculator/" onClick={(e) => { e.preventDefault(); onNavigate('stampduty'); }} style={{ color: 'var(--brand-blue)', textDecoration: 'none' }}>Stamp Duty Calculator</a>
        <span>/</span>
        <a href="/stamp-duty/" onClick={(e) => { e.preventDefault(); onNavigate('stampduty-hub'); }} style={{ color: 'var(--brand-blue)', textDecoration: 'none' }}>City Matrix</a>
        <span>/</span>
        <span style={{ color: 'var(--primary-color)', fontWeight: '700' }}>{city.name}</span>
      </nav>

      {/* Hero Card */}
      <div style={{
        background: 'linear-gradient(135deg, var(--brand-navy) 0%, #1e3a8a 100%)',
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
                {city.state} Real Estate Authority
              </span>
              <span style={{ background: 'rgba(16, 185, 129, 0.3)', padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '700' }}>
                Budget 2026 Ready
              </span>
            </div>
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#ffffff', margin: '0 0 10px 0', letterSpacing: '-0.5px' }}>
              Stamp Duty & Registration Charges in {city.name} (2026)
            </h1>
            <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.85)', margin: 0, maxWidth: '780px', lineHeight: '1.6' }}>
              {city.description} Governed by <strong>{city.governingAct}</strong> under {city.authority}.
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
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Male Stamp Duty</div>
            <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px' }}>{city.maleRate}%</div>
            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>Base + Surcharges</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Female Stamp Duty</div>
            <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px', color: '#4ade80' }}>{city.femaleRate}%</div>
            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>{city.femaleRate < city.maleRate ? `${(city.maleRate - city.femaleRate).toFixed(1)}% Discount` : 'Standard Rate'}</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Joint Ownership</div>
            <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px' }}>{city.jointRate}%</div>
            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>Male + Female Co-owners</div>
          </div>
          <div>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Registration Fee</div>
            <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px' }}>
              {city.registrationCap > 0 ? `₹${(city.registrationCap / 1000).toFixed(0)}k Cap` : `${city.registrationFeeRate}%`}
            </div>
            <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>{city.registrationCap > 0 ? 'Statutory ceiling' : 'Uncapped fee'}</div>
          </div>
          {city.cessRate > 0 && (
            <div>
              <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.7)' }}>Urban / Metro Cess</div>
              <div style={{ fontSize: '20px', fontWeight: '800', marginTop: '2px', color: '#fbbf24' }}>+{city.cessRate}%</div>
              <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.75)' }}>{city.cessName.split(' ')[0]}</div>
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Interactive Live Calculator (Left) + Calculation Breakdown (Right) */}
      <div className="calculator-wrapper-grid" style={{ marginBottom: '40px' }}>
        
        {/* Left Column: Interactive Inputs */}
        <div className="calculator-panel" style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Building2 size={20} color="var(--brand-navy)" />
            Calculate {city.name} Property Outgo
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <NumericInput
              label="Property Agreement Value / Circle Rate Value"
              value={propertyPrice}
              onChange={setPropertyPrice}
              min={100000}
              max={500000000}
              step={100000}
              isCurrency={true}
              tooltip="The higher of actual agreement sale value or government circle/ready reckoner value."
            />

            <div>
              <label style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary-color)', display: 'block', marginBottom: '8px' }}>
                Primary Buyer Gender & Ownership
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  style={{
                    padding: '10px',
                    borderRadius: 'var(--radius-sm)',
                    border: gender === 'male' ? '2px solid var(--brand-navy)' : '1px solid var(--border-color)',
                    background: gender === 'male' ? 'var(--brand-navy-light)' : '#ffffff',
                    fontWeight: gender === 'male' ? '700' : '500',
                    color: gender === 'male' ? 'var(--brand-navy)' : 'var(--text-main)',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  👨 Male ({city.maleRate}%)
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  style={{
                    padding: '10px',
                    borderRadius: 'var(--radius-sm)',
                    border: gender === 'female' ? '2px solid #047857' : '1px solid var(--border-color)',
                    background: gender === 'female' ? 'var(--finance-green-light)' : '#ffffff',
                    fontWeight: gender === 'female' ? '700' : '500',
                    color: gender === 'female' ? '#047857' : 'var(--text-main)',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  👩 Female ({city.femaleRate}%)
                </button>
                <button
                  type="button"
                  onClick={() => setGender('joint')}
                  style={{
                    padding: '10px',
                    borderRadius: 'var(--radius-sm)',
                    border: gender === 'joint' ? '2px solid var(--brand-navy)' : '1px solid var(--border-color)',
                    background: gender === 'joint' ? 'var(--brand-navy-light)' : '#ffffff',
                    fontWeight: gender === 'joint' ? '700' : '500',
                    color: gender === 'joint' ? 'var(--brand-navy)' : 'var(--text-main)',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  👥 Joint ({city.jointRate}%)
                </button>
              </div>
            </div>

            {/* Statutory Female Concession Alert */}
            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '12px', lineHeight: '1.5' }}>
              <div style={{ fontWeight: '700', color: 'var(--primary-color)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Info size={14} color="var(--brand-blue)" />
                {city.name} Ownership Regulation
              </div>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                {city.femaleConcessionText}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Live Output & Cost Breakdown */}
        <div className="results-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="output-summary-card" style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '24px', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>
              Total Government Charges in {city.name}
            </span>
            <div style={{ fontSize: '32px', fontWeight: '900', color: 'var(--brand-navy)', margin: '6px 0 16px 0' }}>
              {formatINR(calcResult.totalGovtCharges)}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Base Stamp Duty:</span>
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--primary-color)' }}>
                  {formatINR(calcResult.baseStampDuty)} ({calcResult.appliedRate}%)
                </div>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Registration Fee:</span>
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--primary-color)' }}>
                  {formatINR(calcResult.registrationFee)}
                </div>
              </div>
              {calcResult.cessAmount > 0 && (
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Local Cess ({city.cessRate}%):</span>
                  <div style={{ fontSize: '15px', fontWeight: '700', color: '#b45309' }}>
                    {formatINR(calcResult.cessAmount)}
                  </div>
                </div>
              )}
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>All-Inclusive Outgo:</span>
                <div style={{ fontSize: '15px', fontWeight: '700', color: '#047857' }}>
                  {formatINR(calcResult.totalPropertyOutgo)}
                </div>
              </div>
            </div>
          </div>

          {/* Cost Allocation Doughnut Chart */}
          <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '20px', border: '1px solid var(--border-color)', height: '220px' }}>
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Pre-Calculated Ready Reckoning Table for Top Brackets */}
      <section style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--border-color)', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '8px' }}>
          {city.name} Stamp Duty Ready Reckoning Table (2026)
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
          Pre-calculated government duties, registration fees, and total acquisition outgo across popular residential price points in {city.name}.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--brand-navy-light)', borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Property Value</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Male Stamp Duty ({city.maleRate}%)</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Female Stamp Duty ({city.femaleRate}%)</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Registration Fee</th>
                <th style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--brand-navy)' }}>Female Savings</th>
              </tr>
            </thead>
            <tbody>
              {PROPERTY_PRICE_BRACKETS.map((bracket, idx) => {
                const maleDuty = Math.round((city.maleRate / 100) * bracket.value);
                const femaleDuty = Math.round((city.femaleRate / 100) * bracket.value);
                let regFee = 0;
                if (city.registrationCap > 0 && city.registrationFeeRate > 0) {
                  regFee = Math.min(city.registrationCap, Math.round((city.registrationFeeRate / 100) * bracket.value));
                } else if (city.registrationCap > 0 && city.registrationFeeRate === 0) {
                  regFee = city.registrationCap;
                } else if (city.registrationFeeRate > 0) {
                  regFee = Math.round((city.registrationFeeRate / 100) * bracket.value);
                }
                const femaleSavings = maleDuty - femaleDuty;

                return (
                  <tr key={bracket.value} style={{ borderBottom: '1px solid var(--border-color)', background: idx % 2 === 0 ? 'transparent' : '#f8fafc' }}>
                    <td style={{ padding: '12px 14px', fontWeight: '700', color: 'var(--primary-color)' }}>{bracket.label}</td>
                    <td style={{ padding: '12px 14px', fontWeight: '600' }}>{formatINR(maleDuty)}</td>
                    <td style={{ padding: '12px 14px', fontWeight: '600', color: '#047857' }}>{formatINR(femaleDuty)}</td>
                    <td style={{ padding: '12px 14px' }}>{formatINR(regFee)}</td>
                    <td style={{ padding: '12px 14px', fontWeight: '700', color: femaleSavings > 0 ? '#047857' : 'var(--text-muted)' }}>
                      {femaleSavings > 0 ? `Save ${formatINR(femaleSavings)}` : 'Nil'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Key Highlights and Statutory Authority Info */}
      <section style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', padding: '28px', border: '1px solid var(--border-color)', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '16px' }}>
          Key Statutory Guidelines for Property Buyers in {city.name}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {city.keyHighlights.map((hl, i) => (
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
          Frequently Asked Questions on {city.name} Stamp Duty
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {city.faqs.map((faq, idx) => {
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

      {/* Explore Other Top Real Estate Cities */}
      <section>
        <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '14px' }}>
          Compare Stamp Duty with Other Metropolitan Cities
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {Object.values(CITIES_STAMP_DUTY)
            .filter((c) => c.id !== city.id)
            .map((c) => (
              <a
                key={c.id}
                href={`/stamp-duty/${c.id}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`stampduty-${c.id}`);
                }}
                style={{
                  textDecoration: 'none',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--brand-navy)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <MapPin size={12} />
                Stamp Duty in {c.name}
              </a>
            ))}
        </div>
      </section>
    </div>
  );
}
