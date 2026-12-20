import { PageHeader } from '@/components/common/PageHeader/PageHeader';
import { WatchlistEmpty } from '@/components/common/WatchlistEmpty/WatchlistEmpty';
import { StockList } from '@/components/stocks/StockList/StockList';
import { useLivePrices } from '@/hooks/useLivePrices';
import { useWatchlist } from '@/hooks/useWatchlist';
import './WatchlistPage.css';

export function WatchlistPage() {
  const { stocks } = useLivePrices();
  const { isInWatchlist } = useWatchlist();
  const savedStocks = stocks.filter((stock) => isInWatchlist(stock.symbol));

  return (
    <section className="watchlist-page">
      <PageHeader
        title="Watchlist"
        subtitle="Monitor your saved stocks and jump straight into their price charts."
       
      />

      {savedStocks.length > 0 ? (
        <StockList stocks={savedStocks} />
      ) : (
        <div className="card-surface">
          <WatchlistEmpty />
        </div>
      )}
    </section>
  );
}
