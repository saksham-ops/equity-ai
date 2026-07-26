export const formatNumber = (value: number): string => {
  if (isNaN(value)) return '-';
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(value);
};

export const formatLargeNumber = (value: number): string => {
  if (isNaN(value)) return '-';
  
  const abs = Math.abs(value);
  if (abs >= 1e7) {
    return `${(value / 1e7).toFixed(2)} Cr`;
  } else if (abs >= 1e5) {
    return `${(value / 1e5).toFixed(2)} Lakh`;
  } else {
    return formatNumber(value);
  }
};

export const formatCurrency = (value: number, currency: string = 'INR'): string => {
  if (isNaN(value)) return '-';
  
  const abs = Math.abs(value);
  const symbol = currency === 'INR' ? '₹' : (currency === 'USD' ? '$' : currency);

  if (abs >= 1e7) {
    return `${symbol}${(value / 1e7).toFixed(2)} Cr`;
  } else if (abs >= 1e5) {
    return `${symbol}${(value / 1e5).toFixed(2)} Lakh`;
  } else {
    return `${symbol}${new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(value)}`;
  }
};

export const formatPercent = (value: number): string => {
  if (isNaN(value)) return '-';
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
};

export const formatDate = (dateStr: string): string => {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
};

export const formatMarketCap = (value: number): string => {
  if (isNaN(value)) return '-';
  
  const abs = Math.abs(value);
  
  if (abs >= 1e12) {
    return `₹${(value / 1e12).toFixed(2)} Lakh Cr`;
  } else if (abs >= 1e7) {
    return `₹${(value / 1e7).toFixed(2)} Cr`;
  }
  
  return formatCurrency(value);
};

export const getChangeColor = (value: number): string => {
  if (isNaN(value)) return 'var(--color-neutral)';
  if (value > 0) return 'var(--color-bullish)';
  if (value < 0) return 'var(--color-bearish)';
  return 'var(--color-neutral)';
};

export const getRecommendationColor = (rec: string): string => {
  const normalized = rec.toUpperCase();
  switch (normalized) {
    case 'STRONG BUY':
    case 'BUY':
      return 'var(--color-bullish)';
    case 'STRONG SELL':
    case 'SELL':
      return 'var(--color-bearish)';
    default:
      return 'var(--color-neutral)';
  }
};

export const formatRatio = (value: number | null | undefined): string => {
  if (value === null || value === undefined || isNaN(value)) return '-';
  return value.toFixed(2);
};

export const formatPrice = (value: number | null | undefined, currency: string = 'INR'): string => {
  if (value === null || value === undefined || isNaN(value)) return '-';
  return formatCurrency(value, currency);
};

export const formatChange = (value: number | null | undefined): string => {
  if (value === null || value === undefined || isNaN(value)) return '-';
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${formatNumber(value)}`;
};
