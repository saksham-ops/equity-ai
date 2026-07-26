import { NextRequest, NextResponse } from 'next/server';
import { GEMINI_SYSTEM_PROMPT } from '@/lib/constants';
import { StockData, MacroData, ResearchReport } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { stockData, macroData } = body as { stockData: StockData, macroData: MacroData };

    const rawGroqKey = process.env.GROQ_API_KEY?.trim();
    const rawGeminiKey = process.env.GEMINI_API_KEY?.trim();
    
    const groqKey = (rawGroqKey && rawGroqKey !== 'your_groq_api_key_here') ? rawGroqKey : null;
    const geminiKey = (rawGeminiKey && rawGeminiKey !== 'your_gemini_api_key_here') ? rawGeminiKey : null;

    const apiKey = groqKey || geminiKey;

    if (!apiKey) {
      return NextResponse.json({ 
        error: 'GROQ_API_KEY not configured', 
        details: 'Please set GROQ_API_KEY in .env.local on the server.' 
      }, { status: 401 });
    }
    
    if (!stockData || !macroData) {
      return NextResponse.json({ error: 'Missing stockData or macroData' }, { status: 400 });
    }

    const prompt = `
${GEMINI_SYSTEM_PROMPT || "You are a senior equity research analyst."}

Analyze the provided financial and macroeconomic data to generate a comprehensive equity research report for ${stockData.quote.name} (${stockData.quote.symbol}).

**Data Provided:**
Stock Quote: ${JSON.stringify(stockData.quote, null, 2)}
Company Info: ${JSON.stringify(stockData.company, null, 2)}
Financials (Last few periods):
  Income Statements: ${JSON.stringify(stockData.financials, null, 2)}
  Balance Sheets: ${JSON.stringify(stockData.balanceSheets, null, 2)}
  Cash Flows: ${JSON.stringify(stockData.cashFlows, null, 2)}
Key Ratios: ${JSON.stringify(stockData.ratios, null, 2)}
Macroeconomic Data: ${JSON.stringify(macroData.indicators, null, 2)}

**Instructions:**
Return a valid JSON object representing a ResearchReport. Include exactly the following structure:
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

Ensure the output is strictly valid JSON without any markdown formatting wrappers.
`;

    // 1. Primary: Call Groq API
    if (groqKey) {
      const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${groqKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'You are an institutional equity research analyst. Return strict JSON only.' },
            { role: 'user', content: prompt }
          ],
          response_format: { type: 'json_object' },
          temperature: 0.2
        })
      });

      if (!groqRes.ok) {
        const errorText = await groqRes.text();
        console.error("Groq API error response:", errorText);
        let errorJson: any = {};
        try { errorJson = JSON.parse(errorText); } catch (_) {}
        return NextResponse.json({ 
          error: 'Groq API request failed', 
          details: errorJson?.error?.message || errorText || 'Invalid response from Groq API'
        }, { status: groqRes.status });
      }

      const data = await groqRes.json();
      const rawText = data?.choices?.[0]?.message?.content;
      if (!rawText) {
        throw new Error('Received empty response payload from Groq API');
      }

      const report: ResearchReport = JSON.parse(rawText);
      return NextResponse.json(report);
    }

    // Fallback: Google Gemini API if Gemini Key provided
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(geminiKey!);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const result = await model.generateContent(prompt);
    let textResult = result.response.text().trim();

    if (textResult.startsWith('```json')) {
      textResult = textResult.substring(7);
    } else if (textResult.startsWith('```')) {
      textResult = textResult.substring(3);
    }
    if (textResult.endsWith('```')) {
      textResult = textResult.substring(0, textResult.length - 3);
    }
    textResult = textResult.trim();

    const report: ResearchReport = JSON.parse(textResult);
    return NextResponse.json(report);

  } catch (error: any) {
    console.error("Analyze API Error:", error);
    return NextResponse.json({ 
      error: 'Failed to generate analysis', 
      details: error?.message || String(error) 
    }, { status: 500 });
  }
}

