# Bolt's Journal - Critical Performance Learnings

## 2025-05-15 - Procedural CanvasTexture Caching in Three.js
**Learning:** Generating procedural Three.js `CanvasTexture` objects (such as ESD mat, PCB silkscreen, and breadboard pin matrices) allocates new HTML5 `<canvas>` DOM elements and executes thousands of 2D context drawing commands (noise pixels, lines, grids) every time the generator function runs. Re-creating these textures on component remounts or scene rebuilds creates measurable main-thread CPU overhead and GPU texture re-uploads.
**Action:** Cache static procedural `CanvasTexture` instances at module scope. Since static procedural textures are immutable, returning cached instances eliminates 100% of redundant canvas allocations and 2D rendering calls on subsequent initializations.
