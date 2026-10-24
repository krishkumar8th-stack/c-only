## 2025-05-10 - Continuous RAF Loops & Context Re-renders in React 3D Simulators

**Learning:** Running `requestAnimationFrame` continuously in React Context `useEffect` blocks (even when returning `prev` state) causes React to evaluate state updaters 60 times per second when idle. Combined with unmemoized context values and unmemoized callback functions, every frame re-renders all consuming components (`ThreeSimulatorCanvas`, `WorkspaceSidebar`, `WorkspaceAIPanel`, `MonacoEditorPanel`, `Lab3DPage`).

**Action:**
1. Only schedule RAF loops when active animation/movement conditions are met (`isRunning && status === 'MOVING'`).
2. Wrap provider callback functions with `useCallback` and memoize the Context `value` object with `useMemo`.
