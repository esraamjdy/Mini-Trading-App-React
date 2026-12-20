import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createMockPriceSocket } from './mockSocket';

describe('createMockPriceSocket', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('window', {
      setInterval: globalThis.setInterval.bind(globalThis),
      clearInterval: globalThis.clearInterval.bind(globalThis),
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('sets status to connected and emits updates on interval', () => {
    const socket = createMockPriceSocket({ AAPL: 200, MSFT: 400 });
    const onUpdate = vi.fn();
    const onStatus = vi.fn();

    const subscription = socket.subscribe(['AAPL', 'MSFT'], onUpdate, onStatus);

    expect(onStatus).toHaveBeenCalledWith('connected');

    vi.advanceTimersByTime(2500);
    expect(onUpdate).toHaveBeenCalled();

    subscription.unsubscribe();
  });

  it('stops emitting updates and sets disconnected on unsubscribe', () => {
    const socket = createMockPriceSocket({ AAPL: 200, MSFT: 400 });
    const onUpdate = vi.fn();
    const onStatus = vi.fn();

    const subscription = socket.subscribe(['AAPL', 'MSFT'], onUpdate, onStatus);
    subscription.unsubscribe();

    expect(onStatus).toHaveBeenLastCalledWith('disconnected');

    vi.advanceTimersByTime(10000);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it('handles empty symbols list gracefully', () => {
    const socket = createMockPriceSocket({});
    const onUpdate = vi.fn();
    const onStatus = vi.fn();

    socket.subscribe([], onUpdate, onStatus);

    expect(onStatus).toHaveBeenCalledWith('disconnected');
    vi.advanceTimersByTime(5000);
    expect(onUpdate).not.toHaveBeenCalled();
  });
});
