import { useEffect, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { StockLogo } from '@/components/stocks/StockLogo/StockLogo';
import { useLivePrices } from '@/hooks/useLivePrices';
import { formatPrice } from '@/utils/formatters';
import './Topbar.css';

interface TopbarProps {
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

export function Topbar({ onOpenMenu, isMenuOpen }: TopbarProps) {
  const { stocks } = useLivePrices();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const trimmedQuery = query.trim().toLowerCase();
  const matches = trimmedQuery
    ? stocks.filter(
        (stock) =>
          stock.symbol.toLowerCase().includes(trimmedQuery) ||
          stock.name.toLowerCase().includes(trimmedQuery),
      )
    : [];

  const showDropdown = isOpen && trimmedQuery.length > 0;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelectStock = (symbol: string) => {
    setQuery('');
    setIsOpen(false);
    navigate(`/stocks/${symbol}`);
  };

  return (
    <header className={`topbar ${isScrolled ? 'topbar--scrolled' : ''}`}>
      <div className="topbar__left">
        <button
          type="button"
          className="topbar__menu-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="app-sidebar"
        >
          <Menu size={20} />
        </button>
      </div>

      <div className="topbar__right">
        <div className="topbar__search-wrapper" ref={searchRef}>
          <div className="topbar__search">
            <Search size={15} className="topbar__search-icon" aria-hidden="true" />
            <input
              type="search"
              className="topbar__search-input"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              placeholder="Search by symbol or company..."
              aria-label="Search stocks by symbol or company name"
            />
            {query && (
              <button
                type="button"
                className="topbar__search-clear"
                onClick={() => {
                  setQuery('');
                  setIsOpen(false);
                }}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {showDropdown && (
            <div className="topbar__search-dropdown" role="listbox" aria-label="Search results">
              {matches.length > 0 ? (
                matches.map((stock) => (
                  <button
                    key={stock.symbol}
                    type="button"
                    role="option"
                    aria-selected={false}
                    className="topbar__search-item"
                    onClick={() => handleSelectStock(stock.symbol)}
                  >
                    <div className="topbar__search-item-info">
                      <StockLogo
                        symbol={stock.symbol}
                        name={stock.name}
                        logo={stock.logo}
                        size="sm"
                      />
                      <div className="topbar__search-item-text">
                        <span className="topbar__search-item-symbol">{stock.symbol}</span>
                        <span className="topbar__search-item-name">{stock.name}</span>
                      </div>
                    </div>
                    <span className="topbar__search-item-price">
                      {formatPrice(stock.price)}
                    </span>
                  </button>
                ))
              ) : (
                <p className="topbar__search-empty">
                  No stocks found matching &ldquo;{query.trim()}&rdquo;
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
