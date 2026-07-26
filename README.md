# 📈 EquityAI — AI-Powered Equity Research Terminal

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Groq Llama 3.3](https://img.shields.io/badge/AI_Engine-Groq_Llama_3.3_70B-orange)](https://groq.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**EquityAI** is an institutional-grade, automated equity research and quantitative analysis platform engineered for Indian equities (NSE & BSE). Powered by **Groq's Llama 3.3 70B AI engine**, **Yahoo Finance market feeds**, and **World Bank macroeconomic data**, EquityAI synthesizes comprehensive 7-module investment research reports and generates downloadable publication-ready PDF documents in seconds.

---

## 🏗️ System Architecture & Data Flow

![System Architecture](./public/architecture_diagram.png)

```mermaid
flowchart TD
    User([👤 Client / Browser]) -->|1. Search Ticker e.g., RELIANCE.NS| NextApp[⚡ Next.js 16 App Router]
    
    subgraph Data Feeds & AI Engine
        NextApp -->|2. Quotes & 1-Yr OHLCV| YF[📈 Yahoo Finance API]
        NextApp -->|3. Economic Indicators| WB[🏛️ World Bank API]
        NextApp -->|4. Financial Payload JSON| Groq[🤖 Groq AI Engine Llama 3.3 70B]
    end
    
    Groq -->|5. Structured Quant Insights| Dashboard[📊 7-Module Research Dashboard]
    Dashboard -->|6. Interactive Candlesticks| TV[🕯️ Lightweight Charts v5]
    Dashboard -->|7. Multiples & Radar Charts| Recharts[📉 Recharts Engine]
    Dashboard -->|8. Request PDF Generation| ServerPDF[📄 Server PDF Stream Endpoint /api/pdf]
    ServerPDF -->|9. Native PDF File Download| User
```

### Architectural Highlights

- **Server-Side AI Synthesis (`/api/analyze`)**: Enforces strict JSON schema validation over Groq's ultra-low latency `llama-3.3-70b-versatile` endpoint.
- **Financial & Market Data Pipeline (`/api/stock-data`)**: Fetches real-time market quotes, 52-week ranges, key ratios, financial statements, and 1-year daily OHLCV candlestick data via `yahoo-finance2`.
- **Macroeconomic Engine (`/api/macro`)**: Queries the World Bank API for India GDP growth metrics, CPI inflation trends, and benchmark interest rates.
- **Server-Streamed PDF Exporter (`/api/pdf`)**: Compiles multi-page PDF documents server-side via `@react-pdf/renderer` and streams binary responses with native HTTP headers (`Content-Type: application/pdf` and `Content-Disposition`) for clean browser file downloads.

---

## ⚡ Core Features & Analytical Modules

Each generated research report provides multi-dimensional quantitative and qualitative coverage across **7 core modules**:

1. 🎯 **Executive Investment Thesis**: Analyst rating (`BUY`, `STRONG BUY`, `HOLD`, `SELL`, `STRONG SELL`), 12-month target price, and upside return projections.
2. 🏛️ **Macroeconomic Environment**: India GDP growth trends, inflation metrics, interest rate backdrop, and monetary policy outlook.
3. ⚔️ **Industry Analysis & Porter's 5 Forces**: Competitive force scoring (buyer/supplier power, rivalry, threat of substitutes, new entrants) rendered via interactive radar charts.
4. 🏰 **Company Overview & Economic Moat**: Business model evaluation, 4-quadrant SWOT matrix (Strengths, Weaknesses, Opportunities, Threats), and moat sustainability.
5. 📊 **Financial Analysis & Ratios**: Multi-year revenue vs. net income bar charts, profitability margins, leverage, liquidity, and asset efficiency metrics.
6. 🧮 **Valuation & Peer Comparison**: Discounted Cash Flow (DCF) intrinsic fair value model and peer multiple valuation tables.
7. 📈 **Technical Analysis**: Interactive TradingView OHLCV daily candlestick charts (`lightweight-charts` v5), support/resistance price levels, and momentum indicator signals.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Custom Vanilla CSS3 (Sapphire Glassmorphic Theme, HSL design tokens, keyframe entrance animations)
- **AI Synthesis**: Groq API (`llama-3.3-70b-versatile` JSON Mode)
- **Data Providers**: `yahoo-finance2` (NSE/BSE data) & World Bank Open Data API
- **Visualization Engines**: TradingView `lightweight-charts` v5 & Recharts
- **PDF Generation**: `@react-pdf/renderer` (Server-streamed)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or higher
- **npm** / **pnpm** / **yarn**
- **Groq API Key**: Obtain a free API key from the [Groq Console](https://console.groq.com/)

---

### Local Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/equity-ai.git
   cd equity-ai
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory:
   ```env
   GROQ_API_KEY=gsk_your_groq_api_key_here
   ```

4. **Launch the Development Server**:
   ```bash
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
│   │   ├── globals.css            # Design system, CSS variables & glass styling
│   │   ├── layout.tsx             # Root layout wrapper
│   │   └── page.tsx               # Main research terminal interface
│   ├── components/
│   │   ├── CompanySection.tsx     # SWOT matrix & moat analysis card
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

## 🌐 Production Deployment

This project is optimized for single-click deployment on **Vercel**:

1. Push your repository to **GitHub**.
2. Import the repository in **[Vercel](https://vercel.com/new)**.
3. In **Environment Variables**, set:
   - **Key**: `GROQ_API_KEY`
   - **Value**: `gsk_your_groq_api_key_here`
4. Click **Deploy**. Vercel will build and launch your application in ~45 seconds.

---

## 📜 Configuration Reference

| File | Function |
| :--- | :--- |
| **`tsconfig.json`** | Manages TypeScript compilation options, strict type checking, and `@/*` path mapping. |
| **`next.config.ts`** | Specifies Next.js build options, headers, and Turbopack settings. |
| **`package.json`** | Declares project metadata, npm scripts (`dev`, `build`, `start`), and dependencies. |
| **`.env.local`** | Stores private server-side secrets (API keys) securely. |
| **`.gitignore`** | Excludes build output (`.next/`), dependencies (`node_modules/`), and secrets from git tracking. |

---

## ⚖️ Disclaimer

*EquityAI is a quantitative research tool designed for educational and analytical purposes. Reports, valuation models, and target prices generated by AI models are based on public market feeds and do not constitute formal investment or financial advice. Users should perform independent due diligence or consult a SEBI-registered financial advisor before executing investment transactions.*
