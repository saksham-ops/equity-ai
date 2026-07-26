// Stock search result
export interface SearchResult {
  symbol: string;
  name: string;
  exchange: string; // 'NSE' | 'BSE'
  type: string;
}

// Stock quote data
export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  previousClose: number;
  open: number;
  dayHigh: number;
  dayLow: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  volume: number;
  avgVolume: number;
  marketCap: number;
  beta: number;
  exchange: string;
  currency: string;
}

// Company info
export interface CompanyInfo {
  name: string;
  symbol: string;
  sector: string;
  industry: string;
  description: string;
  website: string;
  employees: number;
  founded: string;
  headquarters: string;
}

// Financial data - income statement, balance sheet, cash flow
export interface FinancialStatement {
  date: string;
  revenue: number;
  costOfRevenue: number;
  grossProfit: number;
  operatingExpenses: number;
  operatingIncome: number;
  netIncome: number;
  ebitda: number;
  eps: number;
}

export interface BalanceSheet {
  date: string;
  totalAssets: number;
  totalLiabilities: number;
  totalEquity: number;
  cash: number;
  totalDebt: number;
  currentAssets: number;
  currentLiabilities: number;
}

export interface CashFlow {
  date: string;
  operatingCashFlow: number;
  capitalExpenditure: number;
  freeCashFlow: number;
  dividendsPaid: number;
}

// Key ratios
export interface KeyRatios {
  pe: number | null;
  forwardPe: number | null;
  pb: number | null;
  ps: number | null;
  peg: number | null;
  roe: number | null;
  roce: number | null;
  debtToEquity: number | null;
  currentRatio: number | null;
  dividendYield: number | null;
  earningsGrowth: number | null;
  revenueGrowth: number | null;
  profitMargin: number | null;
  operatingMargin: number | null;
  grossMargin: number | null;
}

// Historical price data
export interface HistoricalPrice {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// Macro indicator
export interface MacroIndicator {
  name: string;
  value: string;
  previousValue: string;
  change: string;
  impact: 'positive' | 'negative' | 'neutral';
  source: string;
}

// Full stock data package from API
export interface StockData {
  quote: StockQuote;
  company: CompanyInfo;
  financials: FinancialStatement[];
  balanceSheets: BalanceSheet[];
  cashFlows: CashFlow[];
  ratios: KeyRatios;
  historicalPrices: HistoricalPrice[];
}

// Macro data from API
export interface MacroData {
  indicators: MacroIndicator[];
  gdpGrowth: { year: string; value: number }[];
  inflation: { year: string; value: number }[];
  interestRate: { year: string; value: number }[];
}

// AI Report sections
export interface PorterForce {
  force: string;
  intensity: 'low' | 'medium' | 'high';
  detail: string;
}

export interface SWOT {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface FinancialRatio {
  name: string;
  value: string;
  benchmark: string;
  verdict: string;
}

export interface RelativeValuation {
  metric: string;
  company: string;
  industry: string;
  verdict: string;
}

export interface PeerComparison {
  company: string;
  pe: string;
  pb: string;
  roe: string;
  marketCap: string;
}

export interface MovingAverage {
  period: string;
  value: number;
  signal: string;
}

export interface TechnicalIndicator {
  name: string;
  value: string;
  signal: 'bullish' | 'bearish' | 'neutral';
}

export interface RiskItem {
  risk: string;
  severity: 'low' | 'medium' | 'high';
  mitigation: string;
}

// The full AI research report
export interface ResearchReport {
  meta: {
    symbol: string;
    companyName: string;
    date: string;
    analyst: string;
  };
  recommendation: 'STRONG BUY' | 'BUY' | 'HOLD' | 'SELL' | 'STRONG SELL';
  targetPrice: number;
  currentPrice: number;
  upside: number;

  sections: {
    macroAnalysis: {
      summary: string;
      indicators: { name: string; value: string; impact: 'positive' | 'negative' | 'neutral' }[];
      outlook: string;
    };
    industryAnalysis: {
      summary: string;
      marketSize: string;
      growthRate: string;
      porterForces: PorterForce[];
      competitiveLandscape: string;
      outlook: string;
    };
    companyOverview: {
      summary: string;
      businessModel: string;
      managementQuality: string;
      swot: SWOT;
      moat: string;
    };
    financialAnalysis: {
      summary: string;
      ratios: FinancialRatio[];
      profitability: string;
      leverage: string;
      liquidity: string;
      efficiency: string;
    };
    valuation: {
      summary: string;
      dcf: { fairValue: number; assumptions: string };
      relativeValuation: RelativeValuation[];
      peerComparison: PeerComparison[];
    };
    technicalAnalysis: {
      summary: string;
      trend: string;
      supportLevels: number[];
      resistanceLevels: number[];
      movingAverages: MovingAverage[];
      indicators: TechnicalIndicator[];
    };
    riskAssessment: {
      summary: string;
      keyRisks: RiskItem[];
      investmentThesis: string;
      recommendation: string;
    };
  };
}

// App state
export type AnalysisStage = 
  | 'idle'
  | 'searching'
  | 'fetching-data'
  | 'fetching-macro'
  | 'analyzing'
  | 'complete'
  | 'error';

export interface AppState {
  stage: AnalysisStage;
  selectedStock: SearchResult | null;
  stockData: StockData | null;
  macroData: MacroData | null;
  report: ResearchReport | null;
  error: string | null;
}
