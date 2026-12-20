
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { RollingPrice } from '@/components/stocks/RollingPrice/RollingPrice';
import { WatchlistEmpty } from '@/components/common/WatchlistEmpty/WatchlistEmpty';
import { StockLogo } from '@/components/stocks/StockLogo/StockLogo';
import { mockStockHistory } from '@/data/stockHistory';
import { useLivePrices } from '@/hooks/useLivePrices';
import { useWatchlist } from '@/hooks/useWatchlist';
import { formatPercent, formatPrice } from '@/utils/formatters';

import './HomePage.css';

function MiniSparkline({
  values,
  positive,
}: {
  values: number[];
  positive: boolean;
}) {
  if (!values.length) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * 100;
      const y = 32 - ((value - min) / range) * 28;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg
      className={`home-sparkline ${
        positive ? 'home-sparkline--positive' : 'home-sparkline--negative'
      }`}
      viewBox="0 0 100 36"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomePage() {
  const { stocks, priceDirections } = useLivePrices();
  const { symbols } = useWatchlist();

  const savedSymbols = new Set(symbols);

  const watchlistStocks = stocks.filter((stock) =>
    savedSymbols.has(stock.symbol),
  );

  const mostActiveStocks = [...stocks]
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 4);

  const topMovers = [...stocks]
    .sort(
      (a, b) =>
        Math.abs(b.changePercent) - Math.abs(a.changePercent),
    )
    .slice(0, 5);

  const featuredStock = mostActiveStocks[0] ?? stocks[0];
  const featuredChartColor =
    featuredStock && featuredStock.changePercent > 0
      ? 'var(--color-positive)'
      : featuredStock && featuredStock.changePercent < 0
        ? 'var(--color-negative)'
        : 'var(--color-text-secondary)';

  const rawChartData = featuredStock
    ? mockStockHistory[featuredStock.symbol]?.['1D'] ?? []
    : [];
  // Keep the final 1D chart point synced with the simulated live price
  const chartData =
    featuredStock && rawChartData.length > 0
      ? [
          ...rawChartData.slice(0, -1),
          { ...rawChartData[rawChartData.length - 1], price: featuredStock.price },
        ]
      : rawChartData;

  return (
    <section className="home-page">
      <header className="home-welcome">
        <div className="home-welcome__content">
          <h1>Watch the market.</h1>
          <p>Make your next move.</p>
        </div>

      </header>

      <section className="home-section">
        <div className="home-section__header">
          <div>
            <h2>Most Active Stocks</h2>
          </div>

          <Link to="/markets" className="home-section__link">
            View all
            <span className="home-arrow-circle" aria-hidden="true">
              <ChevronRight size={14} />
            </span>
          </Link>
        </div>

        <div className="home-featured-grid">
          {mostActiveStocks.map((stock) => {
            const positive = stock.changePercent >= 0;

            return (
              <Link
                key={stock.symbol}
                to={`/stocks/${stock.symbol}`}
                className="home-stock-card"
              >
                <div className="home-stock-card__header">
                  <div className="home-stock-identity">
                    <StockLogo
                      symbol={stock.symbol}
                      name={stock.name}
                      logo={stock.logo}
                      size="sm"
                    />
                    <div className="home-stock-identity__text">
                      <strong>{stock.symbol}</strong>
                      <small>{stock.name}</small>
                    </div>
                  </div>

                  <MiniSparkline
                    values={stock.sparkline}
                    positive={positive}
                  />
                </div>

                <div className="home-stock-card__footer">
                  <strong>
                    <RollingPrice
                      value={stock.price}
                      direction={priceDirections[stock.symbol] ?? null}
                    />
                  </strong>

                  <span className={positive ? 'is-positive' : 'is-negative'}>
                    {formatPercent(stock.changePercent)}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="home-dashboard-grid">
        <div className="home-dashboard-column">
          <div className="home-section__header">
            <h2>Featured Stock Performance</h2>
          </div>

          <section className="home-panel">
            <p className="home-panel__subtitle">
              {featuredStock
                ? `${featuredStock.name} · 1D`
                : 'Historical performance'}
            </p>

            {featuredStock && (
              <div className="home-chart-summary">
                <h3>
                  <RollingPrice
                    value={featuredStock.price}
                    direction={priceDirections[featuredStock.symbol] ?? null}
                  />
                </h3>

                <span
                  className={
                    featuredStock.changePercent >= 0
                      ? 'is-positive'
                      : 'is-negative'
                  }
                >
                  {formatPercent(featuredStock.changePercent)}
                </span>
              </div>
            )}

            <div className="home-chart">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient
                        id="homeChartGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor={featuredChartColor}
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor={featuredChartColor}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="var(--color-border)"
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="timestamp"
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: 'var(--color-text-secondary)',
                        fontSize: 12,
                      }}
                      minTickGap={25}
                    />

                    <YAxis hide domain={['auto', 'auto']} />

                    <Tooltip
                      formatter={(value) => formatPrice(Number(value))}
                      contentStyle={{
                        backgroundColor: 'var(--color-surface-muted)',
                        border: '1px solid var(--color-border-strong)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--color-text-primary)',
                      }}
                      labelStyle={{
                        color: 'var(--color-text-secondary)',
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke={featuredChartColor}
                      strokeWidth={2.5}
                      fill="url(#homeChartGradient)"
                      activeDot={{
                        r: 5,
                        fill: featuredChartColor,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <p className="home-empty">
                  No historical data available.
                </p>
              )}
            </div>
          </section>
        </div>

        <div className="home-dashboard-column">
          <div className="home-section__header">
            <div className="home-panel__title">

              <div>
                <h2>Top Movers</h2>
              </div>
            </div>

            <Link to="/markets" className="home-section__link">
              See all
              <span className="home-arrow-circle" aria-hidden="true">
                <ChevronRight size={14} />
              </span>
            </Link>
          </div>

          <section className="home-panel">
            <div className="home-movers-list">
              {topMovers.map((stock) => {
                const positive = stock.changePercent >= 0;

                return (
                  <Link
                    key={stock.symbol}
                    to={`/stocks/${stock.symbol}`}
                    className="home-mover-row"
                  >
                    <div className="home-stock-identity">
                      <StockLogo
                        symbol={stock.symbol}
                        name={stock.name}
                        logo={stock.logo}
                        size="sm"
                      />
                      <div className="home-mover-row__info">
                        <strong>{stock.symbol}</strong>
                        <small>{stock.name}</small>
                      </div>
                    </div>

                    <div className="home-mover-row__quote">
                      <strong>
                        <RollingPrice
                          value={stock.price}
                          direction={priceDirections[stock.symbol] ?? null}
                        />
                      </strong>
                      <span className={positive ? 'is-positive' : 'is-negative'}>
                        {formatPercent(stock.changePercent)}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <section className="home-section">
        <div className="home-section__header">
          <div className="home-panel__title">

            <div>
              <h2>Watchlist</h2>
            </div>
          </div>

          <Link to="/watchlist" className="home-section__link">
            View watchlist
            <span className="home-arrow-circle" aria-hidden="true">
              <ChevronRight size={14} />
            </span>
          </Link>
        </div>

        <div className="home-watchlist-section">
          {watchlistStocks.length > 0 ? (
            <div className="home-watchlist-list">
              {watchlistStocks.slice(0, 4).map((stock) => {
                const positive = stock.changePercent >= 0;

                return (
                  <Link
                    key={stock.symbol}
                    to={`/stocks/${stock.symbol}`}
                    className="home-watchlist-row"
                  >
                    <div className="home-stock-identity">
                      <StockLogo
                        symbol={stock.symbol}
                        name={stock.name}
                        logo={stock.logo}
                        size="sm"
                      />
                      <div className="home-stock-identity__text">
                        <strong>{stock.symbol}</strong>
                        <small>{stock.name}</small>
                      </div>
                    </div>

                    <div>
                      <strong>
                        <RollingPrice
                          value={stock.price}
                          direction={priceDirections[stock.symbol] ?? null}
                        />
                      </strong>
                      <span className={positive ? 'is-positive' : 'is-negative'}>
                        {formatPercent(stock.changePercent)}
                      </span>
                    </div>

                  </Link>
                );
              })}
            </div>
          ) : (
            <WatchlistEmpty />
          )}
        </div>
      </section>
    </section>
  );
}
