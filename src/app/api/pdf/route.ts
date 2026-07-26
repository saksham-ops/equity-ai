import { NextRequest, NextResponse } from 'next/server';
import { pdf } from '@react-pdf/renderer';
import { PDFDocument } from '@/components/PDFDocument';

export async function POST(request: NextRequest) {
  try {
    let report: any;
    let stockData: any;

    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data') || contentType.includes('application/x-www-form-urlencoded')) {
      const formData = await request.formData();
      const rawData = formData.get('data') as string;
      if (rawData) {
        const parsed = JSON.parse(rawData);
        report = parsed.report;
        stockData = parsed.stockData;
      }
    } else {
      const body = await request.json();
      report = body.report;
      stockData = body.stockData;
    }

    if (!report || !stockData) {
      return NextResponse.json({ error: 'Report and StockData are required' }, { status: 400 });
    }

    const cleanSymbol = (stockData?.quote?.symbol || 'STOCK').replace(/[^a-zA-Z0-9]/g, '_');
    const fileName = `${cleanSymbol}_Equity_Research_Report.pdf`;

    // Call PDFDocument component directly to build the Document tree for @react-pdf/renderer
    const docElement = PDFDocument({ report, stockData });
    const stream = await pdf(docElement as any).toBuffer();

    const chunks: Uint8Array[] = [];
    for await (const chunk of stream as any) {
      chunks.push(chunk instanceof Uint8Array ? chunk : Buffer.from(chunk));
    }
    const pdfBuffer = Buffer.concat(chunks);

    return new NextResponse(pdfBuffer as any, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Content-Length': String(pdfBuffer.length),
        'Cache-Control': 'no-cache'
      }
    });
  } catch (error: any) {
    console.error('PDF Server Route Error:', error);
    return NextResponse.json({ error: 'Failed to render PDF report on server', details: error.message }, { status: 500 });
  }
}
