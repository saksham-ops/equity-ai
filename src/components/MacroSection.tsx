'use client';

import { ResearchReport, MacroData } from '@/lib/types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface MacroSectionProps {
  data: ResearchReport['sections']['macroAnalysis'];
  macroData?: MacroData;
}

export default function MacroSection({ data, macroData }: MacroSectionProps) {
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
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
        </div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>Macroeconomic Analysis & Backdrop</h2>
      </div>

      <p style={{ color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        {data.summary}
      </p>

      {/* GDP Area Chart */}
      {macroData && macroData.gdpGrowth && (
        <div style={{ 
          backgroundColor: '#090d16', 
          padding: '1.25rem', 
          borderRadius: '10px', 
          marginBottom: '1.5rem', 
          border: '1px solid rgba(255, 255, 255, 0.08)' 
        }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 1rem 0', fontSize: '0.95rem', fontWeight: 700 }}>
            India GDP Growth Trajectory (%)
          </h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={macroData.gdpGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="year" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#162032', borderColor: 'rgba(56, 189, 248, 0.3)', borderRadius: '8px', color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="value" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.2} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Indicators Grid */}
      {data.indicators && data.indicators.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {data.indicators.map((indicator, idx) => {
            const isPos = indicator.impact?.toLowerCase() === 'positive';
            const isNeg = indicator.impact?.toLowerCase() === 'negative';

            return (
              <div key={idx} style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <h4 style={{ color: '#cbd5e1', margin: 0, fontSize: '0.85rem', fontWeight: 600 }}>{indicator.name}</h4>
                  <span style={{ 
                    fontSize: '0.72rem', 
                    fontWeight: 700, 
                    padding: '2px 8px', 
                    borderRadius: '4px',
                    backgroundColor: isPos ? 'rgba(16, 185, 129, 0.15)' : isNeg ? 'rgba(244, 63, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                    color: isPos ? '#10b981' : isNeg ? '#f43f5e' : '#f59e0b',
                    border: `1px solid ${isPos ? 'rgba(16, 185, 129, 0.3)' : isNeg ? 'rgba(244, 63, 94, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
                  }}>
                    {indicator.impact.toUpperCase()}
                  </span>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', fontFamily: "'JetBrains Mono', monospace" }}>
                  {indicator.value}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Outlook Box */}
      <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', borderLeft: '4px solid #38bdf8', border: '1px solid rgba(56, 189, 248, 0.25)', borderLeftWidth: '4px' }}>
        <h4 style={{ color: '#38bdf8', margin: '0 0 0.5rem 0', fontSize: '0.9rem', fontWeight: 700 }}>Macro Outlook & Impact</h4>
        <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.875rem', lineHeight: 1.6 }}>
          {data.outlook}
        </p>
      </div>
    </section>
  );
}

