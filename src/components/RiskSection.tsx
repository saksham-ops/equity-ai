'use client';

import React from 'react';
import { ResearchReport, RiskItem } from '@/lib/types';
import { formatCurrency, formatPercent } from '@/lib/formatters';

interface RiskSectionProps {
  data: ResearchReport['sections']['riskAssessment'];
  recommendation: string;
  targetPrice: number;
  currentPrice: number;
  upside: number;
}

export default function RiskSection({ 
  data, 
  recommendation, 
  targetPrice, 
  currentPrice, 
  upside 
}: RiskSectionProps) {
  if (!data) return null;

  const isBuy = recommendation.includes('BUY');
  const isSell = recommendation.includes('SELL');

  return (
    <section className="card glass-card" style={{ 
      padding: '1.75rem', 
      backgroundColor: '#111a2e', 
      borderRadius: '14px', 
      border: '1px solid rgba(56, 189, 248, 0.15)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
    }}>
      <div className="section-header" style={{ display: 'flex', alignItems: 'center', marginBottom: '1.25rem', gap: '10px' }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          backgroundColor: 'rgba(244, 63, 94, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#f43f5e'
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
        </div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>Risk Assessment & Analyst Verdict</h2>
      </div>

      {/* Target Price & Verdict Card */}
      <div style={{ 
        backgroundColor: '#090d16', 
        padding: '1.5rem', 
        borderRadius: '12px', 
        marginBottom: '1.5rem', 
        border: `1px solid ${isBuy ? 'rgba(16, 185, 129, 0.3)' : isSell ? 'rgba(244, 63, 94, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        <span style={{ 
          padding: '6px 18px', 
          borderRadius: '24px', 
          fontSize: '1.1rem', 
          fontWeight: 800, 
          letterSpacing: '0.06em',
          backgroundColor: isBuy ? 'rgba(16, 185, 129, 0.18)' : isSell ? 'rgba(244, 63, 94, 0.18)' : 'rgba(245, 158, 11, 0.18)',
          color: isBuy ? '#10b981' : isSell ? '#f43f5e' : '#f59e0b',
          border: `1px solid ${isBuy ? 'rgba(16, 185, 129, 0.4)' : isSell ? 'rgba(244, 63, 94, 0.4)' : 'rgba(245, 158, 11, 0.4)'}`,
          marginBottom: '1.25rem'
        }}>
          ANALYST RATING: {recommendation.toUpperCase()}
        </span>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Current Price</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#f8fafc', fontFamily: "'JetBrains Mono', monospace" }}>
              {formatCurrency(currentPrice)}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>12-Month Target</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#38bdf8', fontFamily: "'JetBrains Mono', monospace" }}>
              {formatCurrency(targetPrice)}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Expected Return</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: upside >= 0 ? '#10b981' : '#f43f5e', fontFamily: "'JetBrains Mono', monospace" }}>
              {upside >= 0 ? '+' : ''}{formatPercent(upside)}
            </div>
          </div>
        </div>
      </div>

      <p style={{ color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        {data.summary}
      </p>

      {/* Key Risks */}
      {data.keyRisks && data.keyRisks.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 1rem 0', fontSize: '0.95rem', fontWeight: 700 }}>
            Identified Risk Factors & Mitigations
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {data.keyRisks.map((risk: RiskItem, index: number) => {
              const isHigh = risk.severity?.toLowerCase() === 'high';
              const isMedium = risk.severity?.toLowerCase() === 'medium';

              return (
                <div key={index} style={{ 
                  padding: '1.25rem', 
                  borderRadius: '10px', 
                  backgroundColor: '#090d16', 
                  border: '1px solid rgba(255, 255, 255, 0.08)' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', gap: '1rem' }}>
                    <h4 style={{ color: '#f8fafc', margin: 0, fontSize: '0.92rem', fontWeight: 600 }}>{risk.risk}</h4>
                    <span style={{ 
                      padding: '3px 8px', 
                      borderRadius: '4px', 
                      fontSize: '0.72rem', 
                      fontWeight: 700,
                      backgroundColor: isHigh ? 'rgba(244, 63, 94, 0.15)' : isMedium ? 'rgba(245, 158, 11, 0.15)' : 'rgba(56, 189, 248, 0.15)',
                      color: isHigh ? '#f43f5e' : isMedium ? '#f59e0b' : '#38bdf8',
                      border: `1px solid ${isHigh ? 'rgba(244, 63, 94, 0.3)' : isMedium ? 'rgba(245, 158, 11, 0.3)' : 'rgba(56, 189, 248, 0.3)'}`
                    }}>
                      {risk.severity} Severity
                    </span>
                  </div>
                  {risk.mitigation && (
                    <p style={{ margin: '0.5rem 0 0 0', color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5 }}>
                      <strong style={{ color: '#cbd5e1' }}>Mitigation Strategy: </strong>
                      {risk.mitigation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Thesis & Recommendation grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h3 style={{ color: '#38bdf8', margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: 700 }}>Investment Thesis</h3>
          <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.875rem', lineHeight: 1.6 }}>
            {data.investmentThesis || 'No detailed investment thesis available.'}
          </p>
        </div>

        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h3 style={{ color: '#10b981', margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: 700 }}>Final Analyst Summary</h3>
          <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.875rem', lineHeight: 1.6 }}>
            {data.recommendation || 'No final recommendation details provided.'}
          </p>
        </div>
      </div>
    </section>
  );
}

