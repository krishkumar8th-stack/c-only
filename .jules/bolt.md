## 2025-05-15 - Unconditioned requestAnimationFrame in React Context
**Learning:** Continuous animation loops running `requestAnimationFrame` inside top-level Context providers without running-state guards cause constant React re-renders (~60-144 times/second) even when the simulation is IDLE, wasting CPU/battery and causing high main thread usage.
**Action:** Guard `requestAnimationFrame` loops in `useEffect` so they only run when active (`isRunning` and `status === 'MOVING'`), and clean up when idle or unmounted.
