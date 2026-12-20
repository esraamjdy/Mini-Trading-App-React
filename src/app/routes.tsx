import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell/AppShell';
import { HomePage } from '@/features/home/HomePage';
import { MarketsPage } from '@/features/markets/MarketsPage';
import { StockDetailsPage } from '@/features/stock-details/StockDetailsPage';
import { WatchlistPage } from '@/features/watchlist/WatchlistPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/markets" element={<MarketsPage />} />
        <Route path="/stocks/:symbol" element={<StockDetailsPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
