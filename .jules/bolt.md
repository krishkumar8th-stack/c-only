## 2025-05-20 - Guarding Continuous Animation Loops in Simulation Contexts

**Learning:** In 3D simulator React applications, context provider components that run continuous `requestAnimationFrame` loops for physics/motion calculations can cause continuous 60–120 FPS state-updater executions even when the simulation is in standby/idle mode. In `SimulationContext`, running an un-guarded `requestAnimationFrame` loop caused 60–120 reducer calls per second during idle periods, wasting CPU/GPU frame budgets.

**Action:** Always guard continuous animation frame loops with state status checks (e.g., `if (!state.isRunning || state.robot.status !== 'MOVING') return;`) so `requestAnimationFrame` is only active when motion is occurring. When using `useCallback` for context handlers that depend on state values, use a `stateRef` updated via `useEffect` to avoid stale closures without requiring full `state` in the dependency array.
