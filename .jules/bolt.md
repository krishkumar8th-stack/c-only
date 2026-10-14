## 2025-05-20 - Procedural 3D Canvas Texture Caching in Three.js
**Learning:** Generating 2D canvas textures procedural drawing (e.g. 1024x1024 ESD mats, Arduino PCB silkscreens, breadboard hole matrices) on demand allocates multiple heavy canvas contexts and runs thousands of 2D canvas operations on every invocation.
**Action:** Use module-level singleton caching for static procedural 3D textures in Three.js so canvas creation and drawing operations execute only once and textures are reused across component re-renders.
