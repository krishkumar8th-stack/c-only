## 2026-09-29 - Cache procedural 2D canvas textures in Three.js environments
**Learning:** Procedural 2D canvas textures (e.g. grids, silkscreens, breadboard pins) in Three.js do not need to be re-rendered or re-allocated on 2D HTML5 canvases upon every 3D object/scene instantiation if they are static.
**Action:** Cache static procedural `THREE.CanvasTexture` instances in module scope to prevent thousands of repeated 2D canvas drawing calls and redundant WebGL texture uploads on scene re-initializations.
