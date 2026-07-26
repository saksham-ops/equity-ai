'use client';

import React, { useEffect, useRef } from 'react';
import { ResearchReport, HistoricalPrice } from '@/lib/types';
import { createChart, ColorType, CandlestickSeries } from 'lightweight-charts';

interface TechnicalSectionProps {
  data: ResearchReport['sections']['technicalAnalysis'];
  historicalPrices?: HistoricalPrice[];
}

export default function TechnicalSection({ data, historicalPrices }: TechnicalSectionProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!chartContainerRef.current || !historicalPrices || historicalPrices.length === 0) return;

    const chartData = historicalPrices.map(p => ({
      time: p.time.split('T')[0],
      open: p.open,
      high: p.high,
      low: p.low,
      close: p.close
    })).sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#090d16' },
        textColor: '#94a3b8',
      },
      grid: {
        vertLines: { color: 'rgba(255, 255, 255, 0.05)' },
        horzLines: { color: 'rgba(255, 255, 255, 0.05)' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 380,
    });

    const seriesOptions = {
      upColor: '#10b981',
      downColor: '#f43f5e',
      borderVisible: false,
      wickUpColor: '#10b981',
      wickDownColor: '#f43f5e',
    };

    const series = typeof (chart as any).addSeries === 'function'
      ? chart.addSeries(CandlestickSeries, seriesOptions)
      : (chart as any).addCandlestickSeries(seriesOptions);

    series.setData(chartData);

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [historicalPrices]);

  if (!data) return null;

  const isBullish = data.trend?.toLowerCase() === 'bullish';
  const isBearish = data.trend?.toLowerCase() === 'bearish';

  return (
    <section className="card glass-card" style={{ 
      padding: '1.75rem', 
      backgroundColor: '#111a2e', 
      borderRadius: '14px', 
      border: '1px solid rgba(56, 189, 248, 0.15)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
    }}>
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
              <polyline points="16 7 22 7 22 13"></polyline>
            </svg>
          </div>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>Technical Chart & Price Action</h2>
        </div>

        {data.trend && (
          <div style={{ 
            padding: '4px 12px', 
            borderRadius: '20px', 
            fontWeight: 700, 
            fontSize: '0.8rem',
            letterSpacing: '0.04em',
            backgroundColor: isBullish ? 'rgba(16, 185, 129, 0.15)' : isBearish ? 'rgba(244, 63, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
            color: isBullish ? '#10b981' : isBearish ? '#f43f5e' : '#f59e0b',
            border: `1px solid ${isBullish ? 'rgba(16, 185, 129, 0.3)' : isBearish ? 'rgba(244, 63, 94, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
          }}>
            TREND: {data.trend.toUpperCase()}
          </div>
        )}
      </div>

      <p style={{ color: '#cbd5e1', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
        {data.summary}
      </p>

      {/* Interactive Candlestick Chart */}
      {historicalPrices && historicalPrices.length > 0 && (
        <div style={{ 
          marginBottom: '1.5rem', 
          borderRadius: '10px', 
          overflow: 'hidden', 
          border: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: '#090d16',
          padding: '1rem'
        }}>
          <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem', fontFamily: "'JetBrains Mono', monospace" }}>
            1-YEAR DAILY OHLCV CANDLESTICK CHART
          </div>
          <div ref={chartContainerRef} style={{ width: '100%' }} />
        </div>
      )}

      {/* Support & Resistance Levels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {data.supportLevels && data.supportLevels.length > 0 && (
          <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <h3 style={{ color: '#10b981', margin: '0 0 0.75rem 0', fontSize: '0.9rem', fontWeight: 700 }}>
              Key Support Levels
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {data.supportLevels.map((level, i) => (
                <span key={i} style={{ 
                  padding: '4px 10px', 
                  borderRadius: '6px', 
                  backgroundColor: 'rgba(16, 185, 129, 0.12)', 
                  color: '#10b981', 
                  fontFamily: "'JetBrains Mono', monospace", 
                  fontSize: '0.85rem', 
                  fontWeight: 600,
                  border: '1px solid rgba(16, 185, 129, 0.25)' 
                }}>
                  {level}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {data.resistanceLevels && data.resistanceLevels.length > 0 && (
          <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(244, 63, 94, 0.2)' }}>
            <h3 style={{ color: '#f43f5e', margin: '0 0 0.75rem 0', fontSize: '0.9rem', fontWeight: 700 }}>
              Key Resistance Levels
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {data.resistanceLevels.map((level, i) => (
                <span key={i} style={{ 
                  padding: '4px 10px', 
                  borderRadius: '6px', 
                  backgroundColor: 'rgba(244, 63, 94, 0.12)', 
                  color: '#f43f5e', 
                  fontFamily: "'JetBrains Mono', monospace", 
                  fontSize: '0.85rem', 
                  fontWeight: 600,
                  border: '1px solid rgba(244, 63, 94, 0.25)' 
                }}>
                  {level}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Technical Indicators */}
      {data.indicators && data.indicators.length > 0 && (
        <div style={{ backgroundColor: '#090d16', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h3 style={{ color: '#f8fafc', margin: '0 0 0.75rem 0', fontSize: '0.95rem', fontWeight: 700 }}>
            Oscillators & Momentum Indicators
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
            {data.indicators.map((ind, i) => {
              const isBull = ind.signal?.toLowerCase() === 'buy' || ind.signal?.toLowerCase() === 'bullish';
              const isBear = ind.signal?.toLowerCase() === 'sell' || ind.signal?.toLowerCase() === 'bearish';
              return (
                <div key={i} style={{ padding: '0.75rem', backgroundColor: '#111a2e', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{ind.name}</div>
                    <div style={{ fontSize: '0.9rem', fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc', fontWeight: 600 }}>{ind.value}</div>
                  </div>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: 700, 
                    color: isBull ? '#10b981' : isBear ? '#f43f5e' : '#f59e0b' 
                  }}>
                    {ind.signal}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
