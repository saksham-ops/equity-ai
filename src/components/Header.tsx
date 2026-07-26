'use client';

import React from 'react';

interface HeaderProps {
  onReset?: () => void;
  isReportActive?: boolean;
}

export default function Header({ onReset, isReportActive }: HeaderProps) {
  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      {/* Institutional Market Ticker Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '4px 1.5rem',
        backgroundColor: '#070a11',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        fontSize: '0.72rem',
        fontFamily: "'JetBrains Mono', monospace",
        color: '#94a3b8',
        overflowX: 'auto',
        whiteSpace: 'nowrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#f8fafc' }}>NIFTY 50</span>
            <span style={{ color: '#10b981' }}>24,830.10 ▲ +0.42%</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#f8fafc' }}>SENSEX</span>
            <span style={{ color: '#10b981' }}>81,350.25 ▲ +0.38%</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#f8fafc' }}>BANK NIFTY</span>
            <span style={{ color: '#10b981' }}>52,280.40 ▲ +0.55%</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#f8fafc' }}>INDIA VIX</span>
            <span style={{ color: '#f43f5e' }}>12.45 ▼ -1.20%</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#f8fafc' }}>USD/INR</span>
            <span>83.72</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.7rem' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
          FEED: REAL-TIME NSE / BSE EXCHANGE
        </div>
      </div>

      {/* Main Terminal Header */}
      <header className="app-header" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0.85rem 1.75rem',
        background: 'rgba(11, 15, 25, 0.95)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}>
        <div 
          className="logo" 
          onClick={onReset} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            cursor: isReportActive ? 'pointer' : 'default' 
          }}
        >
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '6px',
            background: 'linear-gradient(135deg, #1d4ed8, #0284c7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(29, 78, 216, 0.3)'
          }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="20" x2="18" y2="10"></line>
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <line x1="6" y1="20" x2="6" y2="14"></line>
            </svg>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ 
                color: '#f8fafc',
                fontWeight: '800',
                fontSize: '1.25rem',
                letterSpacing: '-0.02em',
                fontFamily: "'Inter', sans-serif"
              }}>
                EQUITY<span style={{ color: '#38bdf8' }}>RESEARCH</span>
              </span>
              <span style={{
                fontSize: '0.62rem',
                fontWeight: 700,
                padding: '2px 6px',
                borderRadius: '4px',
                backgroundColor: 'rgba(2, 132, 199, 0.15)',
                border: '1px solid rgba(2, 132, 199, 0.3)',
                color: '#38bdf8',
                letterSpacing: '0.05em'
              }}>
                PRO TERMINAL
              </span>
            </div>
            <span style={{
              display: 'block',
              fontSize: '0.65rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
              color: '#64748b',
              marginTop: '1px'
            }}>
              INSTITUTIONAL QUANT & AI EQUITY ANALYTICS
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {isReportActive && (
            <button 
              onClick={onReset}
              style={{
                padding: '0.45rem 0.9rem',
                borderRadius: '6px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#f8fafc',
                fontSize: '0.8rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
            >
              ← Search Ticker
            </button>
          )}
        </div>
      </header>
    </div>
  );
}


