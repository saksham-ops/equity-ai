'use client';

import { useState, useEffect, useRef } from 'react';
import { SearchResult } from '@/lib/types';

interface SearchBarProps {
  onSelect: (stock: SearchResult) => void;
  disabled?: boolean;
}

export default function SearchBar({ onSelect, disabled }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchStocks = async () => {
      if (query.length < 2) {
        setResults([]);
        setIsOpen(false);
        return;
      }

      setIsLoading(true);
      setIsOpen(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
          setSelectedIndex(-1);
        } else {
          setResults([]);
        }
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchStocks, 280);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === 'Enter' && selectedIndex >= 0 && selectedIndex < results.length) {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleSelect = (stock: SearchResult) => {
    setQuery('');
    setIsOpen(false);
    onSelect(stock);
  };

  return (
    <div className="search-container" ref={containerRef} style={{ position: 'relative', width: '100%', maxWidth: '640px', margin: '0 auto' }}>
      <div style={{ position: 'relative' }}>
        <svg 
          style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}
          width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>

        <input
          type="text"
          className="search-input"
          style={{ 
            width: '100%', 
            padding: '14px 100px 14px 44px', 
            borderRadius: '10px', 
            border: '1px solid rgba(255, 255, 255, 0.12)', 
            background: '#111827', 
            color: '#f8fafc',
            fontSize: '0.95rem',
            fontFamily: "'Inter', sans-serif",
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
            outline: 'none',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
          }}
          placeholder="Search by Ticker or Company Name (e.g. RELIANCE, TCS, INFY)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={(e) => { 
            e.currentTarget.style.borderColor = '#2563eb';
            if (query.length >= 2) setIsOpen(true); 
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
          }}
          disabled={disabled}
        />

        <div style={{
          position: 'absolute',
          right: '14px',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          padding: '2px 8px',
          borderRadius: '4px',
          backgroundColor: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          fontSize: '0.7rem',
          fontFamily: "'JetBrains Mono', monospace",
          color: '#64748b'
        }}>
          SEARCH
        </div>
      </div>

      {isOpen && (query.length >= 2) && (
        <div className="search-dropdown" style={{ 
          position: 'absolute', 
          top: '100%', 
          left: 0, 
          right: 0, 
          marginTop: '6px', 
          background: '#162032', 
          borderRadius: '10px', 
          border: '1px solid rgba(255, 255, 255, 0.12)', 
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.6)', 
          zIndex: 100,
          overflow: 'hidden'
        }}>
          {isLoading ? (
            <div style={{ padding: '16px', textAlign: 'center', color: '#94a3b8', fontSize: '0.875rem' }}>
              Scanning Exchange Directory...
            </div>
          ) : results.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxHeight: '320px', overflowY: 'auto' }}>
              {results.map((stock, index) => (
                <li
                  key={stock.symbol}
                  className={`search-item ${index === selectedIndex ? 'selected' : ''}`}
                  onClick={() => handleSelect(stock)}
                  style={{
                    padding: '12px 18px',
                    cursor: 'pointer',
                    background: index === selectedIndex ? 'rgba(37, 99, 235, 0.18)' : 'transparent',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    transition: 'background 0.15s ease'
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong style={{ color: '#f8fafc', fontSize: '0.92rem', display: 'block', fontWeight: 600 }}>{stock.name}</strong>
                      <span style={{ color: '#0284c7', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.78rem', fontWeight: 500 }}>{stock.symbol}</span>
                    </div>
                    <span className="exchange-badge" style={{ 
                      fontSize: '0.68rem', 
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 600,
                      padding: '3px 8px', 
                      borderRadius: '4px', 
                      background: 'rgba(255, 255, 255, 0.06)', 
                      color: '#94a3b8',
                      border: '1px solid rgba(255, 255, 255, 0.08)' 
                    }}>
                      {stock.exchange || 'NSE'}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div style={{ padding: '16px', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
              No matching tickers found for "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}

