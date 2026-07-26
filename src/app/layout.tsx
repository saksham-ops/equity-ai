import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'EquityAI | AI-Powered Equity Research Reports',
  description: 'Generate comprehensive equity research reports for Indian stocks (BSE/NSE) powered by AI. Includes macro analysis, industry analysis, financial analysis, valuation, and investment recommendations.',
  keywords: 'equity research, stock analysis, BSE, NSE, Indian stocks, AI analysis, financial reports',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
