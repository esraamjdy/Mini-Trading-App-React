import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Toast } from '@/components/common/Toast/Toast';
import type { WatchlistState } from '@/types/stock';

const STORAGE_KEY = 'sarwa-mini-watchlist';

interface WatchlistContextValue {
  symbols: string[];
  isInWatchlist: (symbol: string) => boolean;
  toggleWatchlist: (symbol: string) => void;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);

function normalizeSymbols(items: unknown[]): string[] {
  const valid = items
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim().toUpperCase());

  return Array.from(new Set(valid));
}

function loadWatchlist(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);

    // Support both legacy plain string[] and current { symbols: string[] } storage formats
    if (Array.isArray(parsed)) {
      return normalizeSymbols(parsed);
    }

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'symbols' in parsed &&
      Array.isArray((parsed as WatchlistState).symbols)
    ) {
      return normalizeSymbols((parsed as WatchlistState).symbols);
    }

    return [];
  } catch {
    return [];
  }
}

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [symbols, setSymbols] = useState<string[]>(loadWatchlist);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const state: WatchlistState = { symbols };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [symbols]);

  useEffect(() => {
    if (!toastMessage) return;

    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const isInWatchlist = (symbol: string) => {
    const normalized = symbol.trim().toUpperCase();
    return symbols.includes(normalized);
  };

  const toggleWatchlist = (symbol: string) => {
    const normalized = symbol.trim().toUpperCase();
    if (!normalized) return;

    const exists = symbols.includes(normalized);
    setSymbols((prev) =>
      exists ? prev.filter((item) => item !== normalized) : [...prev, normalized],
    );
    setToastMessage(
      exists
        ? `${normalized} removed from your watchlist.`
        : `${normalized} added to your watchlist.`,
    );
  };

  return (
    <WatchlistContext.Provider value={{ symbols, isInWatchlist, toggleWatchlist }}>
      {children}
      <Toast message={toastMessage} />
    </WatchlistContext.Provider>
  );
}

export function useWatchlist(): WatchlistContextValue {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
}
