## 2025-05-18 - Memoize Component Info in 3D Canvas
**Learning:** During continuous 3D simulation loops (up to 60 FPS), parent state updates trigger frequent React re-renders in `ThreeSimulatorCanvas`. Static or component-selected metadata calculations (such as pinout information arrays) should be memoized with `useMemo` to prevent ~60 object/array allocations per second.
**Action:** Always memoize metadata lookup functions that depend on selection state when inside components that re-render at animation frame rates.
