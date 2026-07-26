'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from 'recharts';
import { ResearchReport, StockData } from '@/lib/types';
import { formatLargeNumber } from '@/lib/formatters';

interface FinancialSectionProps {
  data: ResearchReport['sections']['financialAnalysis'];
  stockData?: StockData;
}

export default function FinancialSection({ data, stockData }: FinancialSectionProps) {
  if (!data) return null;

  const chartData = stockData?.financials?.map(item => ({
    year: item.date ? new Date(item.date).getFullYear().toString() : '',
    revenue: item.revenue,
    netIncome: item.netIncome
  })).reverse() || [];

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
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
        </div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>Financial Performance & Statement Ratios</h2>
      </div>

      <p style={{ color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        {data.summary}
      </p>

      {/* Financial Bar Chart */}
      {chartData.length > 0 && (
        <div style={{ 
          backgroundColor: '#090d16', 
          padding: '1.25rem', 
          borderRadius: '10px', 
          marginBottom: '1.5rem', 
          border: '1px solid rgba(255, 255, 255, 0.08)' 
        }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 1rem 0', fontSize: '0.95rem', fontWeight: 700 }}>
            Historical Revenue vs. Net Income Growth (₹)
          </h3>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" vertical={false} />
                <XAxis dataKey="year" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis 
                  stroke="#64748b" 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  tickFormatter={(value) => formatLargeNumber(value)}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#162032', borderColor: 'rgba(56, 189, 248, 0.3)', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{ color: '#f8fafc' }}
                  formatter={(value: any) => formatLargeNumber(Number(value))}
                />
                <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
                <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="netIncome" name="Net Income" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Ratios Table */}
      {data.ratios && data.ratios.length > 0 && (
        <div style={{ 
          backgroundColor: '#090d16', 
          padding: '1.25rem', 
          borderRadius: '10px', 
          marginBottom: '1.5rem', 
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflowX: 'auto'
        }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 1rem 0', fontSize: '0.95rem', fontWeight: 700 }}>
            Key Financial Ratios & Benchmarks
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', textAlign: 'left', color: '#64748b' }}>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Metric</th>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Company Value</th>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Industry Benchmark</th>
                <th style={{ padding: '8px 12px', fontWeight: 600 }}>Verdict</th>
              </tr>
            </thead>
            <tbody>
              {data.ratios.map((ratio, idx) => {
                const isGood = ratio.verdict.toLowerCase().includes('good') || ratio.verdict.toLowerCase().includes('positive') || ratio.verdict.toLowerCase().includes('strong');
                const isPoor = ratio.verdict.toLowerCase().includes('poor') || ratio.verdict.toLowerCase().includes('negative') || ratio.verdict.toLowerCase().includes('high');
                
                return (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
                    <td style={{ padding: '10px 12px', color: '#f8fafc', fontWeight: 600 }}>{ratio.name}</td>
                    <td style={{ padding: '10px 12px', fontFamily: "'JetBrains Mono', monospace", color: '#38bdf8', fontWeight: 600 }}>{ratio.value}</td>
                    <td style={{ padding: '10px 12px', color: '#94a3b8' }}>{ratio.benchmark}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{ 
                        padding: '3px 8px', 
                        borderRadius: '4px', 
                        fontSize: '0.75rem', 
                        fontWeight: 700,
                        backgroundColor: isGood ? 'rgba(16, 185, 129, 0.15)' : isPoor ? 'rgba(244, 63, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                        color: isGood ? '#10b981' : isPoor ? '#f43f5e' : '#f59e0b',
                        border: `1px solid ${isGood ? 'rgba(16, 185, 129, 0.3)' : isPoor ? 'rgba(244, 63, 94, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
                      }}>
                        {ratio.verdict}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* 4 Pillars Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h4 style={{ color: '#10b981', margin: '0 0 0.5rem 0', fontSize: '0.88rem', fontWeight: 700 }}>Profitability</h4>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5 }}>{data.profitability}</p>
        </div>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h4 style={{ color: '#38bdf8', margin: '0 0 0.5rem 0', fontSize: '0.88rem', fontWeight: 700 }}>Leverage & Debt</h4>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5 }}>{data.leverage}</p>
        </div>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h4 style={{ color: '#0ea5e9', margin: '0 0 0.5rem 0', fontSize: '0.88rem', fontWeight: 700 }}>Liquidity</h4>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5 }}>{data.liquidity}</p>
        </div>
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h4 style={{ color: '#f59e0b', margin: '0 0 0.5rem 0', fontSize: '0.88rem', fontWeight: 700 }}>Operational Efficiency</h4>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5 }}>{data.efficiency}</p>
        </div>
      </div>
    </section>
  );
}

