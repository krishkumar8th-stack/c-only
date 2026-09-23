# Bolt's Journal - Critical Learnings

## 2025-05-20 - Prevent Workspace Sidebar Re-renders During 3D Simulation Loop
**Learning:** High-frequency `requestAnimationFrame` ticks in `SimulationContext` trigger React state updates (robot coordinates/distance) up to 60 times per second on `Lab3DPage`. Unmemoized sidebar components (`WorkspaceSidebar`) were re-rendering on every tick even though component library props (`selectedComponent`) had not changed.
**Action:** Wrap event handler callbacks in `useCallback` on `Lab3DPage` and wrap `WorkspaceSidebar` with `React.memo` to eliminate unnecessary DOM/Virtual DOM recalculations during simulation playback.
