import { NextRequest, NextResponse } from 'next/server';

let macroCache: { data: any, timestamp: number } | null = null;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export async function GET(request: NextRequest) {
  try {
    if (macroCache && Date.now() - macroCache.timestamp < CACHE_TTL_MS) {
      return NextResponse.json(macroCache.data);
    }

    const fetchWbData = async (url: string) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to fetch ${url}`);
      return await res.json();
    };

    const [gdpRes, inflationRes, interestRes] = await Promise.all([
      fetchWbData('http://api.worldbank.org/v2/country/IND/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=10'),
      fetchWbData('http://api.worldbank.org/v2/country/IND/indicator/FP.CPI.TOTL.ZG?format=json&per_page=10'),
      fetchWbData('http://api.worldbank.org/v2/country/IND/indicator/FR.INR.RINR?format=json&per_page=10')
    ]);

    const extractTimeSeries = (data: any[]) => {
      if (!Array.isArray(data) || data.length < 2 || !Array.isArray(data[1])) return [];
      return data[1]
        .filter(item => item.value !== null)
        .map(item => ({
          date: item.date,
          value: item.value
        }))
        .sort((a, b) => Number(a.date) - Number(b.date));
    };

    const gdpSeries = extractTimeSeries(gdpRes);
    const inflationSeries = extractTimeSeries(inflationRes);
    const interestSeries = extractTimeSeries(interestRes);

    const createIndicator = (name: string, series: any[], higherIsBetter: boolean) => {
      if (series.length < 2) return null;
      const current = series[series.length - 1];
      const previous = series[series.length - 2];
      const change = current.value - previous.value;
      let impact = 'neutral';
      if (change > 0) impact = higherIsBetter ? 'positive' : 'negative';
      else if (change < 0) impact = higherIsBetter ? 'negative' : 'positive';

      return {
        name,
        value: current.value,
        previousValue: previous.value,
        change,
        impact
      };
    };

    const indicators = [
      createIndicator('GDP Growth (%)', gdpSeries, true),
      createIndicator('Inflation CPI (%)', inflationSeries, false),
      createIndicator('Real Interest Rate (%)', interestSeries, false)
    ].filter(Boolean);

    const macroData = {
      indicators,
      timeSeries: {
        gdp: gdpSeries,
        inflation: inflationSeries,
        interestRate: interestSeries
      }
    };

    macroCache = { data: macroData, timestamp: Date.now() };

    return NextResponse.json(macroData);
  } catch (error) {
    console.error("Macro API Error:", error);
    return NextResponse.json({ error: 'Failed to fetch macro data' }, { status: 500 });
  }
}
