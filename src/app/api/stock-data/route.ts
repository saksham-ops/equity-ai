import { NextRequest, NextResponse } from 'next/server';
import YahooFinance from 'yahoo-finance2';

const yf = new YahooFinance();
import { StockData, StockQuote, CompanyInfo, FinancialStatement, BalanceSheet, CashFlow, KeyRatios, HistoricalPrice } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const symbol = request.nextUrl.searchParams.get('symbol');
    if (!symbol) {
      return NextResponse.json({ error: 'Symbol parameter is required' }, { status: 400 });
    }

    const queryOptions = {
      modules: ['price', 'summaryDetail', 'financialData', 'defaultKeyStatistics', 'incomeStatementHistory', 'balanceSheetHistory', 'cashflowStatementHistory', 'assetProfile', 'recommendationTrend', 'earnings'] as any
    };

    const quoteSummary: any = await yf.quoteSummary(symbol, queryOptions);
    
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    let historicalPrices: HistoricalPrice[] = [];
    try {
      const chartResult: any = await yf.chart(symbol, {
        period1: oneYearAgo,
        interval: '1d'
      });
      if (chartResult && Array.isArray(chartResult.quotes)) {
        historicalPrices = chartResult.quotes.map((h: any) => ({
          time: typeof h.date === 'string' ? h.date : (h.date?.toISOString ? h.date.toISOString() : new Date(h.date || Date.now()).toISOString()),
          open: h.open ?? 0,
          high: h.high ?? 0,
          low: h.low ?? 0,
          close: h.close ?? 0,
          volume: h.volume ?? 0
        }));
      }
    } catch (chartErr) {
      console.warn("Chart fetch warning:", chartErr);
    }

    const quote: StockQuote = {
      symbol,
      name: quoteSummary.price?.shortName || symbol,
      price: quoteSummary.price?.regularMarketPrice ?? 0,
      change: quoteSummary.price?.regularMarketChange ?? 0,
      changePercent: (quoteSummary.price?.regularMarketChangePercent ?? 0) * 100,
      previousClose: quoteSummary.price?.regularMarketPreviousClose ?? 0,
      open: quoteSummary.price?.regularMarketOpen ?? 0,
      dayHigh: quoteSummary.price?.regularMarketDayHigh ?? 0,
      dayLow: quoteSummary.price?.regularMarketDayLow ?? 0,
      fiftyTwoWeekHigh: quoteSummary.summaryDetail?.fiftyTwoWeekHigh ?? 0,
      fiftyTwoWeekLow: quoteSummary.summaryDetail?.fiftyTwoWeekLow ?? 0,
      volume: quoteSummary.summaryDetail?.volume ?? 0,
      avgVolume: quoteSummary.summaryDetail?.averageVolume ?? 0,
      marketCap: quoteSummary.price?.marketCap ?? 0,
      beta: quoteSummary.summaryDetail?.beta ?? 0,
      exchange: quoteSummary.price?.exchangeName ?? '',
      currency: quoteSummary.price?.currency ?? 'USD'
    };

    const company: CompanyInfo = {
      name: quoteSummary.price?.shortName || symbol,
      symbol: symbol,
      sector: quoteSummary.assetProfile?.sector || 'Unknown',
      industry: quoteSummary.assetProfile?.industry || 'Unknown',
      description: quoteSummary.assetProfile?.longBusinessSummary || '',
      website: quoteSummary.assetProfile?.website || '',
      employees: quoteSummary.assetProfile?.fullTimeEmployees || 0,
      founded: '',
      headquarters: `${quoteSummary.assetProfile?.city || ''}, ${quoteSummary.assetProfile?.country || ''}`
    };

    const financials: FinancialStatement[] = (quoteSummary.incomeStatementHistory?.incomeStatementHistory || []).map((inc: any) => ({
      date: inc.endDate?.toISOString ? inc.endDate.toISOString() : String(inc.endDate || ''),
      revenue: inc.totalRevenue || 0,
      costOfRevenue: inc.costOfRevenue || 0,
      grossProfit: inc.grossProfit || 0,
      operatingExpenses: (inc.totalOperatingExpenses || 0) - (inc.costOfRevenue || 0),
      operatingIncome: inc.operatingIncome || 0,
      netIncome: inc.netIncome || 0,
      ebitda: inc.ebit || 0,
      eps: 0
    }));

    const balanceSheets: BalanceSheet[] = (quoteSummary.balanceSheetHistory?.balanceSheetStatements || []).map((bal: any) => ({
      date: bal.endDate?.toISOString ? bal.endDate.toISOString() : String(bal.endDate || ''),
      totalAssets: bal.totalAssets || 0,
      totalLiabilities: bal.totalLiab || 0,
      totalEquity: bal.totalStockholderEquity || 0,
      cash: bal.cash || 0,
      totalDebt: bal.shortLongTermDebt || 0,
      currentAssets: bal.totalCurrentAssets || 0,
      currentLiabilities: bal.totalCurrentLiabilities || 0
    }));

    const cashFlows: CashFlow[] = (quoteSummary.cashflowStatementHistory?.cashflowStatements || []).map((cf: any) => ({
      date: cf.endDate?.toISOString ? cf.endDate.toISOString() : String(cf.endDate || ''),
      operatingCashFlow: cf.totalCashFromOperatingActivities || 0,
      capitalExpenditure: cf.capitalExpenditures || 0,
      freeCashFlow: (cf.totalCashFromOperatingActivities || 0) + (cf.capitalExpenditures || 0),
      dividendsPaid: cf.dividendsPaid || 0
    }));

    const ratios: KeyRatios = {
      pe: quoteSummary.summaryDetail?.trailingPE ?? null,
      forwardPe: quoteSummary.summaryDetail?.forwardPE ?? null,
      pb: quoteSummary.defaultKeyStatistics?.priceToBook ?? null,
      ps: quoteSummary.summaryDetail?.priceToSalesTrailing12Months ?? null,
      peg: quoteSummary.defaultKeyStatistics?.pegRatio ?? null,
      roe: quoteSummary.financialData?.returnOnEquity ?? null,
      roce: null,
      debtToEquity: quoteSummary.financialData?.debtToEquity ?? null,
      currentRatio: quoteSummary.financialData?.currentRatio ?? null,
      dividendYield: quoteSummary.summaryDetail?.dividendYield ?? null,
      earningsGrowth: quoteSummary.financialData?.earningsGrowth ?? null,
      revenueGrowth: quoteSummary.financialData?.revenueGrowth ?? null,
      profitMargin: quoteSummary.financialData?.profitMargins ?? null,
      operatingMargin: quoteSummary.financialData?.operatingMargins ?? null,
      grossMargin: quoteSummary.financialData?.grossMargins ?? null
    };

    const stockData: StockData = {
      quote,
      company,
      financials,
      balanceSheets,
      cashFlows,
      ratios,
      historicalPrices
    };

    return NextResponse.json(stockData);
  } catch (error: any) {
    console.error("Stock Data API Error:", error);
    return NextResponse.json({ 
      error: 'Failed to fetch stock data', 
      details: error?.message || String(error) 
    }, { status: 500 });
  }
}
