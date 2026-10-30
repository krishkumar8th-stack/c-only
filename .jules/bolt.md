## 2025-05-20 - SimulationContext 60 FPS Idle State Update Loop & Unmemoized Provider

**Learning:** `SimulationContext` ran a 60 FPS `requestAnimationFrame` loop that dispatched `setState` every frame (~16ms) regardless of whether the simulation was running or moving. Even returning `prev` in a `setState` functional updater forces React to evaluate updater functions continuously. In addition, an unmemoized context provider `value` object triggered re-renders in all context consumers on every state change.

**Action:** Guard animation loops with state refs (`isMovingRef`) to bypass `setState` calls when stationary, and wrap context provider values with `useMemo` and functions with `useCallback`.
