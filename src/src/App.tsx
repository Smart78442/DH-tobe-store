import { CurrencyProvider, useCurrency, CURRENCIES, CurrencyCode } from './context/CurrencyContext';

function CurrencyTest() {
  const { currency, setCurrency, formatPrice } = useCurrency();
  const samplePriceSAR = 680;

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAF8F5] text-[#1C1917] p-8 flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-serif tracking-widest">D&amp;H — دار دينا وهبة</h1>
      <p className="text-sm text-[#8C7355]">اختبار نظام العملات المتعددة</p>
      <div className="flex flex-wrap gap-2 justify-center">
        {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
          <button
            key={code}
            onClick={() => setCurrency(code)}
            className={`px-4 py-2 rounded border text-sm cursor-pointer ${
              currency === code
                ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                : 'bg-white border-[#E5DEC9]'
            }`}
          >
            {CURRENCIES[code].label}
          </button>
        ))}
      </div>
      <p className="text-xl">
        سعر تجريبي لتوب سوداني: <strong>{formatPrice(samplePriceSAR)}</strong>
      </p>
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <CurrencyTest />
    </CurrencyProvider>
  );
}
