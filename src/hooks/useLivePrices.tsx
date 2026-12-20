import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { mockStocks } from '@/data/stocks';
import { createMockPriceSocket } from '@/services/mockSocket';
import type { PriceDirection, SocketStatus, Stock } from '@/types/stock';

const FLASH_DURATION_MS = 900;

interface LivePricesContextValue {
  stocks: Stock[];
  status: SocketStatus;
  priceDirections: Record<string, PriceDirection>;
}

const LivePricesContext = createContext<LivePricesContextValue | null>(null);

function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

// Derive baseline previous close from initial snapshot so live ticks recalculate daily change accurately
const PREVIOUS_CLOSES: Record<string, number> = Object.fromEntries(
  mockStocks.map((stock) => [stock.symbol, stock.price - stock.change]),
);

const INITIAL_PRICES: Record<string, number> = Object.fromEntries(
  mockStocks.map((stock) => [stock.symbol, stock.price]),
);

const STOCK_SYMBOLS = mockStocks.map((stock) => stock.symbol);

export function LivePricesProvider({ children }: { children: ReactNode }) {
  const [stocks, setStocks] = useState<Stock[]>(mockStocks);
  const [status, setStatus] = useState<SocketStatus>('connected');
  const [priceDirections, setPriceDirections] = useState<Record<string, PriceDirection>>({});
  const flashTimersRef = useRef<Record<string, number>>({});
  const pricesRef = useRef<Record<string, number>>({ ...INITIAL_PRICES });

  useEffect(() => {
    pricesRef.current = { ...INITIAL_PRICES };
    const socket = createMockPriceSocket(INITIAL_PRICES);
    const timers = flashTimersRef.current;

    const subscription = socket.subscribe(
      STOCK_SYMBOLS,
      (updates) => {
        const updateMap = new Map(updates.map((u) => [u.symbol, u.price]));
        const nextDirections: Record<string, PriceDirection> = {};

        updates.forEach(({ symbol, price }) => {
          const prevPrice = pricesRef.current[symbol];
          if (typeof prevPrice === 'number' && price !== prevPrice) {
            nextDirections[symbol] = price > prevPrice ? 'up' : 'down';
            pricesRef.current[symbol] = price;
          }
        });

        setStocks((prevStocks) =>
          prevStocks.map((stock) => {
            const nextPrice = updateMap.get(stock.symbol);
            if (typeof nextPrice !== 'number' || nextPrice === stock.price) {
              return stock;
            }

            const prevClose = PREVIOUS_CLOSES[stock.symbol] ?? stock.price - stock.change;
            const change = roundToTwo(nextPrice - prevClose);
            const changePercent =
              prevClose > 0 ? roundToTwo((change / prevClose) * 100) : stock.changePercent;

            // Replace the final point in place so the sparkline tracks live ticks without growing
            const nextSparkline =
              stock.sparkline.length > 0
                ? [...stock.sparkline.slice(0, -1), nextPrice]
                : [nextPrice];

            return {
              ...stock,
              price: nextPrice,
              change,
              changePercent,
              sparkline: nextSparkline,
            };
          }),
        );

        const changedSymbols = Object.keys(nextDirections);
        if (changedSymbols.length > 0) {
          setPriceDirections((prev) => ({ ...prev, ...nextDirections }));

          changedSymbols.forEach((symbol) => {
            const existingTimer = timers[symbol];
            if (existingTimer) {
              window.clearTimeout(existingTimer);
            }

            timers[symbol] = window.setTimeout(() => {
              setPriceDirections((prev) => ({ ...prev, [symbol]: null }));
              delete timers[symbol];
            }, FLASH_DURATION_MS);
          });
        }
      },
      setStatus,
    );

    return () => {
      subscription.unsubscribe();
      Object.values(timers).forEach((timerId) => window.clearTimeout(timerId));
      Object.keys(timers).forEach((key) => delete timers[key]);
    };
  }, []);

  return (
    <LivePricesContext.Provider value={{ stocks, status, priceDirections }}>
      {children}
    </LivePricesContext.Provider>
  );
}

export function useLivePrices(): LivePricesContextValue {
  const context = useContext(LivePricesContext);
  if (!context) {
    throw new Error('useLivePrices must be used within a LivePricesProvider');
  }
  return context;
}
