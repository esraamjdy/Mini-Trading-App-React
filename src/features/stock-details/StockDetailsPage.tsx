import { useState } from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader/PageHeader';
import { RollingPrice } from '@/components/stocks/RollingPrice/RollingPrice';
import { StockLogo } from '@/components/stocks/StockLogo/StockLogo';
import { mockStockHistory } from '@/data/stockHistory';
import { useLivePrices } from '@/hooks/useLivePrices';
import { useWatchlist } from '@/hooks/useWatchlist';
import type { TimeRange } from '@/types/stock';
import { formatMarketCap, formatPercent, formatPrice } from '@/utils/formatters';
import { PriceChart } from './PriceChart/PriceChart';
import { TimeRangeSelector } from './TimeRangeSelector/TimeRangeSelector';
import './StockDetailsPage.css';

export function StockDetailsPage() {
  const { symbol } = useParams<{ symbol: string }>();
  const [selectedRange, setSelectedRange] = useState<TimeRange>('1D');
  const { stocks, priceDirections } = useLivePrices();
  const { isInWatchlist, toggleWatchlist } = useWatchlist();

  const normalizedSymbol = symbol ? symbol.toUpperCase() : '';
  const stock = stocks.find((item) => item.symbol === normalizedSymbol);

  if (!stock) {
    return (
      <section className="stock-details-page">
        <PageHeader
          title="Stock Not Found"
          subtitle={`We could not find a stock matching "${normalizedSymbol || 'unknown'}".`}
          actions={
            <Link to="/markets" className="app-btn app-btn--secondary">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Markets
            </Link>
          }
        />

        <div className="card-surface stock-details-not-found">
          <p className="stock-details-not-found__text">
            Please return to the Markets page and choose a listed stock.
          </p>
        </div>
      </section>
    );
  }

  const rawHistory = mockStockHistory[stock.symbol]?.[selectedRange] ?? [];
  // Override the final point with the live price so the chart matches the current quote
  const history =
    rawHistory.length > 0
      ? [...rawHistory.slice(0, -1), { ...rawHistory[rawHistory.length - 1], price: stock.price }]
      : rawHistory;

  const stockHistories = mockStockHistory[stock.symbol];
  const rangeChanges: Partial<Record<TimeRange, number>> = {
    '1D': stock.changePercent,
  };
  if (stockHistories) {
    (['1W', '1M', '1Y', 'ALL'] as TimeRange[]).forEach((range) => {
      const series = stockHistories[range];
      const firstPrice = series?.[0]?.price;
      if (typeof firstPrice === 'number' && firstPrice > 0) {
        rangeChanges[range] = ((stock.price - firstPrice) / firstPrice) * 100;
      }
    });
  }
  const selectedSeriesFirstPrice = stockHistories?.[selectedRange]?.[0]?.price;
  const hasRangeBaseline =
    selectedRange !== '1D' &&
    typeof selectedSeriesFirstPrice === 'number' &&
    selectedSeriesFirstPrice > 0;
  const displayedChange = hasRangeBaseline
    ? stock.price - selectedSeriesFirstPrice
    : stock.change;
  const displayedChangePercent = hasRangeBaseline
    ? ((stock.price - selectedSeriesFirstPrice) / selectedSeriesFirstPrice) * 100
    : stock.changePercent;

  const priceDirection = priceDirections[stock.symbol] ?? null;
  const isPositive = displayedChange > 0;
  const isNegative = displayedChange < 0;
  const changeSign = isPositive ? '+' : '';
  const changeClass = isPositive
    ? 'stock-details__change--positive'
    : isNegative
      ? 'stock-details__change--negative'
      : '';
  const starred = isInWatchlist(stock.symbol);

  return (
    <section className="stock-details-page">
      <PageHeader
        title={
          <span className="stock-details__title-row">
            <StockLogo
              symbol={stock.symbol}
              name={stock.name}
              logo={stock.logo}
              size="lg"
              className="stock-details__header-logo"
            />
            <span className="stock-details__title-info">
              <span className="stock-details__company-name">
                <span>{stock.name}</span>
                <button
                  type="button"
                  className={`stock-details__star-btn ${starred ? 'stock-details__star-btn--active' : ''}`}
                  onClick={() => toggleWatchlist(stock.symbol)}
                  aria-pressed={starred}
                  aria-label={
                    starred
                      ? `Remove ${stock.symbol} from watchlist`
                      : `Add ${stock.symbol} to watchlist`
                  }
                >
                  <Star
                    size={20}
                    fill={starred ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </button>
              </span>
              <span className="stock-details__symbol-exchange">
                <span>{stock.symbol}</span>
                <span aria-hidden="true">·</span>
                <span>{stock.exchange}</span>
              </span>
            </span>
          </span>
        }
      />

      <div className="card-surface stock-details__chart-card">
        <div className="stock-details__summary">
          <div className="stock-details__identity">
            <div className="stock-details__pricing">
              <RollingPrice
                value={stock.price}
                direction={priceDirection}
                className="stock-details__price"
              />
              <span className={`stock-details__change ${changeClass}`}>
                {changeSign}
                {formatPrice(displayedChange)} ({formatPercent(displayedChangePercent)})
              </span>
            </div>
          </div>

        </div>

        <PriceChart data={history} isPositive={isPositive} />
      </div>

      <TimeRangeSelector
        selectedRange={selectedRange}
        onSelectRange={setSelectedRange}
        changes={rangeChanges}
      />

      <section className="stock-details__company-info">
        <h2 className="stock-details__company-info-title">Company Info</h2>

        <div className="stock-details__metrics">
          <div className="stock-details__metric">
            <span className="stock-details__metric-label">Market Cap</span>
            <span className="stock-details__metric-value">
              {formatMarketCap(stock.marketCap)}
            </span>
          </div>

          <div className="stock-details__metric">
            <span className="stock-details__metric-label">52-Week High</span>
            <span className="stock-details__metric-value">
              {formatPrice(stock.high52Week)}
            </span>
          </div>

          <div className="stock-details__metric">
            <span className="stock-details__metric-label">52-Week Low</span>
            <span className="stock-details__metric-value">
              {formatPrice(stock.low52Week)}
            </span>
          </div>

          <div className="stock-details__metric">
            <span className="stock-details__metric-label">Category</span>
            <span className="stock-details__metric-value">{stock.category}</span>
          </div>
        </div>

        <div className="stock-details__about">
          <h3 className="stock-details__about-title">{stock.name}</h3>
          <p className="stock-details__about-text">{stock.description}</p>
        </div>
      </section>
    </section>
  );
}
