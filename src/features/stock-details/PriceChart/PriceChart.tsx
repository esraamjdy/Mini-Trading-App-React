import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { PricePoint } from '@/types/stock';
import { formatPrice } from '@/utils/formatters';
import './PriceChart.css';

interface PriceChartProps {
  data: PricePoint[];
  isPositive: boolean;
}

export function PriceChart({ data, isPositive }: PriceChartProps) {
  if (data.length === 0) {
    return (
      <div className="price-chart price-chart--empty">
        <p className="price-chart__empty-text">No historical data available.</p>
      </div>
    );
  }

  const strokeColor = isPositive ? 'var(--color-positive)' : 'var(--color-negative)';
  const fillColor = isPositive ? 'var(--color-positive-soft)' : 'var(--color-negative-soft)';

  return (
    <div className="price-chart">
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
          <XAxis
            dataKey="timestamp"
            tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={['auto', 'auto']}
            tickFormatter={(value: number) => `$${value.toFixed(0)}`}
            tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
            tickLine={false}
            axisLine={false}
            width={56}
          />
          <Tooltip
            formatter={(value) => [
              typeof value === 'number' ? formatPrice(value) : String(value ?? ''),
              'Price',
            ]}
            contentStyle={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border-strong)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '13px',
              color: 'var(--color-text-primary)',
            }}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            strokeWidth={2}
            fill={fillColor}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
