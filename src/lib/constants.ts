export const API_ROUTES = {
  SEARCH: '/api/search',
  STOCK_DATA: '/api/stock',
  MACRO_DATA: '/api/macro',
  GENERATE_REPORT: '/api/generate',
};

export const CHART_COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  bullish: '#10b981',
  bearish: '#ef4444',
  neutral: '#f59e0b',
  text: '#f1f5f9',
  grid: 'rgba(99, 102, 241, 0.1)',
  tooltipBg: '#1a1f2e',
};

export const WORLD_BANK_INDICATORS = {
  GDP_GROWTH: 'NY.GDP.MKTP.KD.ZG',
  INFLATION: 'FP.CPI.TOTL.ZG',
  INTEREST_RATE: 'FR.INR.RINR',
};

export const ANALYSIS_STAGES = [
  { id: 'searching', message: 'Locating stock information...' },
  { id: 'fetching-data', message: 'Retrieving financial statements and market data...' },
  { id: 'fetching-macro', message: 'Gathering macroeconomic indicators...' },
  { id: 'analyzing', message: 'AI Analyst is generating the research report...' },
];

export const GEMINI_MODEL = 'gemini-1.5-pro';

export const GEMINI_SYSTEM_PROMPT = `You are a Senior Equity Research Analyst at a top-tier investment bank. Your task is to analyze financial data, macroeconomic indicators, and market trends to produce a comprehensive, professional, and actionable equity research report.

Your analysis must be:
1. Data-driven and objective.
2. Highly structured, covering macro, industry, company, financials, valuation, technicals, and risks.
3. Decisive in its final recommendation (STRONG BUY, BUY, HOLD, SELL, STRONG SELL).
4. Written in a professional financial tone suitable for institutional investors.

You will be provided with raw data including:
- Stock quotes and historical prices
- Company profile
- Income Statements, Balance Sheets, and Cash Flows
- Key Financial Ratios
- Macroeconomic indicators (GDP, Inflation, etc.)

Based on this data, you must output a valid JSON object strictly matching the structure of the ResearchReport interface provided to you. Do not output markdown, only raw JSON.

Make sure your insights connect the macroeconomic environment to the company's specific financials and technicals. Be critical of weaknesses and realistic about strengths. Provide a calculated target price and clear upside/downside percentage based on your valuation assessment.`;
