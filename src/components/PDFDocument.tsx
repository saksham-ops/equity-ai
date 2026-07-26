import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ResearchReport, StockData } from '@/lib/types';
import { formatPrice, formatCurrency, formatNumber } from '@/lib/formatters';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#0f172a',
    color: '#f1f5f9',
    fontFamily: 'Helvetica',
  },
  coverPage: {
    padding: 40,
    backgroundColor: '#0f172a',
    color: '#f1f5f9',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    color: '#38bdf8',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 32,
    marginBottom: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 40,
    color: '#94a3b8',
  },
  sectionTitle: {
    fontSize: 18,
    marginTop: 20,
    marginBottom: 10,
    color: '#38bdf8',
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
    paddingBottom: 5,
  },
  text: {
    fontSize: 12,
    lineHeight: 1.5,
    marginBottom: 10,
    color: '#cbd5e1',
  },
  card: {
    backgroundColor: '#1e293b',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    width: '100%',
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    paddingBottom: 5,
  },
  label: {
    fontSize: 11,
    color: '#94a3b8',
  },
  value: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#f1f5f9',
  },
  badge: {
    padding: '8px 16px',
    backgroundColor: '#1e293b',
    borderRadius: 10,
    alignSelf: 'center',
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#10b981',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)'
  },
  bold: { fontWeight: 'bold' }
});

