## 2025-05-18 - Continuous requestAnimationFrame setState in Context Providers

**Learning:** Unconditional `requestAnimationFrame` loops in React Context Providers calling `setState` on every frame (even when state is unchanged or idle) force React dispatcher ticks 60–120 times per second across the application. When combined with unmemoized context provider values, this leads to continuous re-renders and CPU/battery drain.
**Action:** Always guard `requestAnimationFrame` loops to exit early or skip execution when state is idle (`!isRunning || status !== 'MOVING'`), and wrap global context values and handler functions in `useMemo` and `useCallback`.
