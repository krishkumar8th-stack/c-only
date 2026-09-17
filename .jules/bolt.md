## 2025-05-18 - Avoid Unconditional requestAnimationFrame setState Loops

**Learning:** Calling `setState(prev => ...)` inside an active `requestAnimationFrame` loop on every frame even when checking early inside the state updater (`if (!active) return prev`) still enqueues state update microtasks in React 60-144 times per second. This causes continuous CPU activity, function allocations, and main thread overhead even when the application is completely idle.

**Action:** Guard `useEffect` hooks containing `requestAnimationFrame` loops with active state conditions (e.g. `[state.isRunning, state.robot.status]`). Bail out at the top of the `useEffect` before requesting animation frames so the RAF loop shuts down completely when motion is inactive.
