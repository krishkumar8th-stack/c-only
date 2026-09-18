## 2025-05-18 - Avoid Continuous 60Hz React State Dispatch in Animation Loops
**Learning:** In React components with a `requestAnimationFrame` loop, calling `setState` inside the loop on every frame (even when returning `prev` unchanged) causes React to enqueue and process state updates 60–120 times per second, creating main-thread CPU overhead and GC churn.
**Action:** Use a `stateRef` synchronized with React state, and check simulation conditions in the `requestAnimationFrame` callback prior to calling `setState` so updates are only dispatched when state actually needs to change.
