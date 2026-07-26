# 📈 EquityAI — Institutional AI Equity Research Terminal

**EquityAI** is an advanced, production-ready equity research and quant analysis web application built for Indian stock markets (NSE / BSE). Powered by high-speed server-side AI synthesis (**Groq Llama 3.3 70B**), real-time financial market feeds (**Yahoo Finance**), and macroeconomic data engines (**World Bank API**), EquityAI generates comprehensive, publication-grade 7-module equity research reports and multi-page downloadable PDF research documents in seconds.

---

## ✨ Key Features

- **🔍 Live Stock Search & Autocomplete**: Search any stock listed on the National Stock Exchange of India (NSE) or Bombay Stock Exchange (BSE) with instant ticker suggestions.
- **📊 Interactive Financial & Technical Charting**:
  - **Daily OHLCV Candlestick Charts**: Powered by TradingView `lightweight-charts` v5 with volume bars, support/resistance levels, and moving average momentum signals.
  - **Financial Trends & Multiples**: Interactive Recharts bar graphs for multi-year revenue vs. net income, Porter's 5 Forces radar charts, and GDP growth area charts.
- **🤖 Groq AI Quant Engine**: High-speed server-side quantitative synthesis utilizing `llama-3.3-70b-versatile` with strict JSON mode output.
- **🏛️ 7 Analytical Research Modules**:
  1. **Executive Investment Thesis**: Analyst rating (`BUY`, `STRONG BUY`, `HOLD`, `SELL`), 12-month target price, and upside return estimates.
  2. **Macroeconomic Analysis**: GDP growth trajectory, inflation backdrop, RBI repo rate, and currency outlook.
  3. **Industry Dynamics**: Porter's 5 Forces competitive matrix, market size, and sector CAGR.
  4. **Company & Economic Moat**: Business model breakdown, 4-quadrant SWOT matrix (Strengths, Weaknesses, Opportunities, Threats), and management assessment.
  5. **Financial Ratios & Multiples**: Revenue/profit growth, P/E, P/B, P/S, ROE, debt-to-equity, liquidity, and efficiency analysis.
  6. **DCF & Peer Valuation**: Discounted Cash Flow (DCF) intrinsic fair value model and peer multiple comparison table.
  7. **Risk Assessment**: Key operational/financial risk factors categorized by severity (`HIGH`, `MEDIUM`, `LOW`) with concrete mitigation strategies.
- **📄 Publication-Grade PDF Exporter**: Server-streamed 8-page downloadable PDF research reports with exact stock symbol naming (`RELIANCE_NS_Equity_Research_Report.pdf`).
- **🎨 Glassmorphic Dark Design System**: Institutional Sapphire & Emerald theme with smooth keyframe entrance animations, glowing card borders, and responsive layouts.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js 16 (App Router)** | Server-side rendering (SSR), API routes, Turbopack |
| **Language** | **React 19 & TypeScript** | Strict type safety (`ResearchReport`, `StockData`, `MacroData`) |
| **Styling** | **Vanilla CSS3** | Custom HSL glassmorphism design system, keyframes, CSS tokens |
| **AI Engine** | **Groq API (`llama-3.3-70b-versatile`)** | High-speed structured JSON equity analysis synthesis |
| **Market Data** | **`yahoo-finance2`** | Real-time quotes, 52-week ranges, financials, 1-year OHLCV charts |
| **Macro Data** | **World Bank API** | India GDP growth rates and economic indicators |
| **Technical Chart**| **`lightweight-charts` v5** | Financial candlestick price chart canvas |
| **Data Viz** | **Recharts** | Financial bar charts, radar charts, and macro area charts |
| **PDF Generation**| **`@react-pdf/renderer`** | Server-streamed PDF report renderer |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** / **yarn** / **pnpm**
- **Groq API Key**: Get a free API key from [Groq Console](https://console.groq.com/)

---

### Local Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/equity-ai.git
   cd equity-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory and add your Groq API key:
   ```env
   GROQ_API_KEY=gsk_your_actual_groq_api_key_here
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open the Application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 🌐 Deploying to Vercel

The easiest way to deploy EquityAI is using **Vercel**:

1. Push your repository to GitHub.
2. Import your project into [Vercel](https://vercel.com/new).
3. In the **Environment Variables** section, add:
   - **Key**: `GROQ_API_KEY`
   - **Value**: `gsk_your_groq_api_key`
4. Click **Deploy**. Vercel will build and host your app live in ~45 seconds!

---

## 📁 Repository Structure

```text
equity-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/route.ts     # Groq AI synthesis endpoint
│   │   │   ├── macro/route.ts       # World Bank macroeconomic endpoint
│   │   │   ├── pdf/route.ts         # Server-side PDF stream renderer
│   │   │   ├── search/route.ts      # Ticker search autocomplete
│   │   │   └── stock-data/route.ts  # Yahoo Finance stock market feed
│   │   ├── globals.css              # Custom CSS design system & animations
│   │   ├── layout.tsx               # Root app layout
│   │   └── page.tsx                 # Main search terminal & landing page
│   ├── components/
│   │   ├── CompanySection.tsx       # SWOT matrix & economic moat module
│   │   ├── FinancialSection.tsx     # Revenue/net income charts & ratio table
│   │   ├── Header.tsx               # Terminal logo & live market ticker tape
│   │   ├── IndustrySection.tsx      # Porter 5 forces radar chart
│   │   ├── MacroSection.tsx         # GDP area chart & macro indicators
│   │   ├── PDFDocument.tsx          # 8-Page React-PDF template
│   │   ├── PDFReport.tsx            # Client PDF download button
│   │   ├── ReportDashboard.tsx      # Sticky 7-module report dashboard layout
│   │   ├── RiskSection.tsx          # Analyst summary & risk severity badges
│   │   ├── SearchBar.tsx            # Autocomplete search input
│   │   ├── TechnicalSection.tsx     # Daily candlestick chart & signals
│   │   └── ValuationSection.tsx     # DCF fair value & peer comparison
│   └── lib/
│       ├── constants.ts             # Watchlist tickers & constants
│       ├── formatters.ts            # Currency & number formatting helpers
│       └── types.ts                 # TypeScript data contracts & interfaces
├── .env.local                       # Local environment variables (git-ignored)
├── next.config.ts                   # Next.js configuration
├── package.json                     # Project dependencies & scripts
└── README.md                        # Documentation
```

---

## ⚠️ Disclaimer

*EquityAI is an quantitative research and educational platform. Generated reports, valuation estimates, and analyst ratings are synthesized using artificial intelligence and public market data feeds. They do not constitute personalized investment or financial advice. Always perform independent due diligence or consult a SEBI-registered financial advisor before making investment decisions.*
