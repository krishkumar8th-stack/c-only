## 2025-05-20 - Simulation Context Idle Animation Loop & Provider Re-renders
**Learning:** Ungated `requestAnimationFrame` loops in React context providers trigger state scheduler updates 60 times per second even when the simulation is stationary/idle. Unmemoized context provider values then force full subtree re-renders on every frame or state change.
**Action:** Always gate animation/physics frame loops so they only run when entities are actively moving, and wrap React Context provider values in `useMemo` with `useCallback`-memoized handlers.
