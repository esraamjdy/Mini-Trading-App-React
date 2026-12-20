import { BrowserRouter } from 'react-router-dom';
import { LivePricesProvider } from '@/hooks/useLivePrices';
import { WatchlistProvider } from '@/hooks/useWatchlist';
import { AppRoutes } from './routes';

export function App() {
  return (
    <BrowserRouter>
      <LivePricesProvider>
        <WatchlistProvider>
          <AppRoutes />
        </WatchlistProvider>
      </LivePricesProvider>
    </BrowserRouter>
  );
}

export default App;
