import type { PriceUpdate, SocketStatus } from '@/types/stock';

export interface MockSocketSubscription {
  unsubscribe: () => void;
}

type UpdateHandler = (updates: PriceUpdate[]) => void;
type StatusHandler = (status: SocketStatus) => void;

const UPDATE_INTERVAL_MS = 2500;
const MAX_TICK_PERCENT = 0.0025; // ±0.25% for small, realistic ticks

function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

export function createMockPriceSocket(initialPrices: Record<string, number>) {
  const currentPrices: Record<string, number> = { ...initialPrices };

  function subscribe(
    symbols: string[],
    onUpdate: UpdateHandler,
    onStatusChange: StatusHandler,
  ): MockSocketSubscription {
    if (symbols.length === 0) {
      onStatusChange('disconnected');
      return { unsubscribe: () => {} };
    }

    onStatusChange('connected');

    const intervalId = window.setInterval(() => {
      const count = Math.min(symbols.length, Math.random() < 0.5 ? 2 : 3);
      const selected = new Set<string>();

      while (selected.size < count) {
        const randomIndex = Math.floor(Math.random() * symbols.length);
        const symbol = symbols[randomIndex];
        if (symbol) {
          selected.add(symbol);
        }
      }

      const timestamp = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      const updates: PriceUpdate[] = [];

      selected.forEach((symbol) => {
        const prevPrice = currentPrices[symbol];
        if (typeof prevPrice !== 'number') return;

        const changeRatio = (Math.random() * 2 - 1) * MAX_TICK_PERCENT;
        // Clamp to $0.01 to avoid zero/negative prices, and emit only when the rounded value changes
        const nextPrice = Math.max(0.01, roundToTwo(prevPrice * (1 + changeRatio)));

        if (nextPrice !== prevPrice) {
          currentPrices[symbol] = nextPrice;
          updates.push({ symbol, price: nextPrice, timestamp });
        }
      });

      if (updates.length > 0) {
        onUpdate(updates);
      }
    }, UPDATE_INTERVAL_MS);

    return {
      unsubscribe: () => {
        window.clearInterval(intervalId);
        onStatusChange('disconnected');
      },
    };
  }

  return { subscribe };
}
