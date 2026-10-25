# Bolt's Journal - Critical Learnings

## 2025-05-20 - Eliminate layout thrashing on global window event listeners
**Learning:** Attaching a global `mousemove` event listener on `window` that calls `getBoundingClientRect()` on every pixel of movement creates unnecessary layout recalculations (reflow) even when the user is not dragging in the 3D canvas.
**Action:** Always guard global `mousemove` listeners with an early return when dragging is inactive, and calculate event-relative coordinates on demand during `click` or active drag states.
