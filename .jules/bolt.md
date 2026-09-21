## 2025-05-20 - Continuous Animation Loops in React Context
**Learning:** Running `requestAnimationFrame` loops inside React Context `useEffect` that trigger `setState` every frame—even when early-returning inside the state updater—causes constant 60 FPS React re-renders and main thread overhead when the application is idle.
**Action:** Conditionally run animation/physics loops only when active state requires continuous updates (e.g., `state.isRunning && state.robot.status === 'MOVING'`), and return early without requesting frames when idle.
