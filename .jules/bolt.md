## 2025-05-20 - Memoizing React Context Values in High-Frequency Animation Apps

**Learning:** Top-level Context Providers (`LanguageContext`, `SimulationContext`, `AuthContext`) that wrap the entire React tree will cause cascading re-renders across all consumer components whenever their context `value` object or callbacks are recreated as inline objects without `useMemo` / `useCallback`. In apps with 60 FPS animation loops (e.g. 3D simulation state updates), unmemoized context values force unnecessary re-renders of all context subscribers on every single frame.

**Action:** Always memoize context `value` objects with `useMemo` and exported handler functions with `useCallback` in top-level context providers.
