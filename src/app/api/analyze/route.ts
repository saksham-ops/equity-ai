import { NextRequest, NextResponse } from 'next/server';
import { SYSTEM_ANALYST_PROMPT } from '@/lib/constants';
import { StockData, MacroData, ResearchReport } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { stockData, macroData } = body as { stockData: StockData; macroData: MacroData };

    const groqKey = process.env.GROQ_API_KEY?.trim();

    if (!groqKey || groqKey === 'your_groq_api_key_here') {
      return NextResponse.json({ 
        error: 'GROQ_API_KEY not configured', 
        details: 'Please set GROQ_API_KEY in your server environment variables or .env.local file.' 
      }, { status: 401 });
    }
    
    if (!stockData || !macroData) {
      return NextResponse.json({ error: 'Missing required stockData or macroData payload' }, { status: 400 });
    }

    const prompt = `
${SYSTEM_ANALYST_PROMPT}

Analyze the provided financial data to generate a comprehensive equity research report for ${stockData.quote.name} (${stockData.quote.symbol}).

**Data Provided:**
Stock Quote: ${JSON.stringify(stockData.quote, null, 2)}
Company Info: ${JSON.stringify(stockData.company, null, 2)}
Financial Statements:
  Income Statements: ${JSON.stringify(stockData.financials, null, 2)}
  Balance Sheets: ${JSON.stringify(stockData.balanceSheets, null, 2)}
  Cash Flows: ${JSON.stringify(stockData.cashFlows, null, 2)}
Key Ratios: ${JSON.stringify(stockData.ratios, null, 2)}
Macroeconomic Data: ${JSON.stringify(macroData.indicators, null, 2)}

**Instructions:**
Return a valid JSON object strictly matching the structure below:
{
  "meta": { "symbol": "${stockData.quote.symbol}", "companyName": "${stockData.quote.name}", "date": "${new Date().toISOString().split('T')[0]}", "analyst": "Groq AI Equity Engine" },
  "recommendation": "STRONG BUY" | "BUY" | "HOLD" | "SELL" | "STRONG SELL",
  "targetPrice": 100,
  "currentPrice": ${stockData.quote.price},
  "upside": 11.1,
  "sections": {
    "macroAnalysis": { "summary": "...", "indicators": [{"name": "...", "value": "...", "impact": "positive"}], "outlook": "..." },
    "industryAnalysis": { "summary": "...", "marketSize": "...", "growthRate": "...", "porterForces": [{"force": "...", "intensity": "high", "detail": "..."}], "competitiveLandscape": "...", "outlook": "..." },
    "companyOverview": { "summary": "...", "businessModel": "...", "managementQuality": "...", "swot": {"strengths": [], "weaknesses": [], "opportunities": [], "threats": []}, "moat": "..." },
    "financialAnalysis": { "summary": "...", "ratios": [{"name": "...", "value": "...", "benchmark": "...", "verdict": "..."}], "profitability": "...", "leverage": "...", "liquidity": "...", "efficiency": "..." },
    "valuation": { "summary": "...", "dcf": {"fairValue": 100, "assumptions": "..."}, "relativeValuation": [{"metric": "...", "company": "...", "industry": "...", "verdict": "..."}], "peerComparison": [{"company": "...", "pe": "...", "pb": "...", "roe": "...", "marketCap": "..."}] },
    "technicalAnalysis": { "summary": "...", "trend": "...", "supportLevels": [90], "resistanceLevels": [110], "movingAverages": [{"period": "...", "value": 100, "signal": "..."}], "indicators": [{"name": "...", "value": "...", "signal": "bullish"}] },
    "riskAssessment": { "summary": "...", "keyRisks": [{"risk": "...", "severity": "high", "mitigation": "..."}], "investmentThesis": "...", "recommendation": "..." }
  }
}
`;

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: 'You are a senior institutional equity research analyst. Return strict raw JSON only.' },
          { role: 'user', content: prompt }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.2
      })
    });

    if (!groqRes.ok) {
      const errorText = await groqRes.text();
      console.error("Groq API Error Response:", errorText);
      let errorJson: any = {};
      try { errorJson = JSON.parse(errorText); } catch (_) {}
      return NextResponse.json({ 
        error: 'Groq AI request failed', 
        details: errorJson?.error?.message || errorText || 'Invalid response from Groq API'
      }, { status: groqRes.status });
    }

    const data = await groqRes.json();
    const rawText = data?.choices?.[0]?.message?.content;
    if (!rawText) {
      throw new Error('Empty response received from Groq AI API');
    }

    const report: ResearchReport = JSON.parse(rawText);
    return NextResponse.json(report);

  } catch (error: any) {
    console.error("Analyze API Error:", error);
    return NextResponse.json({ 
      error: 'Failed to generate equity analysis', 
      details: error?.message || String(error) 
    }, { status: 500 });
  }
}
