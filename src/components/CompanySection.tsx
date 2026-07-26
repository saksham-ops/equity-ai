'use client';

import { ResearchReport } from '@/lib/types';

interface CompanySectionProps {
  data: ResearchReport['sections']['companyOverview'];
}

export default function CompanySection({ data }: CompanySectionProps) {
  if (!data) return null;

  return (
    <section className="card glass-card" style={{ 
      padding: '1.75rem', 
      backgroundColor: '#111a2e', 
      borderRadius: '14px', 
      border: '1px solid rgba(56, 189, 248, 0.15)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      transition: 'all 0.25s ease'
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
            <path d="M3 21h18"></path>
            <path d="M9 8h1"></path>
            <path d="M9 12h1"></path>
            <path d="M9 16h1"></path>
            <path d="M14 8h1"></path>
            <path d="M14 12h1"></path>
            <path d="M14 16h1"></path>
            <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path>
          </svg>
        </div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>Company Overview & Strategic Moat</h2>
      </div>

      <p style={{ color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        {data.summary}
      </p>

      {/* Business Model */}
      <div style={{ 
        backgroundColor: '#090d16', 
        padding: '1.25rem', 
        borderRadius: '10px', 
        marginBottom: '1.5rem', 
        border: '1px solid rgba(255, 255, 255, 0.08)' 
      }}>
        <h3 style={{ color: '#38bdf8', margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Core Business Model
        </h3>
        <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.9rem', lineHeight: 1.6 }}>
          {data.businessModel}
        </p>
      </div>

      {/* SWOT Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ 
          padding: '1.25rem', 
          borderRadius: '10px', 
          backgroundColor: '#090d16', 
          borderLeft: '4px solid #10b981',
          border: '1px solid rgba(16, 185, 129, 0.25)',
          borderLeftWidth: '4px',
          transition: 'all 0.2s ease'
        }}>
          <h4 style={{ color: '#10b981', margin: '0 0 0.75rem 0', fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '1rem' }}>▲</span> Strengths
          </h4>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.6 }}>
            {data.swot?.strengths?.map((item, i) => (
              <li key={i} style={{ marginBottom: '4px' }}>{item}</li>
            ))}
          </ul>
        </div>
        
        <div style={{ 
          padding: '1.25rem', 
          borderRadius: '10px', 
          backgroundColor: '#090d16', 
          borderLeft: '4px solid #f43f5e',
          border: '1px solid rgba(244, 63, 94, 0.25)',
          borderLeftWidth: '4px',
          transition: 'all 0.2s ease'
        }}>
          <h4 style={{ color: '#f43f5e', margin: '0 0 0.75rem 0', fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '1rem' }}>▼</span> Weaknesses
          </h4>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.6 }}>
            {data.swot?.weaknesses?.map((item, i) => (
              <li key={i} style={{ marginBottom: '4px' }}>{item}</li>
            ))}
          </ul>
        </div>

        <div style={{ 
          padding: '1.25rem', 
          borderRadius: '10px', 
          backgroundColor: '#090d16', 
          borderLeft: '4px solid #3b82f6',
          border: '1px solid rgba(59, 130, 246, 0.25)',
          borderLeftWidth: '4px',
          transition: 'all 0.2s ease'
        }}>
          <h4 style={{ color: '#38bdf8', margin: '0 0 0.75rem 0', fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            🚀 Opportunities
          </h4>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.6 }}>
            {data.swot?.opportunities?.map((item, i) => (
              <li key={i} style={{ marginBottom: '4px' }}>{item}</li>
            ))}
          </ul>
        </div>

        <div style={{ 
          padding: '1.25rem', 
          borderRadius: '10px', 
          backgroundColor: '#090d16', 
          borderLeft: '4px solid #f59e0b',
          border: '1px solid rgba(245, 158, 11, 0.25)',
          borderLeftWidth: '4px',
          transition: 'all 0.2s ease'
        }}>
          <h4 style={{ color: '#f59e0b', margin: '0 0 0.75rem 0', fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            ⚡ Threats
          </h4>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.6 }}>
            {data.swot?.threats?.map((item, i) => (
              <li key={i} style={{ marginBottom: '4px' }}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: 700 }}>Management Quality</h3>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.6 }}>
            {data.managementQuality}
          </p>
        </div>

        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: 700 }}>Economic Moat</h3>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.6 }}>
            {data.moat}
          </p>
        </div>
      </div>
    </section>
  );
}

