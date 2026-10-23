# Bolt's Journal - Critical Learnings

This journal records critical codebase-specific performance insights and learnings.

## 2025-05-18 - Avoid Dispatching React `setState` inside `requestAnimationFrame` Loops when Idle
**Learning:** In React 19, dispatching `setState` inside continuous `requestAnimationFrame` animation loops (e.g., inside 3D simulation context) on every frame (~60-120 FPS) when state hasn't changed still enqueues state updates in React's hook dispatch queue.
**Action:** Use a synchronized `stateRef` to check conditional animation status (`isMoving`, `isRunning`) before invoking `setState(...)`, completely bypassing React state queue dispatches when idle.
