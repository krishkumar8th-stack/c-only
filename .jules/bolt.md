## 2025-05-18 - SimulationContext 60 FPS Idle State Updates

**Learning:** Calling `setState(prev => ...)` unconditionally inside a continuous `requestAnimationFrame` loop in React context causes React's state updater pipeline to process updates on every frame (60–144 FPS) even when returning unchanged `prev` state while idle. Combined with unmemoized context provider values, this leads to unnecessary main thread CPU consumption and cascading re-renders across all context consumers.

**Action:** Guard `setState` calls inside animation loops with ref-backed condition checks (`if (current.isRunning && current.robot.status === 'MOVING')`) so state setters are only executed when actual state changes occur, and always memoize context provider values with `useMemo` and callbacks with `useCallback`.
