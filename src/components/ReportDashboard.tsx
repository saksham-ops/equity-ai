'use client';

import React, { useState } from 'react';
import { ResearchReport, StockData, MacroData } from '@/lib/types';
import { formatPrice, formatChange, formatCurrency, formatNumber } from '@/lib/formatters';
import MacroSection from '@/components/MacroSection';
import IndustrySection from '@/components/IndustrySection';
import CompanySection from '@/components/CompanySection';
import FinancialSection from '@/components/FinancialSection';
import ValuationSection from '@/components/ValuationSection';
import TechnicalSection from '@/components/TechnicalSection';
import RiskSection from '@/components/RiskSection';
import { PDFDownloadButton } from '@/components/PDFReport';

interface ReportDashboardProps {
  report: ResearchReport;
  stockData: StockData;
  macroData: MacroData;
}

export default function ReportDashboard({ report, stockData, macroData }: ReportDashboardProps) {
  const [activeSection, setActiveSection] = useState<string>('executive-summary');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isPositive = stockData.quote.change >= 0;
  const isBuy = report.recommendation.includes('BUY');
  const isSell = report.recommendation.includes('SELL');

  return (
    <div className="dashboard-container" style={{ display: 'flex', gap: '1.75rem', alignItems: 'flex-start' }}>
      {/* Sidebar Navigation */}
      <aside className="sidebar-nav" style={{ 
        position: 'sticky', 
        top: '4.5rem', 
        width: '240px',
        minWidth: '240px',
        backgroundColor: '#162032',
        borderRadius: '10px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '1.25rem 1rem'
      }}>
        <div style={{
          fontSize: '0.68rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#64748b',
          marginBottom: '1rem',
          paddingLeft: '0.5rem'
        }}>
          RESEARCH MODULES
        </div>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {[
              { id: 'executive-summary', label: 'Executive Summary', icon: '📋' },
              { id: 'macro', label: 'Macro Analysis', icon: '🌐' },
              { id: 'industry', label: 'Industry & Porter 5', icon: '🏭' },
              { id: 'company', label: 'Company & Moat', icon: '🏢' },
              { id: 'financial', label: 'Financial Ratios', icon: '📊' },
              { id: 'valuation', label: 'DCF & Peer Valuation', icon: '⚖️' },
              { id: 'technical', label: 'Technical Analysis', icon: '📈' },
              { id: 'risk', label: 'Risk Assessment', icon: '🛡️' }
            ].map(item => (
              <li 
                key={item.id}
                className={`nav-item ${activeSection === item.id ? 'active' : ''}`} 
                onClick={() => scrollToSection(item.id)} 
                style={{ 
                  cursor: 'pointer', 
                  padding: '0.6rem 0.75rem', 
                  borderRadius: '6px',
                  fontSize: '0.83rem',
                  fontWeight: activeSection === item.id ? 600 : 400,
                  color: activeSection === item.id ? '#38bdf8' : '#94a3b8',
                  backgroundColor: activeSection === item.id ? 'rgba(37, 99, 235, 0.15)' : 'transparent',
                  borderLeft: activeSection === item.id ? '3px solid #2563eb' : '3px solid transparent',
                  transition: 'all 0.15s ease'
                }}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="dashboard-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.75rem', minWidth: 0 }}>
        {/* Institutional Report Header */}
        <header className="report-header" style={{
          backgroundColor: '#162032',
          borderRadius: '10px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '1.75rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.75rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
                <span style={{ 
                  fontSize: '0.75rem', 
                  fontFamily: "'JetBrains Mono', monospace", 
                  fontWeight: 700, 
                  color: '#38bdf8', 
                  backgroundColor: 'rgba(56, 189, 248, 0.12)', 
                  padding: '3px 8px', 
                  borderRadius: '4px',
                  border: '1px solid rgba(56, 189, 248, 0.25)' 
                }}>
                  {stockData.quote.symbol}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>
                  {stockData.company.sector} | {stockData.company.industry}
                </span>
              </div>
              <h1 style={{ fontSize: '2.1rem', fontWeight: 800, margin: 0, color: '#f8fafc', letterSpacing: '-0.02em' }}>
                {stockData.quote.name}
              </h1>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '4px', margin: 0 }}>
                Report Generated: {report.meta?.date || new Date().toISOString().split('T')[0]} | Analyst: {report.meta?.analyst || 'Quant AI Engine'}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              {/* Current Price */}
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Price</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc' }}>
                  {formatPrice(stockData.quote.price)}
                </div>
                <div style={{ 
                  fontSize: '0.82rem', 
                  fontFamily: "'JetBrains Mono', monospace", 
                  fontWeight: 600, 
                  color: isPositive ? '#10b981' : '#f43f5e' 
                }}>
                  {isPositive ? '▲ ' : '▼ '}{formatChange(stockData.quote.change)} ({stockData.quote.changePercent.toFixed(2)}%)
                </div>
              </div>

              {/* Target Price */}
              <div style={{ 
                padding: '0.75rem 1.25rem', 
                backgroundColor: '#0b0f19', 
                borderRadius: '8px', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                textAlign: 'center' 
              }}>
                <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Target Price</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: '#38bdf8' }}>
                  {formatPrice(report.targetPrice || stockData.quote.price * 1.15)}
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#10b981', marginTop: '2px' }}>
                  +{report.upside ? report.upside.toFixed(1) : '15.0'}% Upside
                </div>
              </div>

              {/* Rating Badge */}
              <div style={{
                padding: '0.75rem 1.25rem',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '1rem',
                letterSpacing: '0.05em',
                backgroundColor: isBuy ? 'rgba(16, 185, 129, 0.15)' : isSell ? 'rgba(244, 63, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                color: isBuy ? '#10b981' : isSell ? '#f43f5e' : '#f59e0b',
                border: `1px solid ${isBuy ? 'rgba(16, 185, 129, 0.4)' : isSell ? 'rgba(244, 63, 94, 0.4)' : 'rgba(245, 158, 11, 0.4)'}`,
                boxShadow: `0 0 12px ${isBuy ? 'rgba(16, 185, 129, 0.2)' : isSell ? 'rgba(244, 63, 94, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`
              }}>
                {report.recommendation}
              </div>
            </div>
          </div>

          {/* Financial Stats Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ padding: '0.75rem', backgroundColor: '#0b0f19', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Market Cap</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc', marginTop: '2px' }}>
                {formatCurrency(stockData.quote.marketCap)}
              </div>
            </div>
            <div style={{ padding: '0.75rem', backgroundColor: '#0b0f19', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Trailing P/E</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc', marginTop: '2px' }}>
                {formatNumber(stockData.ratios.pe ?? 0)}x
              </div>
            </div>
            <div style={{ padding: '0.75rem', backgroundColor: '#0b0f19', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Price-to-Book</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc', marginTop: '2px' }}>
                {formatNumber(stockData.ratios.pb ?? 0)}x
              </div>
            </div>
            <div style={{ padding: '0.75rem', backgroundColor: '#0b0f19', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>52W Low - High</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc', marginTop: '2px' }}>
                {formatPrice(stockData.quote.fiftyTwoWeekLow)} - {formatPrice(stockData.quote.fiftyTwoWeekHigh)}
              </div>
            </div>
            <div style={{ padding: '0.75rem', backgroundColor: '#0b0f19', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Beta</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc', marginTop: '2px' }}>
                {formatNumber(stockData.quote.beta)}
              </div>
            </div>
            <div style={{ padding: '0.75rem', backgroundColor: '#0b0f19', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Dividend Yield</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc', marginTop: '2px' }}>
                {formatNumber(stockData.ratios.dividendYield ?? 0)}%
              </div>
            </div>
          </div>
        </header>

        {/* Sections */}
        <div className="sections-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <section id="executive-summary" style={{
            backgroundColor: '#162032',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '1.75rem'
          }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#2563eb' }}>▌</span> Executive Investment Thesis
            </h2>
            <p style={{ lineHeight: '1.7', color: '#cbd5e1', fontSize: '0.95rem' }}>
              {report.sections.riskAssessment.investmentThesis || report.sections.companyOverview.summary}
            </p>
          </section>

          <section id="macro">
            <MacroSection data={report.sections.macroAnalysis} macroData={macroData} />
          </section>

          <section id="industry">
            <IndustrySection data={report.sections.industryAnalysis} />
          </section>

          <section id="company">
            <CompanySection data={report.sections.companyOverview} />
          </section>

          <section id="financial">
            <FinancialSection data={report.sections.financialAnalysis} stockData={stockData} />
          </section>

          <section id="valuation">
            <ValuationSection data={report.sections.valuation} />
          </section>

          <section id="technical">
            <TechnicalSection data={report.sections.technicalAnalysis} historicalPrices={stockData.historicalPrices} />
          </section>

          <section id="risk">
            <RiskSection data={report.sections.riskAssessment} recommendation={report.recommendation} targetPrice={report.targetPrice} currentPrice={report.currentPrice} upside={report.upside} />
          </section>
        </div>

        {/* Export PDF Section */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '1.5rem', backgroundColor: '#162032', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <PDFDownloadButton report={report} stockData={stockData} />
        </div>
      </main>
    </div>
  );
}

