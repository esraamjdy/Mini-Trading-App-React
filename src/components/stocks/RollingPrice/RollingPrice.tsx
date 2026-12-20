import { useEffect, useRef } from 'react';
import type { PriceDirection } from '@/types/stock';
import { formatPrice } from '@/utils/formatters';
import './RollingPrice.css';

interface RollingPriceProps {
  value: number;
  direction?: PriceDirection;
  className?: string;
}

export function RollingPrice({
  value,
  direction = null,
  className = '',
}: RollingPriceProps) {
  const formatted = formatPrice(value);
  const prevFormattedRef = useRef<string>(formatted);

  const prevFormatted = prevFormattedRef.current;

  useEffect(() => {
    prevFormattedRef.current = formatted;
  }, [formatted]);

  const chars = formatted.split('');
  const prevChars = prevFormatted.split('');

  return (
    <span className={`rolling-price ${className}`.trim()} aria-label={formatted}>
      {chars.map((char, index) => {
        const isDigit = char >= '0' && char <= '9';
        // Key slots from the right so digit positions stay aligned across magnitude changes (e.g. $99.99 -> $100.00)
        const posFromRight = chars.length - 1 - index;
        const prevIndex = prevChars.length - 1 - posFromRight;
        const prevChar = prevIndex >= 0 ? prevChars[prevIndex] : '';
        const changed = isDigit && char !== prevChar;

        if (!isDigit) {
          return (
            <span key={`sep-${posFromRight}`} className="rolling-price__char" aria-hidden="true">
              {char}
            </span>
          );
        }

        const animClass = changed
          ? direction === 'down'
            ? 'rolling-price__digit--down'
            : 'rolling-price__digit--up'
          : '';

        return (
          <span key={`slot-${posFromRight}`} className="rolling-price__slot" aria-hidden="true">
            <span
              key={`${posFromRight}-${char}`}
              className={`rolling-price__digit ${animClass}`.trim()}
            >
              {char}
            </span>
          </span>
        );
      })}
    </span>
  );
}
