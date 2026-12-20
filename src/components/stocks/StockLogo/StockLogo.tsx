import { useState } from 'react';
import './StockLogo.css';

interface StockLogoProps {
  symbol: string;
  name: string;
  logo: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function StockLogo({
  symbol,
  name,
  logo,
  size = 'md',
  className,
}: StockLogoProps) {
  const [hasError, setHasError] = useState(false);
  const logoClassName = `stock-logo stock-logo--${size}${className ? ` ${className}` : ''}`;

  if (hasError || !logo) {
    return (
      <span
        className={`${logoClassName} stock-logo--fallback`}
        aria-hidden="true"
      >
        {symbol.slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={logo}
      alt={`${name} logo`}
      className={logoClassName}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}
