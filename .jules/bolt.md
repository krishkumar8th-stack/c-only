# Bolt's Journal

## 2025-05-20 - Unconditional setState in requestAnimationFrame Loops & MouseMove Layout Reflows
**Learning:** Calling `setState` inside a `requestAnimationFrame` loop on every frame when state hasn't changed causes React to schedule state update tasks 60-120 times/sec continuously, adding microtask queue and GC overhead. Checking motion state via a ref (`isMovingRef`) before dispatching `setState` avoids unneeded state updates while preserving animation smoothness. Additionally, querying `getBoundingClientRect()` inside global `mousemove` listeners causes unnecessary layout reflows unless dragging or clicking.
**Action:** Use a mutable ref (`isMovingRef`) to check if state updates are necessary before invoking `setState` in continuous animation frame loops, and defer `getBoundingClientRect()` calls to actual click/drag event handlers.
