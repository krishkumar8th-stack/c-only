## 2026-10-20 - Route Code-Splitting for Heavy 3D Canvas & Code Editor
**Learning:** The initial JavaScript bundle contained Three.js 3D rendering assets and Monaco code editor modules eagerly imported on application boot, inflating initial JS size to > 1 MB minified.
**Action:** Use `React.lazy()` dynamic imports for page routes in `App.tsx` to isolate heavy dependencies like Three.js and Monaco editor to their respective route chunks.
