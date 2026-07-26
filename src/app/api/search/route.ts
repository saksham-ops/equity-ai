import { NextRequest, NextResponse } from 'next/server';
import YahooFinance from 'yahoo-finance2';

const yf = new YahooFinance();

export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get('q');
    
    if (!q) {
      return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
    }

    let results: any[] = [];
    
    try {
      const searchResult: any = await yf.search(q);
      const quotes = searchResult?.quotes || [];
      const filtered = quotes.filter((item: any) => 
        item.symbol && (item.symbol.endsWith('.NS') || item.symbol.endsWith('.BO'))
      );
      
      results = filtered.map((item: any) => ({
        symbol: item.symbol,
        name: item.shortname || item.longname || item.symbol,
        exchange: item.symbol.endsWith('.NS') ? 'NSE' : 'BSE',
        type: item.quoteType || 'EQUITY'
      }));
    } catch (error) {
      console.warn("Yahoo finance search failed:", error);
    }

    // If no .NS/.BO results, try appending .NS to search query
    if (results.length === 0) {
      try {
        const searchResult: any = await yf.search(q + '.NS');
        const quotes = searchResult?.quotes || [];
        const filtered = quotes.filter((item: any) => 
          item.symbol && (item.symbol.endsWith('.NS') || item.symbol.endsWith('.BO'))
        );
        results = filtered.map((item: any) => ({
          symbol: item.symbol,
          name: item.shortname || item.longname || item.symbol,
          exchange: item.symbol.endsWith('.NS') ? 'NSE' : 'BSE',
          type: item.quoteType || 'EQUITY'
        }));
      } catch (error) {
        console.warn("Yahoo finance .NS search failed:", error);
      }
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error("Search API Error:", error);
    return NextResponse.json({ error: 'Failed to perform search' }, { status: 500 });
  }
}
