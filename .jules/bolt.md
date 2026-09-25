## 2025-05-18 - Avoid 60Hz React setState updates in global animation loops and window mousemove layout thrashing

**Learning:** Calling `setState(prev => ...)` inside `requestAnimationFrame` on every single frame—even when returning `prev` unmodified—forces React to run functional updater callbacks and microtask scheduling checks continuously at 60-120Hz. Similarly, calculating `getBoundingClientRect()` on every `window.mousemove` event triggers DOM layout reflow calculations continuously across the browser window.

**Action:**
1. Maintain a synchronized state ref (`stateRef`) to gate `setState` dispatch inside `requestAnimationFrame` loops so state updates are only invoked when model properties are actively changing.
2. Calculate mouse coordinates on-demand inside click handlers (`onClick`) and exit `onPointerMove` early when `isDragging` is false to eliminate layout thrashing during idle mouse hover.
