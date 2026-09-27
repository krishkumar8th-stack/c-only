## 2025-05-18 - Eliminate Layout Thrashing & 60Hz Idle React State Updates in Three.js Simulation

**Learning:** Calling `getBoundingClientRect()` on every `mousemove` event forces browser reflow/layout recalculation even when the user is not dragging in Three.js orbit controls. Additionally, calling `setState()` inside a 60 FPS `requestAnimationFrame` loop when simulation state is static introduces microtask scheduling overhead in React context providers.

**Action:**
1. Check `isDragging.current` first and early-return in `mousemove` handlers before querying DOM geometry/layout properties.
2. Use a ref (`isMovingRef.current`) to skip calling `setState()` inside `requestAnimationFrame` loops when objects are stationary.
3. Always traverse scene graphs and call `.dispose()` on geometries and materials on Three.js canvas unmount to prevent WebGL memory leaks.
