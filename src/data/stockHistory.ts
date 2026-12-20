import { mockStocks } from '@/data/stocks';
import type { PricePoint, Stock, StockHistory } from '@/types/stock';

const LABELS_1D = ['09:30', '10:30', '11:30', '12:30', '13:30', '14:30', '15:30', '16:00'];
const LABELS_1W = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const LABELS_1M = ['Day 1', 'Day 4', 'Day 7', 'Day 10', 'Day 13', 'Day 16', 'Day 19', 'Day 22', 'Day 26', 'Day 30'];
const LABELS_1Y = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LABELS_ALL = ['2020', '2021', '2022', '2023', '2024', '2025', '2026'];

function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function buildSeries(
  labels: string[],
  startPrice: number,
  endPrice: number,
  minPrice: number,
  maxPrice: number,
  seed: number,
  volatility: number,
): PricePoint[] {
  const lastIndex = labels.length - 1;

  return labels.map((timestamp, index) => {
    if (index === lastIndex) {
      return { timestamp, price: endPrice };
    }

    const progress = index / lastIndex;
    const basePrice = startPrice + (endPrice - startPrice) * progress;
    const wave = Math.sin((index + 1) * 1.4 + seed) * volatility;
    const price = clamp(basePrice + basePrice * wave, minPrice, maxPrice);

    return {
      timestamp,
      price: roundToTwo(price),
    };
  });
}

function createStockHistory(stock: Stock, index: number): StockHistory {
  const seed = index + 1;
  const openPrice = Math.max(stock.price - stock.change, 1);

  return {
    '1D': buildSeries(
      LABELS_1D,
      openPrice,
      stock.price,
      stock.low52Week,
      stock.high52Week,
      seed,
      0.008,
    ),
    '1W': buildSeries(
      LABELS_1W,
      stock.sparkline[0] ?? openPrice,
      stock.price,
      stock.low52Week,
      stock.high52Week,
      seed + 2,
      0.015,
    ),
    '1M': buildSeries(
      LABELS_1M,
      stock.price * (stock.change >= 0 ? 0.94 : 1.05),
      stock.price,
      stock.low52Week,
      stock.high52Week,
      seed + 4,
      0.025,
    ),
    '1Y': buildSeries(
      LABELS_1Y,
      stock.low52Week + (stock.price - stock.low52Week) * 0.25,
      stock.price,
      stock.low52Week,
      stock.high52Week,
      seed + 6,
      0.06,
    ),
    ALL: buildSeries(
      LABELS_ALL,
      stock.low52Week * 0.6,
      stock.price,
      stock.low52Week * 0.45,
      stock.high52Week * 1.05,
      seed + 8,
      0.1,
    ),
  };
}

export const mockStockHistory: Record<string, StockHistory> = Object.fromEntries(
  mockStocks.map((stock, index) => [stock.symbol, createStockHistory(stock, index)]),
);
