import { useState } from 'react';
import { ArrowDown, ArrowUp, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader/PageHeader';
import { StockList } from '@/components/stocks/StockList/StockList';
import { useLivePrices } from '@/hooks/useLivePrices';
import './MarketsPage.css';

type SortField = 'symbol' | 'price' | 'changePercent';
type SortDirection = 'asc' | 'desc';

const SORT_OPTIONS: { field: SortField; label: string }[] = [
  { field: 'symbol', label: 'Symbol' },
  { field: 'price', label: 'Price' },
  { field: 'changePercent', label: '24h Change' },
];

export function MarketsPage() {
  const { stocks } = useLivePrices();
  const [sortField, setSortField] = useState<SortField>('symbol');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection(field === 'symbol' ? 'asc' : 'desc');
    }
  };

  const sortedStocks = [...stocks].sort((a, b) => {
    const multiplier = sortDirection === 'asc' ? 1 : -1;
    if (sortField === 'symbol') {
      return a.symbol.localeCompare(b.symbol) * multiplier;
    }
    return (a[sortField] - b[sortField]) * multiplier;
  });

  return (
    <section className="markets-page">
      <PageHeader
        title="Markets"
        subtitle="Explore equities and track daily price movement."
        actions={
          <Link to="/watchlist" className="markets-section-link">
            View Watchlist
            <span className="markets-arrow-circle" aria-hidden="true">
              <ChevronRight size={14} />
            </span>
          </Link>
        }
      />

      <div className="markets-toolbar" role="group" aria-label="Sort stocks">
        <span className="markets-toolbar__label">Sort by:</span>
        <div className="markets-toolbar__buttons">
          {SORT_OPTIONS.map(({ field, label }) => {
            const isActive = sortField === field;
            const DirectionIcon = sortDirection === 'asc' ? ArrowUp : ArrowDown;

            return (
              <button
                key={field}
                type="button"
                className={`markets-sort-btn ${isActive ? 'markets-sort-btn--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleSort(field)}
              >
                <span>{label}</span>
                {isActive && <DirectionIcon size={13} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      <StockList stocks={sortedStocks} />
    </section>
  );
}
