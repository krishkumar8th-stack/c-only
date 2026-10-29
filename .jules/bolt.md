## 2025-05-18 - Guarding requestAnimationFrame setState calls in React Contexts
**Learning:** Invoking React's `setState` updater inside a 60–120Hz `requestAnimationFrame` loop—even when returning the unchanged `prev` state—dispatches state update tasks into React's update queue on every single frame tick. This creates continuous CPU overhead and garbage collection churn while the app is idle.
**Action:** Always maintain a `stateRef` synchronized with React `state` and check whether state-changing conditions are met before invoking `setState` inside continuous animation loops.
