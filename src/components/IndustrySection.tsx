'use client';

import React from 'react';
import { ResearchReport } from '@/lib/types';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Tooltip
} from 'recharts';

interface IndustrySectionProps {
  data: ResearchReport['sections']['industryAnalysis'];
}

export default function IndustrySection({ data }: IndustrySectionProps) {
  if (!data) return null;

  const getIntensityValue = (intensity: string) => {
    switch ((intensity || '').toLowerCase()) {
      case 'low': return 1;
      case 'medium': return 2;
      case 'high': return 3;
      default: return 0;
    }
  };

  const radarData = Array.isArray(data.porterForces) ? data.porterForces.map((pf) => ({
    subject: pf.force,
    A: getIntensityValue(pf.intensity),
    fullMark: 3
  })) : [];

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
            <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
            <path d="M17 18h1"></path>
            <path d="M12 18h1"></path>
            <path d="M7 18h1"></path>
          </svg>
        </div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>Industry Dynamics & Porter's 5 Forces</h2>
      </div>

      <p style={{ color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        {data.summary}
      </p>

      {/* Market Stats Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Market Size</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#38bdf8', marginTop: '4px', fontFamily: "'JetBrains Mono', monospace" }}>{data.marketSize}</div>
        </div>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>CAGR Growth Rate</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#10b981', marginTop: '4px', fontFamily: "'JetBrains Mono', monospace" }}>{data.growthRate}</div>
        </div>
      </div>

      {/* Porter 5 Forces */}
      {data.porterForces && (
        <div style={{ 
          backgroundColor: '#090d16', 
          padding: '1.25rem', 
          borderRadius: '10px', 
          marginBottom: '1.5rem', 
          border: '1px solid rgba(255, 255, 255, 0.08)' 
        }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 1rem 0', fontSize: '0.95rem', fontWeight: 700 }}>
            Porter's 5 Forces Competitive Matrix
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
            <div style={{ height: '280px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                  <Radar name="Force Intensity" dataKey="A" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.4} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#162032', borderColor: 'rgba(56, 189, 248, 0.3)', color: '#f8fafc' }}
                    formatter={(value: any) => {
                      if (value === 3) return ['High', 'Intensity'];
                      if (value === 2) return ['Medium', 'Intensity'];
                      if (value === 1) return ['Low', 'Intensity'];
                      return ['Unknown', 'Intensity'];
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {data.porterForces.map((force: any, index: number) => {
                const isHigh = force.intensity?.toLowerCase() === 'high';
                const isMed = force.intensity?.toLowerCase() === 'medium';
                return (
                  <div key={index} style={{ padding: '0.85rem 1rem', backgroundColor: '#111a2e', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#f8fafc' }}>{force.force}</span>
                      <span style={{ 
                        fontSize: '0.72rem', 
                        fontWeight: 700, 
                        padding: '2px 8px', 
                        borderRadius: '4px',
                        backgroundColor: isHigh ? 'rgba(244, 63, 94, 0.15)' : isMed ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                        color: isHigh ? '#f43f5e' : isMed ? '#f59e0b' : '#10b981',
                        border: `1px solid ${isHigh ? 'rgba(244, 63, 94, 0.3)' : isMed ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
                      }}>
                        {force.intensity}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.4 }}>{force.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Landscape & Outlook */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: 700 }}>Competitive Landscape</h3>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.6 }}>{data.competitiveLandscape}</p>
        </div>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: 700 }}>Industry Growth Outlook</h3>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.6 }}>{data.outlook}</p>
        </div>
      </div>
    </section>
  );
}

