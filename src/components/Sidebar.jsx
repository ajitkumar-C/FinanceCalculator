import React, { useState } from 'react';
import { 
  Percent, UserCheck, Shield, Briefcase, TrendingUp, Lock, 
  CalendarClock, HeartHandshake, Sunset, FileText, Coins, Sparkles,
  Building2, Search, X, Calculator, Home, Info, Mail, BookOpen,
  MapPin, Layers, Scale, DollarSign, Key, ShieldCheck, Flame
} from 'lucide-react';
import { getCleanPath } from '../utils/routes';

export const calculatorsList = [
  // Financial & Investment Suite
  { id: 'tax', name: 'Income Tax Calculator', desc: 'Compare Old vs New Slab Regime', icon: FileText, category: 'tax' },
  { id: 'taxarbitrage', name: 'Tax Arbitrage & Capital Gains', desc: 'Salary + Equity STCG/LTCG + Property optimizer', icon: Scale, category: 'tax' },
  { id: 'emi', name: 'EMI Calculator (Home/Car/Personal)', desc: 'Estimate loan payments instantly', icon: Percent, category: 'loan' },
  { id: 'prepay', name: 'Loan Prepayment vs SIP', desc: 'Prepay vs Mutual Fund SIP battle', icon: Flame, category: 'loan' },
  { id: 'eligibility', name: 'Loan Eligibility Calculator', desc: 'FOIR-based eligible loan checker', icon: UserCheck, category: 'loan' },
  { id: 'sip', name: 'SIP Investment Plan Calculator', desc: 'Calculate Systematic Investment returns', icon: TrendingUp, category: 'investment' },
  { id: 'ppf', name: 'PPF Calculator (Public Provident Fund)', desc: 'Calculate PPF tax-free interest', icon: Shield, category: 'investment' },
  { id: 'pf', name: 'EPF / PF Calculator (Provident Fund)', desc: 'Estimate EPF balance & interest online', icon: Briefcase, category: 'investment' },
  { id: 'mutualfund', name: 'Mutual Fund Lumpsum Calculator', desc: 'SIP & Lumpsum returns compounding', icon: Coins, category: 'investment' },
  { id: 'nps', name: 'NPS Calculator (National Pension Scheme)', desc: 'Estimate retirement pension corpus', icon: HeartHandshake, category: 'retirement' },
  { id: 'retirement', name: 'Retirement Planner & Pension Calculator', desc: 'Inflation-adjusted savings target', icon: Sunset, category: 'retirement' },
  { id: 'fd', name: 'FD Calculator (Fixed Deposit Interest)', desc: 'Calculate FD compounding returns', icon: Lock, category: 'investment' },
  { id: 'rd', name: 'RD Calculator (Recurring Deposit)', desc: 'Calculate monthly savings maturity', icon: CalendarClock, category: 'investment' },
  { id: 'compound', name: 'Compound Interest Calculator', desc: 'Daily/monthly compounding calculator', icon: Sparkles, category: 'investment' },

  // Real Estate & Property Suite
  { id: 'rentvsbuy', name: 'True Rent vs Buy Calculator', desc: 'Indian opportunity cost engine', icon: Scale, category: 'realestate' },
  { id: 'clp', name: 'Construction Linked Plan Calculator', desc: 'Slab-wise payment & Pre-EMI schedule', icon: Building2, category: 'realestate' },
  { id: 'stampduty', name: 'Stamp Duty & Registration Calculator', desc: 'State-wise stamp duty & female concession', icon: MapPin, category: 'realestate' },
  { id: 'capitalgains', name: 'Property Capital Gains Tax Calculator', desc: 'Budget 2024 (20% with CII vs 12.5% flat)', icon: DollarSign, category: 'realestate' },
  { id: 'carpetarea', name: 'Carpet Area & Land Unit Converter', desc: 'RERA Carpet area, loading % & Gaj/Guntha', icon: Layers, category: 'realestate' },
  { id: 'propertytax', name: 'Property Tax Calculator', desc: 'Municipal property tax for Mumbai, Delhi, BLR', icon: Scale, category: 'realestate' },
  { id: 'rentalyield', name: 'Rental Yield & Property ROI', desc: 'Gross/Net rental yield & 10-Yr CAGR growth', icon: TrendingUp, category: 'realestate' },
  { id: 'brokerage', name: 'Brokerage Commission & TDS/GST', desc: 'Sale/Rent broker fee with 18% GST & 5% TDS', icon: Percent, category: 'realestate' },
  { id: 'reralookup', name: 'RERA Project Lookup & Directory', desc: '20+ State RERAs & legal compliance check', icon: Shield, category: 'realestate' },
  { id: 'rentalagreement', name: 'Rental Agreement Generator', desc: 'Instant legal 11-month rent agreement draft', icon: Key, category: 'realestate' }
];

