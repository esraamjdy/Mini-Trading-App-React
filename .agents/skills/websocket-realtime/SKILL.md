---
name: websocket-realtime
description: >-
  Workflow for implementing and verifying simulated WebSocket connections,
  live price subscriptions, reconnection logic, and lifecycle cleanup.
---

# WebSocket & Real-Time Updates Workflow

## 1. Design the Socket Service (`src/services/`)
- Define clear message and connection status types (`connected`, `reconnecting`, `disconnected`).
- Encapsulate the simulated interval/emitter behind a clean subscribe/unsubscribe API so UI code does not manage raw timers.
- Support controlled connection state transitions (connect, disconnect, reconnect) for testing resilience.

## 2. Build the Subscription Hook (`src/hooks/`)
- Subscribe to only the symbols needed by the active view or portfolio.
- Update prices immutably and expose both the latest prices and current connection status.
- Always unsubscribe and clear timers in the `useEffect` cleanup function.

## 3. Surface Real-Time Feedback in UI
- Display connection status clearly in the shared header (`ConnectionStatus`).
- Provide subtle, non-distracting visual feedback when a price ticks up or down.
- Ensure fallback/reconnect behavior is clear if the simulated feed drops.

## 4. Verify
- Confirm prices update without page refresh.
- Navigate between routes and verify no duplicate intervals or memory leaks remain after unmount.
