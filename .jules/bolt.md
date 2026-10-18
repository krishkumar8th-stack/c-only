## 2025-05-20 - Unconditional requestAnimationFrame in top-level React Providers
**Learning:** Top-level context providers that run unconditional `requestAnimationFrame` loops cause persistent 60 FPS state dispatches even when returning unchanged state during idle, keeping React reconciliation active and wasting CPU/battery across all routes.
**Action:** Guard continuous animation loops with active status checks (`isRunning && status === 'MOVING'`) and include status flags in the `useEffect` dependency array to tear down RAF loops when idle.
