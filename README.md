# 📊 EquityAI — AI-Powered Equity Research Terminal

> **Automated, institutional-grade equity research reports for Indian stock markets (NSE / BSE) in seconds.**

![System Architecture](./public/architecture_diagram.png)

---

## 🌟 Why I Built EquityAI

Reading 100-page annual reports, pulling financial ratios, tracking macro trends, running DCF models, and drawing technical support levels manually can take **hours for a single stock**.

**EquityAI** was built to solve this. It acts as an automated equity research analyst for Indian stocks (like Reliance, Tata Motors, TCS, Infosys, and HDFC Bank). Enter any ticker, and EquityAI pulls live market quotes, 1-year daily candlestick data, key financial statements, and macro indicators, then feeds them into **Groq's Llama 3.3 70B engine** to synthesize a complete 7-module research report and publication-ready PDF download.

---

## 🏗️ System Architecture

Here is how the data flows under the hood from the moment a user searches for a stock ticker to the final PDF generation:

```mermaid
flowchart TD
    User([👤 User / Web Browser]) -->|1. Searches Ticker e.g. RELIANCE.NS| NextApp[⚡ Next.js 16 App Router]
    
    subgraph Data Feeds & AI Engine
        NextApp -->|2. Fetch Real-time Quote & OHLCV| YF[📈 Yahoo Finance API]
        NextApp -->|3. Fetch India GDP & Macro Data| WB[🏛️ World Bank API]
        NextApp -->|4. Send Financial Context JSON| Groq[🤖 Groq AI Engine Llama 3.3 70B]
    end
    
    Groq -->|5. Structured Quantitative Insights| Dashboard[📊 Interactive 7-Module Dashboard]
    Dashboard -->|6. Render TradingView Candlesticks| TV[🕯️ Lightweight Charts v5]
    Dashboard -->|7. Render Financial Bar & Radar Charts| Recharts[📉 Recharts Graphics]
    Dashboard -->|8. Request PDF Download| ServerPDF[📄 Server PDF Stream Endpoint /api/pdf]
    ServerPDF -->|9. Downloads Real PDF File| User
```

### Architecture Breakdown

1. **Web Client**: Built with Next.js 16 (App Router) and React 19, featuring an institutional dark glassmorphism UI system with smooth entrance animations and sticky section navigation.
2. **Market Data Feed (`/api/stock-data`)**: Integrates `yahoo-finance2` to pull real-time quotes, 52-week ranges, key statistics, multi-year financial statements, and 1-year daily OHLCV historical candlestick data.
3. **Macro Engine (`/api/macro`)**: Fetches macroeconomic indicators including India's GDP growth trajectory, inflation backdrop, and interest rate trends from the World Bank API.
4. **AI Quant Engine (`/api/analyze`)**: Sends raw financial metrics to **Groq's `llama-3.3-70b-versatile`** model with strict JSON schema enforcement to generate structured analytical insights across 7 core dimensions.
5. **Server-Side PDF Stream (`/api/pdf`)**: A dedicated Node server route using `@react-pdf/renderer` compiles an 8-page PDF document and streams it with native HTTP headers (`Content-Type: application/pdf` and `Content-Disposition`), ensuring browsers save named `.pdf` files without hash name issues.

---

## 💡 What's Inside Every Research Report?

Each research report is broken down into **7 interactive modules**:

1. 🎯 **Executive Investment Thesis**: Overall analyst verdict (`BUY`, `STRONG BUY`, `HOLD`, `SELL`), 12-month price target, and expected return percentage.
2. 🏛️ **Macroeconomic Context**: India GDP growth charts, inflation rates, interest rate environment, and currency outlook.
3. ⚔️ **Industry Dynamics & Porter's 5 Forces**: Interactive radar chart scoring buyer power, supplier power, competitive rivalry, threat of substitutes, and new entrants.
4. 🏰 **Company Overview & Economic Moat**: Business model breakdown, 4-quadrant SWOT matrix (Strengths, Weaknesses, Opportunities, Threats), management quality, and competitive advantages.
5. 📊 **Financial Analysis & Multiples**: Multi-year revenue vs. net income bar charts, profitability margins, debt-to-equity, liquidity, and efficiency ratios.
6. 🧮 **DCF & Peer Valuation**: Discounted Cash Flow (DCF) intrinsic fair value estimate and relative valuation multiples table comparing key sector competitors.
7. 📈 **Technical Analysis**: Interactive 1-year OHLCV candlestick price chart with volume bars, trend indicators, key support/resistance levels, and oscillator signals.

---

## 💻 Tech Stack

- **Frontend & App Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Vanilla CSS3 (Dark Onyx & Sapphire Glassmorphism design system)
- **AI Engine**: Groq API (`llama-3.3-70b-versatile` in JSON mode)
- **Financial Feeds**: `yahoo-finance2` & World Bank API
- **Chart Engines**: TradingView `lightweight-charts` v5 & Recharts
- **PDF Generation**: `@react-pdf/renderer` (Server-streamed)

---

## 🛠️ How to Run Locally

### 1. Prerequisites
- **Node.js** v18.0.0 or higher
- A free **Groq API Key** (get one at [console.groq.com](https://console.groq.com/))

### 2. Quick Setup

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/equity-ai.git
cd equity-ai

# 2. Install dependencies
npm install

# 3. Create your environment file
echo GROQ_API_KEY=gsk_your_groq_api_key_here > .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to launch the terminal!

---

## 🚀 Deploying to Vercel

The easiest way to host EquityAI live:

1. Push your repository to **GitHub**.
2. Connect your repository to **[Vercel](https://vercel.com/new)**.
3. Add `GROQ_API_KEY` under **Environment Variables**.
4. Hit **Deploy** — your app will be live in ~45 seconds!

---

## ⚖️ Disclaimer

*EquityAI is a quantitative research tool designed for educational and informational purposes. The reports, valuations, and target prices are synthesized by AI models using public market data and should not be taken as professional financial or investment advice. Always consult a qualified SEBI-registered financial advisor before making investment decisions.*
