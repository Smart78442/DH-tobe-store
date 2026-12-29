import React, { createContext, useContext, useState, useEffect } from 'react';

export type CurrencyCode = 'SAR' | 'USD' | 'AED' | 'SDG' | 'GBP' | 'EUR';

interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rate: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  SAR: { code: 'SAR', symbol: 'ر.س', label: 'السعودية (SAR)', rate: 1 },
  USD: { code: 'USD', symbol: '$', label: 'عالمي (USD)', rate: 0.27 },
  AED: { code: 'AED', symbol: 'د.إ', label: 'الإمارات (AED)', rate: 0.98 },
  SDG: { code: 'SDG', symbol: 'ج.س', label: 'السودان (SDG)', rate: 640 },
  GBP: { code: 'GBP', symbol: '£', label: 'بريطانيا (GBP)', rate: 0.21 },
  EUR: { code: 'EUR', symbol: '€', label: 'أوروبا (EUR)', rate: 0.25 },
};

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (priceInSAR: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('dh_currency') as CurrencyCode;
    return saved && CURRENCIES[saved] ? saved : 'SAR';
  });

  useEffect(() => {
    localStorage.setItem('dh_currency', currency);
  }, [currency]);

  const setCurrency = (code: CurrencyCode) => setCurrencyState(code);

  const formatPrice = (priceInSAR: number) => {
    const info = CURRENCIES[currency];
    const converted = priceInSAR * info.rate;
    const formatted =
      currency === 'SDG'
        ? Math.round(converted).toLocaleString('en-US')
        : converted.toLocaleString('en-US', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          });

    return currency === 'USD' || currency === 'GBP' || currency === 'EUR'
      ? `${info.symbol}${formatted}`
      : `${formatted} ${info.symbol}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used within CurrencyProvider');
  return context;
};
