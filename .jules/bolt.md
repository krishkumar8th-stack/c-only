# Bolt's Performance Journal

## 2025-05-18 - Caching Procedural Three.js Canvas Textures
**Learning:** Procedural canvas textures (`THREE.CanvasTexture`) generated dynamically with HTML5 2D Canvas contexts perform thousands of loop iterations (e.g. noise generation, grid drawing, pin array loops) on every call. Caching the master `THREE.CanvasTexture` in module scope and returning `.clone()` on subsequent requests eliminates redundant CPU canvas drawing loops and GPU texture buffer re-allocations.
**Action:** Always memoize/cache heavy procedural texture canvas generators in Three.js applications.
