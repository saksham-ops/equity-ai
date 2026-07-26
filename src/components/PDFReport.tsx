'use client';

import React from 'react';
import { ResearchReport, StockData } from '@/lib/types';
export { PDFDocument } from './PDFDocument';

export const PDFDownloadButton = ({ report, stockData }: { report: ResearchReport; stockData: StockData }) => {
  const [isClient, setIsClient] = React.useState(false);
  const [isGenerating, setIsGenerating] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const handleDownload = () => {
    if (isGenerating) return;
    setIsGenerating(true);

    try {
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = '/api/pdf';

      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = 'data';
      input.value = JSON.stringify({ report, stockData });

      form.appendChild(input);
      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);
    } catch (err) {
      console.error('PDF Generation Error:', err);
      alert('Failed to download PDF report. Please try again.');
    } finally {
      setTimeout(() => setIsGenerating(false), 2000);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isGenerating}
      style={{
        padding: '14px 32px',
        backgroundColor: '#2563eb',
        color: '#ffffff',
        border: 'none',
        borderRadius: '10px',
        fontWeight: 700,
        fontSize: '1rem',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        cursor: isGenerating ? 'wait' : 'pointer',
        boxShadow: '0 4px 16px rgba(37, 99, 235, 0.4)',
        transition: 'all 0.15s ease'
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
      {isGenerating ? 'Generating PDF...' : 'Download PDF Research Report'}
    </button>
  );
};
