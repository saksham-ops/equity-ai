'use client';

import React from 'react';
import { ResearchReport } from '@/lib/types';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

interface ValuationSectionProps {
  data: ResearchReport['sections']['valuation'];
}

export default function ValuationSection({ data }: ValuationSectionProps) {
  if (!data) return null;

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
          backgroundColor: 'rgba(56, 189, 248, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#38bdf8'
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="12" cy="12" r="10"></circle>
            <circle cx="12" cy="12" r="6"></circle>
            <circle cx="12" cy="12" r="2"></circle>
          </svg>
        </div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>DCF Valuation & Peer Comparison</h2>
      </div>

      <p style={{ color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        {data.summary}
      </p>

      {/* DCF Block */}
      {data.dcf && (
        <div style={{ 
          backgroundColor: '#090d16', 
          padding: '1.25rem', 
          borderRadius: '10px', 
          marginBottom: '1.5rem', 
          border: '1px solid rgba(56, 189, 248, 0.25)' 
        }}>
          <h3 style={{ color: '#38bdf8', margin: '0 0 1rem 0', fontSize: '0.95rem', fontWeight: 700, textTransform: 'uppercase' }}>
            Discounted Cash Flow (DCF) Fair Value Model
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Intrinsic Fair Value Estimate</div>
              <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#10b981', fontFamily: "'JetBrains Mono', monospace", margin: '4px 0 10px 0' }}>
                ₹{data.dcf.fairValue}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
                <strong style={{ color: '#f8fafc' }}>Assumptions: </strong>
                {data.dcf.assumptions}
              </div>
            </div>

            <div style={{ height: '160px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: 'DCF Fair Value', value: data.dcf.fairValue }
                ]} layout="vertical" margin={{ top: 10, right: 20, left: 30, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                  <XAxis type="number" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <YAxis dataKey="name" type="category" stroke="#64748b" tick={{ fill: '#f8fafc', fontSize: 11 }} width={90} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#162032', borderColor: 'rgba(56, 189, 248, 0.3)', color: '#f8fafc' }}
                  />
                  <Bar dataKey="value" fill="#10b981" radius={[0, 4, 4, 0]} barSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Relative Valuation Table */}
      {data.relativeValuation && data.relativeValuation.length > 0 && (
        <div style={{ 
          backgroundColor: '#090d16', 
          padding: '1.25rem', 
          borderRadius: '10px', 
          marginBottom: '1.5rem', 
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflowX: 'auto'
        }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 1rem 0', fontSize: '0.95rem', fontWeight: 700 }}>
            Relative Multiple Ratios vs. Sector Average
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', textAlign: 'left', color: '#64748b' }}>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Metric</th>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Company Multiple</th>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Industry Average</th>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Verdict</th>
              </tr>
            </thead>
            <tbody>
              {data.relativeValuation.map((item, index) => {
                const isUnder = item.verdict?.toLowerCase().includes('under');
                const isOver = item.verdict?.toLowerCase().includes('over');

                return (
                  <tr key={index} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
                    <td style={{ padding: '10px 12px', color: '#f8fafc', fontWeight: 600 }}>{item.metric}</td>
                    <td style={{ padding: '10px 12px', fontFamily: "'JetBrains Mono', monospace", color: '#38bdf8', fontWeight: 600 }}>{item.company}</td>
                    <td style={{ padding: '10px 12px', color: '#94a3b8' }}>{item.industry}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{ 
                        padding: '3px 8px', 
                        borderRadius: '4px', 
                        fontSize: '0.75rem', 
                        fontWeight: 700,
                        backgroundColor: isUnder ? 'rgba(16, 185, 129, 0.15)' : isOver ? 'rgba(244, 63, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                        color: isUnder ? '#10b981' : isOver ? '#f43f5e' : '#f59e0b',
                        border: `1px solid ${isUnder ? 'rgba(16, 185, 129, 0.3)' : isOver ? 'rgba(244, 63, 94, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
                      }}>
                        {item.verdict}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Peer Comparison Table */}
      {data.peerComparison && data.peerComparison.length > 0 && (
        <div style={{ 
          backgroundColor: '#090d16', 
          padding: '1.25rem', 
          borderRadius: '10px', 
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflowX: 'auto'
        }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 1rem 0', fontSize: '0.95rem', fontWeight: 700 }}>
            Competitor Peer Comparison
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', textAlign: 'left', color: '#64748b' }}>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Peer Company</th>
                <th style={{ padding: '8px 12px', fontWeight: 600, textAlign: 'right' }}>P/E</th>
                <th style={{ padding: '8px 12px', fontWeight: 600, textAlign: 'right' }}>P/B</th>
                <th style={{ padding: '8px 12px', fontWeight: 600, textAlign: 'right' }}>ROE</th>
                <th style={{ padding: '8px 12px', fontWeight: 600, textAlign: 'right' }}>Market Cap</th>
              </tr>
            </thead>
            <tbody>
              {data.peerComparison.map((peer, index) => (
                <tr key={index} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
                  <td style={{ padding: '10px 12px', color: '#f8fafc', fontWeight: 600 }}>{peer.company}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", color: '#cbd5e1' }}>{peer.pe}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", color: '#cbd5e1' }}>{peer.pb}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", color: '#10b981' }}>{peer.roe}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", color: '#38bdf8' }}>{peer.marketCap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

