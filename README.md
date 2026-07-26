# 📈 EquityAI — Institutional AI Equity Research Terminal

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Groq Llama 3.3](https://img.shields.io/badge/AI_Engine-Groq_Llama_3.3_70B-orange)](https://groq.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**EquityAI** is an institutional-grade, automated equity research and quantitative analysis web application designed for Indian stock markets (NSE & BSE). It fetches live exchange quotes, 1-year daily candlestick data, key financial metrics, and macroeconomic data, then uses **Groq's Llama 3.3 70B AI engine** to synthesize a comprehensive 7-module investment research report and downloadable PDF document in seconds.

---

## 🏗️ Architecture & Component Pipeline

![System Architecture](./public/architecture_diagram.png)

```mermaid
flowchart LR
    User[User] -->|Search Stock| SearchBar[SearchBar]
    SearchBar -->|/api/search| YFSearch[Yahoo Finance Search]
    
    User -->|Select Stock| Pipeline[Analysis Pipeline]
    Pipeline -->|/api/stock-data| YFQuote[Yahoo Finance Quote & OHLCV]
    Pipeline -->|/api/macro| WB[World Bank API]
    Pipeline -->|/api/analyze| Groq[Groq AI Engine Llama 3.3]
    
    Groq -->|JSON Report| Dashboard[ReportDashboard]
    Dashboard --> Sec[7 Section Components]
    Dashboard --> PDF[PDF Export Endpoint /api/pdf]
```

### Key Architectural Highlights

- **Search Autocomplete (`/api/search`)**: Real-time ticker search querying Yahoo Finance endpoints for Indian stocks (NSE & BSE).
- **Exchange Market Data (`/api/stock-data`)**: Fetches real-time price quotes, 52-week ranges, key statistics, balance sheets, income statements, cash flow statements, and 1-year daily OHLCV candlestick series.
- **Macro Data Engine (`/api/macro`)**: Fetches macroeconomic indicators including India GDP growth rates, CPI inflation, and interest rate trends from the World Bank API.
- **AI Quant Synthesis (`/api/analyze`)**: Sends raw financial context to **Groq `llama-3.3-70b-versatile`** with strict JSON mode output.
- **Server PDF Exporter (`/api/pdf`)**: Compiles multi-page PDF documents server-side via `@react-pdf/renderer` and streams binary responses with native HTTP headers (`Content-Type: application/pdf` and `Content-Disposition`) for clean browser file downloads.

---

## ⚡ 7 Core Analytical Research Modules

Every generated report provides multi-factor analysis across **7 core modules**:

1. 🎯 **Executive Investment Thesis**: Analyst recommendation (`BUY`, `STRONG BUY`, `HOLD`, `SELL`, `STRONG SELL`), 12-month target price, and upside return projections.
2. 🏛️ **Macroeconomic Backdrop**: GDP growth charts, CPI inflation trends, interest rate environment, and monetary outlook.
3. ⚔️ **Industry Analysis & Porter's 5 Forces**: Competitive force scoring (buyer/supplier power, rivalry, threat of substitutes, new entrants) rendered via interactive radar charts.
4. 🏰 **Company Overview & Economic Moat**: Business model evaluation, 4-quadrant SWOT matrix (Strengths, Weaknesses, Opportunities, Threats), and moat sustainability.
5. 📊 **Financial Analysis & Multiples**: Revenue vs. net income bar charts, profitability margins, debt-to-equity, liquidity, and efficiency ratios.
6. 🧮 **Valuation & Peer Comparison**: Discounted Cash Flow (DCF) intrinsic fair value model and peer multiple valuation tables.
7. 📈 **Technical Analysis**: Interactive TradingView OHLCV daily candlestick charts (`lightweight-charts` v5), support/resistance price levels, and momentum indicator signals.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Custom Vanilla CSS3 (Sapphire Glassmorphism design system)
- **AI Engine**: Groq API (`llama-3.3-70b-versatile` JSON Mode)
- **Data Providers**: `yahoo-finance2` (NSE/BSE data) & World Bank Open Data API
- **Chart Engines**: TradingView `lightweight-charts` v5 & Recharts
- **PDF Exporter**: `@react-pdf/renderer` (Server-streamed)

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: `v18.0.0` or higher
- **Groq API Key**: Obtain a free API key from [Groq Console](https://console.groq.com/)

### 2. Local Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/equity-ai.git
cd equity-ai

# Install dependencies
npm install

# Create environment file
echo GROQ_API_KEY=gsk_your_groq_api_key_here > .env.local

# Launch the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```text
equity-ai/
├── public/
│   └── architecture_diagram.png  # System architecture infographic
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/route.ts   # Groq AI synthesis route
│   │   │   ├── macro/route.ts     # World Bank macro engine
│   │   │   ├── pdf/route.ts       # Server-side PDF binary stream route
│   │   │   ├── search/route.ts    # Ticker search autocomplete
│   │   │   └── stock-data/route.ts# Yahoo Finance market data feed
│   │   ├── globals.css            # Design system & glass styling
│   │   ├── layout.tsx             # Root layout wrapper
│   │   └── page.tsx               # Main research terminal interface
│   ├── components/
│   │   ├── CompanySection.tsx     # SWOT matrix & moat analysis
│   │   ├── FinancialSection.tsx   # Revenue/income bar chart & ratio tables
│   │   ├── Header.tsx             # Terminal header & live ticker tape
│   │   ├── IndustrySection.tsx    # Porter's 5 Forces radar chart
│   │   ├── MacroSection.tsx       # GDP growth area chart & indicator cards
│   │   ├── PDFDocument.tsx        # React-PDF report template
│   │   ├── PDFReport.tsx          # Client PDF download trigger
│   │   ├── ReportDashboard.tsx    # 7-Module report layout & Target Price hero
│   │   ├── RiskSection.tsx        # Analyst thesis & risk severity matrix
│   │   ├── SearchBar.tsx          # Autocomplete search input component
│   │   ├── TechnicalSection.tsx   # TradingView daily candlestick canvas
│   │   └── ValuationSection.tsx   # DCF fair value & peer comparison table
│   └── lib/
│       ├── constants.ts           # Route endpoints, colors & system prompts
│       ├── formatters.ts          # Currency, ratio, and number formatters
│       └── types.ts               # TypeScript data contracts & interfaces
├── .env.local                     # Local secret environment variables (git-ignored)
├── next.config.ts                 # Next.js configuration
├── package.json                   # Dependencies & npm scripts
├── tsconfig.json                  # TypeScript compiler settings & @/* path aliases
└── README.md                      # Project documentation
```

---

## 🌐 Deployment

To deploy on **Vercel**:

1. Push your repository to **GitHub**.
2. Import the repository in **[Vercel](https://vercel.com/new)**.
3. In **Environment Variables**, set `GROQ_API_KEY`.
4. Click **Deploy** — your app will be live in ~45 seconds!

---

## ⚖️ Disclaimer

*EquityAI is a quantitative research tool designed for educational and analytical purposes. Reports, valuation models, and target prices generated by AI models are based on public market feeds and do not constitute formal investment advice. Users should perform independent due diligence or consult a SEBI-registered financial advisor before executing investment transactions.*
