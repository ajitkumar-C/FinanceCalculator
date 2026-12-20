import React, { useState, useMemo, useEffect } from 'react';
import { 
  ArrowLeft, Search, Clock, ArrowRight, BookOpen, 
  TrendingUp, Percent, Building2, Sunset, FileText, ChevronRight, Sparkles 
} from 'lucide-react';
import { parseRouteFromUrl, getCleanPath } from '../../utils/routes';
import { baseArticles } from '../../data/baseArticles';

export default function Blogs({ 
  setActiveCalculator, 
  activeCategory = 'all', 
  setActiveCategory,
  articleParam = null,
  setArticleParam
}) {
  const [selectedArticleId, setSelectedArticleId] = useState(() => {
    if (articleParam) return articleParam;
    const route = parseRouteFromUrl(window.location.pathname, window.location.search);
    return route.articleParam || null;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(() => {
    const route = parseRouteFromUrl(window.location.pathname, window.location.search);
    return route.activeCategory || (activeCategory !== 'all' ? activeCategory : 'all');
  });

  const [extraArticles, setExtraArticles] = useState([]);
  const [suitesLoaded, setSuitesLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      import('./trendingPostsSuitePart1'),
      import('./trendingPostsSuitePart2'),
      import('./strategicFinancePosts'),
      import('./topTrendingPostsPart1'),
      import('./topTrendingPostsPart2'),
      import('./featuredFinanceArticles'),
      import('./latestTrendingPosts'),
      import('./newTrendingArticles')
    ]).then(([s1, s2, strat, t1, t2, feat, lat, newer]) => {
      if (!mounted) return;
      setExtraArticles([
        ...(s1.trendingPostsSuitePart1 || []),
        ...(s2.trendingPostsSuitePart2 || []),
        ...(strat.strategicFinancePosts || []),
        ...(t1.topTrendingPostsPart1 || []),
        ...(t2.topTrendingPostsPart2 || []),
        ...(feat.featuredFinanceArticles || []),
        ...(lat.latestTrendingPosts || []),
        ...(newer.newTrendingArticles || [])
      ]);
      setSuitesLoaded(true);
    });
    return () => { mounted = false; };
  }, []);

  const articles = useMemo(() => [
    ...extraArticles,
    ...baseArticles
  ], [extraArticles]);

  const categoryMeta = {
    all: {
      title: 'RupeeBuddy Financial Guides',
      subtitle: 'Deep dives, comparisons, and wealth strategies to help you make sound financial calculations.',
      icon: '📚',
      badge: 'All Topics',
      colorClass: 'all'
    },
    investment: {
      title: 'Investment Guides & Strategies',
      subtitle: 'Master stock market algorithms, SIP mutual fund compounding, sovereign gold bonds, and portfolio wealth creation.',
      icon: '📈',
      badge: 'Wealth & Equity',
      colorClass: 'investment'
    },
    loans: {
      title: 'Loan & Debt Management Guides',
      subtitle: 'Save lakhs on home loans, understand bank FOIR borrowing limits, evaluate prepayments, and raise your CIBIL score.',
      icon: '💳',
      badge: 'Borrowing & EMIs',
      colorClass: 'loans'
    },
    realestate: {
      title: 'Real Estate & Property Guides',
      subtitle: 'State-wise stamp duty rates, Budget 2024 capital gains rules, RERA project compliance, and rental agreements.',
      icon: '🏡',
      badge: 'Property & Housing',
      colorClass: 'realestate'
    },
    retirement: {
      title: 'Retirement & Pension Guides',
      subtitle: 'Optimize National Pension Scheme (NPS), EPF provident fund rules, PPF compounding, and the Unified Pension Scheme (UPS).',
      icon: '🏖️',
      badge: 'Pensions & Corpus',
      colorClass: 'retirement'
    },
    tax: {
      title: 'Tax Slabs & Exemption Guides',
      subtitle: 'Union Budget tax slabs, Old vs New tax regime comparison, Standard Deductions, and Section 80C exemptions.',
      icon: '⚖️',
      badge: 'Taxation & Slabs',
      colorClass: 'tax'
    }
  };

  const categoriesList = [
    { id: 'all', label: 'All Guides', icon: '📚' },
    { id: 'investment', label: 'Investment', icon: '📈' },
    { id: 'loans', label: 'Loans & EMI', icon: '💳' },
    { id: 'realestate', label: 'Real Estate', icon: '🏡' },
    { id: 'retirement', label: 'Retirement', icon: '🏖️' },
    { id: 'tax', label: 'Tax & Budget', icon: '⚖️' }
  ];

  const categoryCounts = useMemo(() => {
    const counts = { all: articles.length };
    articles.forEach(a => {
      counts[a.category] = (counts[a.category] || 0) + 1;
    });
    return counts;
  }, [articles]);

  // Sync category if activeCategory prop changes from header/sidebar
  useEffect(() => {
    if (activeCategory && activeCategory !== selectedCategory) {
      setSelectedCategory(activeCategory);
      setSelectedArticleId(null);
      setSearchTerm('');
    }
  }, [activeCategory]);

  // Sync article if articleParam prop changes from router
  useEffect(() => {
    if (articleParam !== selectedArticleId) {
      setSelectedArticleId(articleParam);
    }
  }, [articleParam]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePop = () => {
      const route = parseRouteFromUrl(window.location.pathname, window.location.search);
      setSelectedArticleId(route.articleParam || null);
      const cat = route.activeCategory || 'all';
      setSelectedCategory(cat);
      if (setActiveCategory) {
        setActiveCategory(cat);
      }
      if (setArticleParam) {
        setArticleParam(route.articleParam || null);
      }
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, [setActiveCategory, setArticleParam]);

  const handleCategoryChange = (newCat) => {
    setSelectedCategory(newCat);
    if (setActiveCategory) {
      setActiveCategory(newCat);
    }
    setSelectedArticleId(null);
    if (setArticleParam) {
      setArticleParam(null);
    }
    setSearchTerm('');
    const cleanUrl = newCat && newCat !== 'all' ? `/guides/${newCat}/` : '/guides/';
    window.history.pushState({}, '', cleanUrl);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const filteredArticles = useMemo(() => {
    return articles.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            article.snippet.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, articles]);

  const activeArticle = useMemo(() => {
    if (!selectedArticleId) return null;
    return articles.find(art => art.id === selectedArticleId);
  }, [selectedArticleId, articles]);

  const handleSelectArticle = (id) => {
    setSelectedArticleId(id);
    if (setArticleParam) {
      setArticleParam(id);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const mainLayout = document.querySelector('.main-content-layout');
    if (mainLayout) {
      mainLayout.scrollTop = 0;
    }
    const cleanUrl = id ? `/guides/${id}/` : (selectedCategory && selectedCategory !== 'all' ? `/guides/${selectedCategory}/` : '/guides/');
    window.history.pushState({}, '', cleanUrl);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const mainLayout = document.querySelector('.main-content-layout');
    if (mainLayout) {
      mainLayout.scrollTop = 0;
    }

    const params = new URLSearchParams(window.location.search);
    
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

    // Remove existing breadcrumb & article schemas if any
    const existingBreadcrumb = document.getElementById("breadcrumb-schema");
    if (existingBreadcrumb) existingBreadcrumb.remove();
    const existingArticleSchema = document.getElementById("article-schema");
    if (existingArticleSchema) existingArticleSchema.remove();

    if (selectedArticleId) {
      const article = articles.find(a => a.id === selectedArticleId);
      if (article) {
        // Page Title & Meta Desc
        document.title = `${article.title} | RupeeBuddy.in`;
        
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
          metaDesc = document.createElement('meta');
          metaDesc.name = "description";
          document.head.appendChild(metaDesc);
        }
        metaDesc.content = article.snippet;

        // Meta Keywords
        let metaKeywords = document.querySelector('meta[name="keywords"]');
        if (!metaKeywords) {
          metaKeywords = document.createElement('meta');
          metaKeywords.name = "keywords";
          document.head.appendChild(metaKeywords);
        }
        metaKeywords.content = `${article.category}, finance guide, ${article.title.toLowerCase()}`;

        // Canonical URL
        const articleCanonical = `https://rupeebuddy.in/guides/${article.id}/`;
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
          canonical = document.createElement('link');
          canonical.rel = "canonical";
          document.head.appendChild(canonical);
        }
        canonical.href = articleCanonical;

        // Open Graph Meta
        setMetaTag('og:title', `${article.title} | RupeeBuddy.in`, true);
        setMetaTag('og:description', article.snippet, true);
        setMetaTag('og:url', articleCanonical, true);
        setMetaTag('og:image', 'https://rupeebuddy.in/favicon.svg', true);

        // Breadcrumb Schema
        const breadcrumbData = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rupeebuddy.in/" },
            { "@type": "ListItem", "position": 2, "name": "Financial Guides", "item": "https://rupeebuddy.in/guides/" },
            { "@type": "ListItem", "position": 3, "name": categoryMeta[article.category]?.title || article.category, "item": `https://rupeebuddy.in/guides/${article.category}/` },
            { "@type": "ListItem", "position": 4, "name": article.title, "item": articleCanonical }
          ]
        };
        const breadcrumbScript = document.createElement("script");
        breadcrumbScript.type = "application/ld+json";
        breadcrumbScript.id = "breadcrumb-schema";
        breadcrumbScript.text = JSON.stringify(breadcrumbData, null, 2);
        document.head.appendChild(breadcrumbScript);

        // BlogPosting Schema
        const articleSchemaData = {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": article.title,
          "description": article.snippet,
          "image": ["https://rupeebuddy.in/favicon.svg"],
          "datePublished": "2026-08-12T00:00:00Z",
          "author": {
            "@type": "Organization",
            "name": "RupeeBuddy Financial Review Panel",
            "url": "https://rupeebuddy.in/editorial-policy/"
          },
          "publisher": {
            "@type": "Organization",
            "name": "RupeeBuddy",
            "logo": {
              "@type": "ImageObject",
              "url": "https://rupeebuddy.in/favicon.svg"
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": articleCanonical
          }
        };
        const articleScript = document.createElement("script");
        articleScript.type = "application/ld+json";
        articleScript.id = "article-schema";
        articleScript.text = JSON.stringify(articleSchemaData, null, 2);
        document.head.appendChild(articleScript);
      }
    } else {
      const currentMeta = categoryMeta[selectedCategory] || categoryMeta.all;
      const count = categoryCounts[selectedCategory] || articles.length;
      
      // Page Title & Meta Desc
      document.title = `${currentMeta.title} (${count} Guides) | RupeeBuddy.in`;
      
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = "description";
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = `${currentMeta.subtitle} Browse ${count} comprehensive guides on RupeeBuddy.in.`;

      // Meta Keywords
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = "keywords";
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.content = `${selectedCategory} guides, finance guides, personal finance india, wealth strategies`;

      // Canonical URL
      const categoryCanonical = selectedCategory === 'all'
        ? "https://rupeebuddy.in/guides/"
        : `https://rupeebuddy.in/guides/${selectedCategory}/`;
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = categoryCanonical;

      // Open Graph Meta
      setMetaTag('og:title', `${currentMeta.title} | RupeeBuddy.in`, true);
      setMetaTag('og:description', currentMeta.subtitle, true);
      setMetaTag('og:url', categoryCanonical, true);
      setMetaTag('og:image', 'https://rupeebuddy.in/favicon.svg', true);

      // Breadcrumb Schema
      const itemList = [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rupeebuddy.in/" },
        { "@type": "ListItem", "position": 2, "name": "Financial Guides", "item": "https://rupeebuddy.in/guides/" }
      ];
      if (selectedCategory !== 'all') {
        itemList.push({
          "@type": "ListItem",
          "position": 3,
          "name": currentMeta.title,
          "item": categoryCanonical
        });
      }
      const breadcrumbData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": itemList
      };
      const breadcrumbScript = document.createElement("script");
      breadcrumbScript.type = "application/ld+json";
      breadcrumbScript.id = "breadcrumb-schema";
      breadcrumbScript.text = JSON.stringify(breadcrumbData, null, 2);
      document.head.appendChild(breadcrumbScript);
    }
  }, [selectedArticleId, selectedCategory, articles]);

  return (
    <div className="blogs-wrapper">
      {selectedArticleId && !activeArticle && !suitesLoaded ? (
        <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-muted)', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
          Loading financial guide...
        </div>
      ) : activeArticle ? (
        /* Detailed Article Reader */
        <div className="article-reader-container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
            <button 
              className="article-back-btn" 
              onClick={() => handleSelectArticle(null)}
              style={{ margin: 0, padding: '6px 14px', background: '#f1f5f9', borderRadius: '6px' }}
            >
              <ArrowLeft size={16} /> Back to {categoryMeta[activeArticle.category]?.title || 'Guides'}
            </button>
            
            {/* Breadcrumbs Navigation */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)' }}>
              <a 
                href="/" 
                onClick={(e) => { e.preventDefault(); setActiveCalculator('home'); }} 
                style={{ color: 'var(--brand-navy)', textDecoration: 'none', fontWeight: '500' }}
              >
                Home
              </a>
              <ChevronRight size={13} style={{ opacity: 0.6 }} />
              <a 
                href="/guides/" 
                onClick={(e) => { e.preventDefault(); handleCategoryChange('all'); }} 
                style={{ color: 'var(--brand-navy)', textDecoration: 'none', fontWeight: '500' }}
              >
                Guides
              </a>
              <ChevronRight size={13} style={{ opacity: 0.6 }} />
              <a 
                href={`/guides/${activeArticle.category}/`} 
                onClick={(e) => { e.preventDefault(); handleCategoryChange(activeArticle.category); }} 
                style={{ color: 'var(--brand-navy)', textDecoration: 'none', fontWeight: '600', textTransform: 'capitalize' }}
              >
                {activeArticle.category}
              </a>
            </div>
          </div>
          
          <div className="article-meta-header">
            <span className={`guide-category-badge ${activeArticle.category}`}>
              {activeArticle.category}
            </span>
            <h1 className="article-title">{activeArticle.title}</h1>
            <div className="article-reading-info">
              <span>📅 {activeArticle.date}</span>
              <span><Clock size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} /> {activeArticle.readTime}</span>
              <span className="article-author-info">✍️ RupeeBuddy Editorial Team</span>
              <span className="article-verification-info">✓ Verified Against Statutory Circulars &amp; Formulas</span>
            </div>
          </div>

          {activeArticle.imgUrl && (
            <img 
              src={activeArticle.imgUrl} 
              alt={activeArticle.title} 
              className="article-featured-image"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
              style={{
                width: '100%',
                maxHeight: '380px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-md)',
                marginBottom: '28px',
                border: '1px solid var(--border-color)'
              }}
            />
          )}

          <div className="article-content">
            {activeArticle.content}
          </div>

          {/* Action CTA Block */}
          <div className="article-cta-box">
            <div className="article-cta-text">
              <h4>Ready to put this math to work?</h4>
              <p>Launch the corresponding calculator and run your own personalized simulations instantly.</p>
            </div>
            <a 
              href={getCleanPath({ calc: activeArticle.targetCalc })}
              className="article-cta-btn"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              onClick={(e) => {
                e.preventDefault();
                setActiveCalculator(activeArticle.targetCalc);
              }}
            >
              {activeArticle.ctaText} <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '4px' }} />
            </a>
          </div>

          {/* Related Articles Section */}
          {(() => {
            const related = articles
              .filter(a => a.id !== activeArticle.id && a.category === activeArticle.category)
              .slice(0, 3);
            const others = articles
              .filter(a => a.id !== activeArticle.id && a.category !== activeArticle.category)
              .slice(0, 3 - related.length);
            const relatedArticles = [...related, ...others].slice(0, 3);
            if (relatedArticles.length === 0) return null;
            return (
              <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>
                    📚 More in {categoryMeta[activeArticle.category]?.title || 'This Category'}
                  </h3>
                  <button 
                    onClick={() => handleCategoryChange(activeArticle.category)}
                    style={{ background: 'none', border: 'none', color: 'var(--brand-navy)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    View all {categoryCounts[activeArticle.category]} articles →
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                  {relatedArticles.map(rel => (
                    <a
                      key={rel.id}
                      href={`/guides/${rel.id}/`}
                      onClick={(e) => { e.preventDefault(); handleSelectArticle(rel.id); }}
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      <div style={{
                        background: 'var(--bg-card, #fff)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        transition: 'box-shadow 0.2s, transform 0.2s',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                        onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                        onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
                      >
                        {rel.imgUrl && (
                          <img
                            src={rel.imgUrl}
                            alt={rel.title}
                            style={{ width: '100%', height: '140px', objectFit: 'cover' }}
                          />
                        )}
                        <div style={{ padding: '14px', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <span className={`guide-category-badge ${rel.category}`} style={{ alignSelf: 'flex-start', fontSize: '11px' }}>
                            {rel.category}
                          </span>
                          <p style={{ fontWeight: '600', fontSize: '14px', lineHeight: '1.4', color: 'var(--text-primary)', margin: 0 }}>
                            {rel.title}
                          </p>
                          <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0, flexGrow: 1 }}>
                            {rel.snippet.length > 100 ? rel.snippet.slice(0, 100) + '…' : rel.snippet}
                          </p>
                          <span style={{ fontSize: '13px', color: 'var(--primary, #2563eb)', fontWeight: '600', marginTop: '4px' }}>
                            Read Article →
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })()}

        </div>

      ) : (
        /* Dedicated Category View / Guides Dashboard */
        <div className="guides-container">
          {/* Category Hero Card */}
          <div className={`category-hero-card ${selectedCategory}`}>
            <div className="category-breadcrumbs">
              <a href="/" onClick={(e) => { e.preventDefault(); setActiveCalculator('home'); }}>
                Home
              </a>
              <span>/</span>
              <a href="/guides/" onClick={(e) => { e.preventDefault(); handleCategoryChange('all'); }}>
                Financial Guides
              </a>
              {selectedCategory !== 'all' && (
                <>
                  <span>/</span>
                  <span style={{ color: '#ffffff', fontWeight: '700', textTransform: 'capitalize' }}>
                    {selectedCategory}
                  </span>
                </>
              )}
            </div>

            <div className="category-hero-main">
              <div className="category-hero-title-group">
                <h1>
                  <span>{categoryMeta[selectedCategory]?.icon}</span>
                  <span>{categoryMeta[selectedCategory]?.title}</span>
                </h1>
                <p>{categoryMeta[selectedCategory]?.subtitle}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                <span className="category-hero-badge">
                  {categoryMeta[selectedCategory]?.badge} • {filteredArticles.length} {filteredArticles.length === 1 ? 'Article' : 'Articles'}
                </span>
                {selectedCategory !== 'all' && (
                  <button
                    onClick={() => handleCategoryChange('all')}
                    style={{
                      background: 'rgba(255,255,255,0.18)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      color: '#ffffff',
                      padding: '4px 12px',
                      borderRadius: '16px',
                      fontSize: '11px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    View All {articles.length} Guides →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category Navigation Tabs */}
          <div className="category-nav-tabs">
            {categoriesList.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`category-tab-btn ${isSelected ? 'active' : ''}`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                  <span className="category-tab-count">
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* In-Category Search & Counter Bar */}
          <div className="guides-header-row" style={{ marginTop: '0', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '12px' }}>
              <div className="search-input-wrapper" style={{ flexGrow: 1, maxWidth: '440px' }}>
                <Search size={18} className="search-icon" />
                <input 
                  type="text" 
                  placeholder={selectedCategory === 'all' ? `Search all ${articles.length} guides...` : `Search in ${categoryMeta[selectedCategory]?.title}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-field"
                />
              </div>

              <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
                Showing <strong>{filteredArticles.length}</strong> {selectedCategory === 'all' ? 'total guides' : `${selectedCategory} guides`}
              </div>
            </div>
          </div>

          {/* Guides Cards Grid - ONLY shows posts in active category */}
          <div className="guides-grid">
            {filteredArticles.map((article) => (
              <a 
                key={article.id} 
                href={`/guides/${article.id}/`}
                className="guide-summary-card"
                style={{ textDecoration: 'none', color: 'inherit' }}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectArticle(article.id);
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className={`guide-category-badge ${article.category}`}>
                    {article.category}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    ⏱️ {article.readTime}
                  </span>
                </div>
                <h3 className="guide-card-title">{article.title}</h3>
                <p className="guide-card-snippet">{article.snippet}</p>
                <div className="guide-card-footer">
                  <span>📅 {article.date}</span>
                  <span className="guide-read-more">
                    Read Article →
                  </span>
                </div>
              </a>
            ))}

            {filteredArticles.length === 0 && (
              <div style={{ 
                textAlign: 'center', 
                gridColumn: '1 / -1', 
                padding: '48px 24px', 
                color: 'var(--text-muted)',
                backgroundColor: 'white',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)'
              }}>
                <BookOpen size={44} style={{ opacity: 0.3, marginBottom: '12px' }} />
                <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '6px' }}>
                  No guides found matching your search.
                </p>
                <p style={{ fontSize: '13px', marginBottom: '16px' }}>
                  Try a different keyword or reset your search.
                </p>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    style={{
                      padding: '8px 16px',
                      background: 'var(--brand-navy)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