export const PDFDocument = ({ report, stockData }: { report: ResearchReport; stockData: StockData }) => (
  <Document>
    {/* Page 1: Cover */}
    <Page size="A4" style={styles.coverPage}>
      <Text style={styles.header}>EquityAI Research Terminal</Text>
      <Text style={styles.title}>{stockData?.quote?.name || 'Equity Report'}</Text>
      <Text style={styles.subtitle}>{stockData?.quote?.symbol || ''}</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>Current Market Price</Text>
        <Text style={{ fontSize: 24, marginBottom: 10, color: '#f8fafc' }}>{formatPrice(report?.currentPrice)}</Text>
        
        <Text style={styles.label}>12-Month Target Price</Text>
        <Text style={{ fontSize: 24, marginBottom: 10, color: '#38bdf8' }}>{formatPrice(report?.targetPrice)}</Text>
      </View>
      
      <View style={styles.badge}>
        <Text>Rating: {report?.recommendation}</Text>
      </View>
      
      <Text style={{ marginTop: 60, fontSize: 10, color: '#64748b' }}>
        Generated on {new Date().toLocaleDateString()} | Quantitative AI Research
      </Text>
    </Page>

    {/* Page 2: Exec Summary & Macro */}
    <Page size="A4" style={styles.page}>
      <Text style={styles.sectionTitle}>Executive Investment Thesis</Text>
      <Text style={styles.text}>{report?.sections?.riskAssessment?.investmentThesis || report?.sections?.companyOverview?.summary || ''}</Text>
      
      <Text style={styles.sectionTitle}>Macro Analysis & Indicators</Text>
      <Text style={styles.text}>{report?.sections?.macroAnalysis?.summary || ''}</Text>
      {report?.sections?.macroAnalysis?.indicators && (
        <View style={styles.card}>
          {report.sections.macroAnalysis.indicators.map((ind, i) => (
            <Text key={i} style={styles.text}><Text style={styles.bold}>{ind.name}:</Text> {ind.value} ({ind.impact})</Text>
          ))}
        </View>
      )}
      <Text style={styles.text}>{report?.sections?.macroAnalysis?.outlook || ''}</Text>
    </Page>

    {/* Page 3: Industry */}
    <Page size="A4" style={styles.page}>
      <Text style={styles.sectionTitle}>Industry Analysis & Porter's 5 Forces</Text>
      <Text style={styles.text}>{report?.sections?.industryAnalysis?.summary || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Market Size:</Text> {report?.sections?.industryAnalysis?.marketSize || '-'}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Growth Rate:</Text> {report?.sections?.industryAnalysis?.growthRate || '-'}</Text>
      
      {report?.sections?.industryAnalysis?.porterForces && (
        <View style={styles.card}>
          <Text style={{ fontSize: 14, marginBottom: 10, color: '#f1f5f9' }}>Porter's Five Forces</Text>
          {report.sections.industryAnalysis.porterForces.map((pf, i) => (
            <View key={i} style={styles.row}>
              <Text style={styles.label}>{pf.force}</Text>
              <Text style={styles.value}>{pf.intensity}</Text>
            </View>
          ))}
        </View>
      )}
    </Page>

    {/* Page 4: Company */}
    <Page size="A4" style={styles.page}>
      <Text style={styles.sectionTitle}>Company Overview & Economic Moat</Text>
      <Text style={styles.text}>{report?.sections?.companyOverview?.summary || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Business Model:</Text> {report?.sections?.companyOverview?.businessModel || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Economic Moat:</Text> {report?.sections?.companyOverview?.moat || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Management Quality:</Text> {report?.sections?.companyOverview?.managementQuality || ''}</Text>
      
      {report?.sections?.companyOverview?.swot && (
        <View style={styles.card}>
          <Text style={{ fontSize: 14, marginBottom: 10, color: '#f1f5f9' }}>SWOT Analysis</Text>
          <Text style={styles.text}><Text style={styles.bold}>Strengths:</Text> {report.sections.companyOverview.swot.strengths?.join(', ')}</Text>
          <Text style={styles.text}><Text style={styles.bold}>Weaknesses:</Text> {report.sections.companyOverview.swot.weaknesses?.join(', ')}</Text>
          <Text style={styles.text}><Text style={styles.bold}>Opportunities:</Text> {report.sections.companyOverview.swot.opportunities?.join(', ')}</Text>
          <Text style={styles.text}><Text style={styles.bold}>Threats:</Text> {report.sections.companyOverview.swot.threats?.join(', ')}</Text>
        </View>
      )}
    </Page>

    {/* Page 5: Financials */}
    <Page size="A4" style={styles.page}>
      <Text style={styles.sectionTitle}>Financial Analysis & Ratios</Text>
      <Text style={styles.text}>{report?.sections?.financialAnalysis?.summary || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Profitability:</Text> {report?.sections?.financialAnalysis?.profitability || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Leverage:</Text> {report?.sections?.financialAnalysis?.leverage || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Liquidity:</Text> {report?.sections?.financialAnalysis?.liquidity || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Efficiency:</Text> {report?.sections?.financialAnalysis?.efficiency || ''}</Text>
      
      <View style={styles.card}>
        <Text style={{ fontSize: 14, marginBottom: 10, color: '#f1f5f9' }}>Key Financial Multiples</Text>
        <View style={styles.row}>
          <Text style={styles.label}>P/E Ratio</Text>
          <Text style={styles.value}>{formatNumber(stockData?.ratios?.pe ?? 0)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Market Cap</Text>
          <Text style={styles.value}>{formatCurrency(stockData?.quote?.marketCap || 0)}</Text>
        </View>
      </View>
    </Page>

    {/* Page 6: Valuation */}
    <Page size="A4" style={styles.page}>
      <Text style={styles.sectionTitle}>Valuation & Peer Comparison</Text>
      <Text style={styles.text}>{report?.sections?.valuation?.summary || ''}</Text>
      {report?.sections?.valuation?.dcf && (
        <Text style={styles.text}><Text style={styles.bold}>DCF Fair Value:</Text> {formatPrice(report.sections.valuation.dcf.fairValue)}</Text>
      )}
      
      {report?.sections?.valuation?.peerComparison && (
        <View style={styles.card}>
          <Text style={{ fontSize: 14, marginBottom: 10, color: '#f1f5f9' }}>Peer Comparison</Text>
          {report.sections.valuation.peerComparison.map((peer, i) => (
            <View key={i} style={styles.row}>
              <Text style={styles.label}>{peer.company}</Text>
              <Text style={styles.value}>P/E: {peer.pe}</Text>
            </View>
          ))}
        </View>
      )}
    </Page>

    {/* Page 7: Technical Analysis */}
    <Page size="A4" style={styles.page}>
      <Text style={styles.sectionTitle}>Technical Analysis & Signals</Text>
      <Text style={styles.text}><Text style={styles.bold}>Trend:</Text> {report?.sections?.technicalAnalysis?.trend || ''}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Support Levels:</Text> {report?.sections?.technicalAnalysis?.supportLevels?.join(', ') || '-'}</Text>
      <Text style={styles.text}><Text style={styles.bold}>Resistance Levels:</Text> {report?.sections?.technicalAnalysis?.resistanceLevels?.join(', ') || '-'}</Text>
      
      {report?.sections?.technicalAnalysis?.indicators && (
        <View style={styles.card}>
          <Text style={{ fontSize: 14, marginBottom: 10, color: '#f1f5f9' }}>Indicators & Oscillators</Text>
          {report.sections.technicalAnalysis.indicators.map((ind, i) => (
            <View key={i} style={styles.row}>
              <Text style={styles.label}>{ind.name}</Text>
              <Text style={styles.value}>{ind.value} ({ind.signal})</Text>
            </View>
          ))}
        </View>
      )}
    </Page>

    {/* Page 8: Risk & Recommendation */}
    <Page size="A4" style={styles.page}>
      <Text style={styles.sectionTitle}>Risk Assessment & Mitigations</Text>
      <Text style={styles.text}>{report?.sections?.riskAssessment?.summary || ''}</Text>
      
      {report?.sections?.riskAssessment?.keyRisks && (
        <View style={styles.card}>
          <Text style={{ fontSize: 14, marginBottom: 10, color: '#f1f5f9' }}>Key Risk Factors</Text>
          {report.sections.riskAssessment.keyRisks.map((risk, i) => (
            <View key={i} style={{ marginBottom: 10 }}>
              <Text style={styles.text}><Text style={styles.bold}>{risk.risk} ({risk.severity})</Text></Text>
              <Text style={styles.label}>Mitigation: {risk.mitigation}</Text>
            </View>
          ))}
        </View>
      )}
      
      <Text style={styles.sectionTitle}>Final Analyst Recommendation</Text>
      <View style={styles.card}>
        <Text style={styles.text}><Text style={styles.bold}>Recommendation:</Text> {report?.recommendation}</Text>
        <Text style={styles.text}><Text style={styles.bold}>Target Price:</Text> {formatPrice(report?.targetPrice)}</Text>
        <Text style={styles.text}><Text style={styles.bold}>Expected Return:</Text> {report?.upside}%</Text>
      </View>
    </Page>
  </Document>
);
