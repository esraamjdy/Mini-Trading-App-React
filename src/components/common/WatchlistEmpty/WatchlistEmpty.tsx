import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import './WatchlistEmpty.css';

export function WatchlistEmpty() {
  return (
    <div className="watchlist-empty">
      <div className="watchlist-empty__icon" aria-hidden="true">
        <Bookmark size={28} />
      </div>
      <h2 className="watchlist-empty__title">Your watchlist is empty</h2>
      <p className="watchlist-empty__desc">
        Star any stock on the Markets page to save it here for quick tracking.
      </p>
      <Link to="/markets" className="app-btn app-btn--secondary">
        Explore Markets
      </Link>
    </div>
  );
}
