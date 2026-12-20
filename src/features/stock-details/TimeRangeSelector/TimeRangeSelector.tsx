import type { TimeRange } from '@/types/stock';
import { formatPercent } from '@/utils/formatters';
import './TimeRangeSelector.css';

const TIME_RANGES: TimeRange[] = ['1D', '1W', '1M', '1Y', 'ALL'];

interface TimeRangeSelectorProps {
  selectedRange: TimeRange;
  onSelectRange: (range: TimeRange) => void;
  changes?: Partial<Record<TimeRange, number>>;
}

export function TimeRangeSelector({
  selectedRange,
  onSelectRange,
  changes,
}: TimeRangeSelectorProps) {
  return (
    <div className="time-range-selector" role="group" aria-label="Chart time range">
      {TIME_RANGES.map((range) => {
        const isActive = range === selectedRange;
        const change = changes?.[range];
        const changeClass =
          typeof change === 'number'
            ? change > 0
              ? 'time-range-selector__change--positive'
              : change < 0
                ? 'time-range-selector__change--negative'
                : ''
            : '';

        return (
          <button
            key={range}
            type="button"
            className={`time-range-selector__btn ${
              isActive ? 'time-range-selector__btn--active' : ''
            }`}
            aria-pressed={isActive}
            onClick={() => onSelectRange(range)}
          >
            <span className="time-range-selector__label">{range}</span>
            {typeof change === 'number' && (
              <span className={`time-range-selector__change ${changeClass}`}>
                {formatPercent(change)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
