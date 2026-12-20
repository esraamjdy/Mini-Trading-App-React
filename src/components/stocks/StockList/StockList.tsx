import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RollingPrice } from '@/components/stocks/RollingPrice/RollingPrice';
import { StockLogo } from '@/components/stocks/StockLogo/StockLogo';
import { useLivePrices } from '@/hooks/useLivePrices';
import { useWatchlist } from '@/hooks/useWatchlist';
import type { Stock } from '@/types/stock';
import { formatPercent } from '@/utils/formatters';
import './StockList.css';

interface StockListProps {
  stocks: Stock[];
}

export function StockList({ stocks }: StockListProps) {
  const { priceDirections } = useLivePrices();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();

  if (stocks.length === 0) {
    return (
      <div className="card-surface stock-list-empty">
        <p className="stock-list-empty__text">No stocks available to display.</p>
      </div>
    );
  }

  return (
    <ul className="card-surface stock-list" aria-label="Stocks list">
      {stocks.map((stock) => {
        const isPositive = stock.changePercent > 0;
        const isNegative = stock.changePercent < 0;
        const changeModifier = isPositive
          ? 'stock-list__change--positive'
          : isNegative
            ? 'stock-list__change--negative'
            : '';
        const starred = isInWatchlist(stock.symbol);
        const direction = priceDirections[stock.symbol] ?? null;

        return (
          <li key={stock.symbol} className="stock-list__item">
            <Link
              to={`/stocks/${stock.symbol}`}
              className="stock-list__link"
              aria-label={`View details for ${stock.name} (${stock.symbol})`}
            >
              <div className="stock-list__identity">
                <StockLogo
                  symbol={stock.symbol}
                  name={stock.name}
                  logo={stock.logo}
                  size="md"
                />
                <div className="stock-list__info">
                  <span className="stock-list__symbol">{stock.symbol}</span>
                  <span className="stock-list__name">{stock.name}</span>
                </div>
              </div>

              <div className="stock-list__pricing">
                <RollingPrice
                  value={stock.price}
                  direction={direction}
                  className="stock-list__price"
                />
                <span className={`stock-list__change ${changeModifier}`}>
                  {formatPercent(stock.changePercent)}
                </span>
              </div>
            </Link>

            <button
              type="button"
              className={`stock-list__star-btn ${starred ? 'stock-list__star-btn--active' : ''}`}
              onClick={() => toggleWatchlist(stock.symbol)}
              aria-pressed={starred}
              aria-label={
                starred
                  ? `Remove ${stock.symbol} from watchlist`
                  : `Add ${stock.symbol} to watchlist`
              }
            >
              <Star
                size={18}
                fill={starred ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