export default function Sidebar({ 
  activeCalculator, 
  setActiveCalculator, 
  activeCategory = 'all',
  setActiveCategory,
  isMobileOpen, 
  setIsMobileOpen 
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const selectGuideCategory = (catId) => {
    if (setActiveCategory) {
      setActiveCategory(catId);
    }
    selectCalculator('blogs');
  };

  const filteredCalculators = calculatorsList.filter(calc => 
    calc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    calc.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
    calc.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectCalculator = (id) => {
    setActiveCalculator(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Sidebar Container */}
      <aside className={`app-sidebar no-print ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand-wrapper">
          <a 
            href="/" 
            onClick={(e) => {
              e.preventDefault();
              selectCalculator('home');
            }}
            className="sidebar-brand"
            style={{ textDecoration: 'none', cursor: 'pointer' }}
          >
            <div className="brand-logo">
              <Calculator size={28} className="brand-icon" />
            </div>
            <div>
              <span className="brand-name">RupeeBuddy</span>
              <span className="brand-subtitle">Indian Financial Suite</span>
            </div>
          </a>
          <button 
            type="button"
            className="sidebar-close-btn no-print" 
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Search Bar */}
        <div className="sidebar-search">
          <div className="search-input-wrapper">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search calculators..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-field"
            />
            {searchTerm && (
              <button className="clear-search-btn" onClick={() => setSearchTerm('')}>
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Calculators List */}
        <nav className="sidebar-menu" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Dashboard / Home */}
          <div className="mobile-only-menu-group">
            <ul className="menu-list">
              <li className="menu-item-wrapper">
                <a 
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    selectCalculator('home');
                  }}
                  className={`menu-item-btn ${activeCalculator === 'home' ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className={`menu-icon-container ${activeCalculator === 'home' ? 'active' : ''}`}>
                    <Home size={18} />
                  </div>
                  <div className="menu-text-container">
                    <span className="menu-item-name">Home / Dashboard</span>
                    <span className="menu-item-desc">All financial calculators grid</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          {/* Calculators Group */}
          <div>
            {searchTerm ? (
              <>
                <span className="menu-group-title">SEARCH RESULTS ({filteredCalculators.length})</span>
                <ul className="menu-list">
                  {filteredCalculators.map((calc) => {
                    const IconComponent = calc.icon;
                    const isActive = activeCalculator === calc.id;
                    return (
                      <li key={calc.id} className="menu-item-wrapper">
                        <a 
                          href={getCleanPath({ calc: calc.id })}
                          onClick={(e) => {
                            e.preventDefault();
                            selectCalculator(calc.id);
                          }}
                          className={`menu-item-btn ${isActive ? 'active' : ''}`}
                          style={{ textDecoration: 'none' }}
                        >
                          <div className={`menu-icon-container ${isActive ? 'active' : ''}`}>
                            <IconComponent size={18} />
                          </div>
                          <div className="menu-text-container">
                            <span className="menu-item-name">{calc.name}</span>
                            <span className="menu-item-desc">{calc.desc}</span>
                          </div>
                        </a>
                      </li>
                    );
                  })}
                  {filteredCalculators.length === 0 && (
                    <li className="no-results-msg">No calculators found</li>
                  )}
                </ul>
              </>
            ) : (
              <>
                {/* 1. Real Estate Group */}
                <span className="menu-group-title" style={{ marginTop: '8px' }}>🏡 REAL ESTATE & PROPERTY</span>
                <ul className="menu-list">
                  {calculatorsList.filter(c => c.category === 'realestate').map((calc) => {
                    const IconComponent = calc.icon;
                    const isActive = activeCalculator === calc.id;
                    return (
                      <li key={calc.id} className="menu-item-wrapper">
                        <a 
                          href={getCleanPath({ calc: calc.id })}
                          onClick={(e) => {
                            e.preventDefault();
                            selectCalculator(calc.id);
                          }}
                          className={`menu-item-btn ${isActive ? 'active' : ''}`}
                          style={{ textDecoration: 'none' }}
                        >
                          <div className={`menu-icon-container ${isActive ? 'active' : ''}`}>
                            <IconComponent size={18} />
                          </div>
                          <div className="menu-text-container">
                            <span className="menu-item-name">{calc.name}</span>
                            <span className="menu-item-desc">{calc.desc}</span>
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>

                {/* 2. Financial & Investments Group */}
                <span className="menu-group-title" style={{ marginTop: '20px' }}>📈 FINANCIAL & INVESTMENTS</span>
                <ul className="menu-list">
                  {calculatorsList.filter(c => c.category !== 'realestate').map((calc) => {
                    const IconComponent = calc.icon;
                    const isActive = activeCalculator === calc.id;
                    return (
                      <li key={calc.id} className="menu-item-wrapper">
                        <a 
                          href={getCleanPath({ calc: calc.id })}
                          onClick={(e) => {
                            e.preventDefault();
                            selectCalculator(calc.id);
                          }}
                          className={`menu-item-btn ${isActive ? 'active' : ''}`}
                          style={{ textDecoration: 'none' }}
                        >
                          <div className={`menu-icon-container ${isActive ? 'active' : ''}`}>
                            <IconComponent size={18} />
                          </div>
                          <div className="menu-text-container">
                            <span className="menu-item-name">{calc.name}</span>
                            <span className="menu-item-desc">{calc.desc}</span>
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>

          {/* Guides & Articles Group */}
          <div className="mobile-only-menu-group">
            <span className="menu-group-title">FINANCIAL GUIDES & ARTICLES</span>
            <ul className="menu-list">
              <li className="menu-item-wrapper">
                <a 
                  href="/guides/"
                  onClick={(e) => {
                    e.preventDefault();
                    selectGuideCategory('all');
                  }}
                  className={`menu-item-btn ${activeCalculator === 'blogs' && activeCategory === 'all' ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className={`menu-icon-container ${activeCalculator === 'blogs' && activeCategory === 'all' ? 'active' : ''}`}>
                    <BookOpen size={18} />
                  </div>
                  <div className="menu-text-container">
                    <span className="menu-item-name">All Guides (165+)</span>
                    <span className="menu-item-desc">Browse complete library</span>
                  </div>
                </a>
              </li>
              {[
                { id: 'investment', name: 'Investment Guides', desc: 'Mutual funds, stocks & compounding', icon: TrendingUp },
                { id: 'loans', name: 'Loan & EMI Guides', desc: 'Home loans, FOIR & CIBIL score', icon: Percent },
                { id: 'realestate', name: 'Real Estate Guides', desc: 'Stamp duty, RERA & rent laws', icon: Building2 },
                { id: 'retirement', name: 'Retirement Guides', desc: 'NPS, EPF, PPF & pensions', icon: Sunset },
                { id: 'tax', name: 'Tax & Budget Guides', desc: 'Old vs New tax slabs & 80C', icon: FileText }
              ].map(cat => {
                const CatIcon = cat.icon;
                const isCatActive = activeCalculator === 'blogs' && activeCategory === cat.id;
                return (
                  <li key={cat.id} className="menu-item-wrapper">
                    <a 
                      href={`/guides/${cat.id}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        selectGuideCategory(cat.id);
                      }}
                      className={`menu-item-btn ${isCatActive ? 'active' : ''}`}
                      style={{ textDecoration: 'none' }}
                    >
                      <div className={`menu-icon-container ${isCatActive ? 'active' : ''}`}>
                        <CatIcon size={18} />
                      </div>
                      <div className="menu-text-container">
                        <span className="menu-item-name">{cat.name}</span>
                        <span className="menu-item-desc">{cat.desc}</span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Support / Info Pages Group */}
          <div className="mobile-only-menu-group">
            <span className="menu-group-title">INFORMATION & E-E-A-T</span>
            <ul className="menu-list">
              <li className="menu-item-wrapper">
                <a 
                  href="/about-us/"
                  onClick={(e) => {
                    e.preventDefault();
                    selectCalculator('about');
                  }}
                  className={`menu-item-btn ${activeCalculator === 'about' ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className={`menu-icon-container ${activeCalculator === 'about' ? 'active' : ''}`}>
                    <Info size={18} />
                  </div>
                  <div className="menu-text-container">
                    <span className="menu-item-name">About Us</span>
                    <span className="menu-item-desc">Who we are & our mission</span>
                  </div>
                </a>
              </li>
              <li className="menu-item-wrapper">
                <a 
                  href="/editorial-policy/"
                  onClick={(e) => {
                    e.preventDefault();
                    selectCalculator('editorial');
                  }}
                  className={`menu-item-btn ${activeCalculator === 'editorial' ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className={`menu-icon-container ${activeCalculator === 'editorial' ? 'active' : ''}`}>
                    <ShieldCheck size={18} />
                  </div>
                  <div className="menu-text-container">
                    <span className="menu-item-name">Editorial Policy</span>
                    <span className="menu-item-desc">CA Review & Verification</span>
                  </div>
                </a>
              </li>
              <li className="menu-item-wrapper">
                <a 
                  href="/privacy-policy/"
                  onClick={(e) => {
                    e.preventDefault();
                    selectCalculator('privacy');
                  }}
                  className={`menu-item-btn ${activeCalculator === 'privacy' ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className={`menu-icon-container ${activeCalculator === 'privacy' ? 'active' : ''}`}>
                    <Lock size={18} />
                  </div>
                  <div className="menu-text-container">
                    <span className="menu-item-name">Privacy Policy</span>
                    <span className="menu-item-desc">Data protection disclosure</span>
                  </div>
                </a>
              </li>
              <li className="menu-item-wrapper">
                <a 
                  href="/contact-us/"
                  onClick={(e) => {
                    e.preventDefault();
                    selectCalculator('contact');
                  }}
                  className={`menu-item-btn ${activeCalculator === 'contact' ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className={`menu-icon-container ${activeCalculator === 'contact' ? 'active' : ''}`}>
                    <Mail size={18} />
                  </div>
                  <div className="menu-text-container">
                    <span className="menu-item-name">Contact Us</span>
                    <span className="menu-item-desc">Get in touch with support</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="sidebar-footer">
          <span className="version-tag">v2.0.0 (FY 2026-27 Slabs)</span>
          <span className="author-tag">Made for India 🇮🇳</span>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isMobileOpen && (
        <div className="sidebar-overlay no-print" onClick={() => setIsMobileOpen(false)}></div>
      )}
    </>
  );
}
