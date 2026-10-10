## 2025-05-18 - Procedural Canvas Texture Caching in Three.js

**Learning:** Re-executing procedural 2D HTML canvas drawing functions (such as ESD mat grids, Arduino PCB silkscreens, and breadboard hole matrices) on every 3D laboratory scene build allocates new HTML Canvas elements and creates duplicate `THREE.CanvasTexture` instances, causing repeated main-thread CPU drawing overhead and unnecessary WebGL GPU texture uploads.

**Action:** Cache static `THREE.CanvasTexture` instances in a module-level `Map` when generating procedural textures for Three.js 3D models.
