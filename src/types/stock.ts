export type StockCategory =
  | 'Technology'
  | 'Finance'
  | 'Healthcare'
  | 'Consumer'
  | 'Energy';

export type TimeRange = '1D' | '1W' | '1M' | '1Y' | 'ALL';

export interface PricePoint {
  timestamp: string;
  price: number;
}

export interface Stock {
  symbol: string;
  name: string;
  logo: string;
  exchange: string;
  category: StockCategory;
  price: number;
  change: number;
  changePercent: number;
  marketCap: number;
  volume: number;
  high52Week: number;
  low52Week: number;
  sparkline: number[];
  description: string;
}

export type StockHistory = Record<TimeRange, PricePoint[]>;

export interface WatchlistState {
  symbols: string[];
}

export type SocketStatus = 'connected' | 'disconnected';

export type PriceDirection = 'up' | 'down' | null;

export interface PriceUpdate {
  symbol: string;
  price: number;
  timestamp: string;
}
