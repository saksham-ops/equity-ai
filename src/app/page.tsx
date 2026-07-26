'use client';

import React, { useState } from 'react';
import { ResearchReport, StockData, MacroData, SearchResult } from '@/lib/types';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import ReportDashboard from '@/components/ReportDashboard';

type AnalysisStage = 'idle' | 'searching' | 'fetching-data' | 'fetching-macro' | 'analyzing' | 'complete' | 'error';

const QUICK_STOCKS: SearchResult[] = [
  { symbol: 'RELIANCE.NS', name: 'Reliance Industries', exchange: 'NSE', type: 'EQUITY' },
  { symbol: 'TCS.NS', name: 'Tata Consultancy Services', exchange: 'NSE', type: 'EQUITY' },
  { symbol: 'INFY.NS', name: 'Infosys Ltd', exchange: 'NSE', type: 'EQUITY' },
  { symbol: 'HDFCBANK.NS', name: 'HDFC Bank Ltd', exchange: 'NSE', type: 'EQUITY' },
  { symbol: 'TATAMOTORS.NS', name: 'Tata Motors Ltd', exchange: 'NSE', type: 'EQUITY' }
];

export default function Page() {
  const [stage, setStage] = useState<AnalysisStage>('idle');
  const [selectedStock, setSelectedStock] = useState<SearchResult | null>(null);
  
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [macroData, setMacroData] = useState<MacroData | null>(null);
  const [report, setReport] = useState<ResearchReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStockSelect = async (stock: SearchResult) => {
    setSelectedStock(stock);
    setStage('fetching-data');
    setError(null);
    
    try {
      // 1. Fetch Stock Data
      const stockRes = await fetch(`/api/stock-data?symbol=${encodeURIComponent(stock.symbol)}`);
      if (!stockRes.ok) {
        const errData = await stockRes.json().catch(() => ({}));
        throw new Error(errData.details || errData.error || 'Failed to fetch stock data from exchange');
      }
      const sData = await stockRes.json();
      setStockData(sData);
      
      // 2. Fetch Macro Data
      setStage('fetching-macro');
      const macroRes = await fetch('/api/macro');
      if (!macroRes.ok) {
        const errData = await macroRes.json().catch(() => ({}));
        throw new Error(errData.details || errData.error || 'Failed to fetch macroeconomic indicators');
      }
      const mData = await macroRes.json();
      setMacroData(mData);
      
      // 3. Analyze via Server AI Engine
      setStage('analyzing');
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ stockData: sData, macroData: mData })
      });
      
      if (!analyzeRes.ok) {
        const errData = await analyzeRes.json().catch(() => ({}));
        throw new Error(errData.details || errData.error || 'AI analysis request failed');
      }
      
      const reportData = await analyzeRes.json();
      setReport(reportData);
      
      // 4. Complete
      setStage('complete');
      
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during research generation');
      setStage('error');
    }
  };

  const resetFlow = () => {
    setStage('idle');
    setSelectedStock(null);
    setStockData(null);
    setMacroData(null);
    setReport(null);
    setError(null);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0b0f19', color: '#f8fafc' }}>
      <Header onReset={resetFlow} isReportActive={stage === 'complete'} />

      <main className="main-container" style={{ padding: '2.5rem 1.5rem', maxWidth: '1440px', margin: '0 auto' }}>
        {stage === 'idle' && (
          <div className="hero-section" style={{ textAlign: 'center', marginTop: '1.5rem', marginBottom: '3rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '5px 14px',
              borderRadius: '20px',
              background: 'rgba(37, 99, 235, 0.12)',
              border: '1px solid rgba(37, 99, 235, 0.3)',
              color: '#38bdf8',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              marginBottom: '1.25rem'
            }}>
              INSTITUTIONAL QUANT & AI RESEARCH ENGINE
            </div>

            <h1 className="hero-title" style={{ 
              fontSize: '3.2rem', 
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: '1rem', 
              letterSpacing: '-0.03em',
              color: '#f8fafc'
            }}>
              Automated Equity Research Reports <br />
              <span style={{ 
                color: '#38bdf8', 
                fontWeight: 700 
              }}>
                Powered by Groq Quant Engine
              </span>
            </h1>

            <p className="hero-subtitle" style={{ 
              fontSize: '1.1rem', 
              color: '#94a3b8', 
              maxWidth: '680px', 
              margin: '0 auto 2.25rem auto',
              lineHeight: 1.6 
            }}>
              Generate publication-grade equity research covering Fundamental Ratios, DCF Valuation, Porter's 5 Forces, Technical Charting, and Risk Assessment.
            </p>
            
            <div className="search-wrapper" style={{ maxWidth: '640px', margin: '0 auto', marginBottom: '1.5rem' }}>
              <SearchBar onSelect={handleStockSelect} />
            </div>

            {/* Quick stock chips */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
              <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginRight: '0.5rem' }}>
                WATCHLIST QUICK SELECT:
              </span>
              {QUICK_STOCKS.map((st) => (
                <button
                  key={st.symbol}
                  onClick={() => handleStockSelect(st)}
                  style={{
                    padding: '5px 14px',
                    borderRadius: '6px',
                    backgroundColor: '#162032',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#e2e8f0',
                    fontSize: '0.78rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#1e293b';
                    e.currentTarget.style.borderColor = '#2563eb';
                    e.currentTarget.style.color = '#38bdf8';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = '#162032';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.color = '#e2e8f0';
                  }}
                >
                  {st.symbol}
                </button>
              ))}
            </div>

            {/* Features Grid */}
            <div className="features-grid" style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
              gap: '1.25rem',
              textAlign: 'left'
            }}>
              <div className="feature-card" style={{ 
                padding: '1.5rem', 
                backgroundColor: '#162032', 
                border: '1px solid rgba(255, 255, 255, 0.08)', 
                borderRadius: '10px'
              }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(37, 99, 235, 0.15)', border: '1px solid rgba(37, 99, 235, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem', color: '#38bdf8' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.4rem' }}>7 Analysis Sections</h3>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>Multi-factor analysis spanning Macroeconomic Backdrop, Industry Forces, Company Moat, Financial Statements, DCF Valuation, and Technicals.</p>
              </div>

              <div className="feature-card" style={{ 
                padding: '1.5rem', 
                backgroundColor: '#162032', 
                border: '1px solid rgba(255, 255, 255, 0.08)', 
                borderRadius: '10px'
              }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem', color: '#10b981' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.4rem' }}>NSE & BSE Market Data</h3>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>Live market pricing, 52-week extremes, multi-period financial statements, key ratios, and historical OHLCV candlestick series.</p>
              </div>

              <div className="feature-card" style={{ 
                padding: '1.5rem', 
                backgroundColor: '#162032', 
                border: '1px solid rgba(255, 255, 255, 0.08)', 
                borderRadius: '10px'
              }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(14, 165, 233, 0.15)', border: '1px solid rgba(14, 165, 233, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem', color: '#0ea5e9' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.4rem' }}>Groq AI Quant Engine</h3>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>Institutional quantitative synthesis powered by Groq Llama 3.3 70B, delivering fair value estimates and risk scoring.</p>
              </div>

              <div className="feature-card" style={{ 
                padding: '1.5rem', 
                backgroundColor: '#162032', 
                border: '1px solid rgba(255, 255, 255, 0.08)', 
                borderRadius: '10px'
              }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem', color: '#f59e0b' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#f8fafc', marginBottom: '0.4rem' }}>PDF Research Report</h3>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>Download institutional publication-ready PDF research briefs for client presentation or portfolio documentation.</p>
              </div>
            </div>
          </div>
        )}

        {['fetching-data', 'fetching-macro', 'analyzing'].includes(stage) && (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            minHeight: '55vh',
            maxWidth: '600px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <div style={{
              position: 'relative',
              width: '64px',
              height: '64px',
              marginBottom: '2rem'
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                border: '3px solid rgba(99, 102, 241, 0.2)',
                borderTopColor: '#6366f1',
                animation: 'spin 1s linear infinite'
              }}></div>
              <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
              <div style={{
                position: 'absolute',
                inset: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem'
              }}>
                ⚡
              </div>
            </div>

            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '0.5rem' }}>
              Analyzing {selectedStock?.name || selectedStock?.symbol}
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '2.5rem' }}>
              Gathering financial data and performing multi-factor AI equity synthesis...
            </p>

            <div style={{ 
              width: '100%', 
              backgroundColor: 'rgba(26, 31, 46, 0.8)', 
              borderRadius: '12px', 
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '1.5rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div style={{ 
                  flex: 1, 
                  textAlign: 'center',
                  color: stage === 'fetching-data' ? '#818cf8' : '#64748b',
                  fontWeight: stage === 'fetching-data' ? 600 : 400,
                  fontSize: '0.85rem'
                }}>
                  1. Exchange Data
                </div>
                <div style={{ 
                  flex: 1, 
                  textAlign: 'center',
                  color: stage === 'fetching-macro' ? '#818cf8' : '#64748b',
                  fontWeight: stage === 'fetching-macro' ? 600 : 400,
                  fontSize: '0.85rem'
                }}>
                  2. Macro Economy
                </div>
                <div style={{ 
                  flex: 1, 
                  textAlign: 'center',
                  color: stage === 'analyzing' ? '#818cf8' : '#64748b',
                  fontWeight: stage === 'analyzing' ? 600 : 400,
                  fontSize: '0.85rem'
                }}>
                  3. Groq AI Analysis
                </div>
              </div>

              <div style={{ height: '6px', backgroundColor: 'rgba(255, 255, 255, 0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  backgroundColor: '#6366f1',
                  borderRadius: '3px',
                  transition: 'width 0.4s ease',
                  width: stage === 'fetching-data' ? '33%' : stage === 'fetching-macro' ? '66%' : '95%'
                }}></div>
              </div>
            </div>
          </div>
        )}

        {stage === 'complete' && report && stockData && macroData && (
          <div>
            <ReportDashboard report={report} stockData={stockData} macroData={macroData} />
          </div>
        )}

        {stage === 'error' && (
          <div style={{ 
            maxWidth: '560px', 
            margin: '4rem auto', 
            padding: '2.5rem', 
            backgroundColor: 'rgba(26, 31, 46, 0.9)', 
            borderRadius: '16px',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            textAlign: 'center' 
          }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(239, 68, 68, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto', color: '#ef4444', fontSize: '1.25rem' }}>
              ⚠️
            </div>
            <h2 style={{ color: '#f1f5f9', fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.75rem' }}>Research Generation Issue</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.75rem' }}>{error}</p>
            <button 
              onClick={resetFlow}
              style={{ 
                padding: '0.75rem 1.75rem', 
                backgroundColor: '#6366f1', 
                color: '#ffffff', 
                border: 'none', 
                borderRadius: '8px', 
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#4f46e5'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#6366f1'}
            >
              Try Another Ticker
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

