import { describe, expect, it } from 'vitest';
import {
  formatMarketCap,
  formatPercent,
  formatPrice,
  formatVolume,
} from './formatters';

describe('formatters', () => {
  describe('formatPrice', () => {
    it('formats positive, zero, and negative prices as USD', () => {
      expect(formatPrice(229.87)).toBe('$229.87');
      expect(formatPrice(0)).toBe('$0.00');
      expect(formatPrice(-11.45)).toBe('-$11.45');
    });
  });

  describe('formatPercent', () => {
    it('adds + for positive values and keeps 2 decimals without multiplying by 100', () => {
      expect(formatPercent(1.51)).toBe('+1.51%');
      expect(formatPercent(-1.92)).toBe('-1.92%');
      expect(formatPercent(0)).toBe('0.00%');
    });
  });

  describe('formatMarketCap', () => {
    it('abbreviates trillions, billions, millions, and handles zero', () => {
      expect(formatMarketCap(3_480_000_000_000)).toBe('$3.48T');
      expect(formatMarketCap(682_000_000_000)).toBe('$682.00B');
      expect(formatMarketCap(5_250_000)).toBe('$5.25M');
      expect(formatMarketCap(0)).toBe('$0');
    });
  });

  describe('formatVolume', () => {
    it('abbreviates billions, millions, thousands, and handles zero', () => {
      expect(formatVolume(1_500_000_000)).toBe('1.50B');
      expect(formatVolume(52_400_000)).toBe('52.40M');
      expect(formatVolume(12_500)).toBe('12.50K');
      expect(formatVolume(0)).toBe('0');
    });
  });
});
