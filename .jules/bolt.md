## 2025-05-18 - Procedural Three.js Texture Memoization
**Learning:** Generating procedural HTMLCanvasElement textures (such as ESD benchtop mats, PCB silkscreens, or breadboard matrices) repeatedly on component mounts or scene re-builds consumes significant CPU time (drawing 3,000+ fillRects/grid lines) and allocates ~5MB of unneeded DOM canvas memory per texture.
**Action:** Always cache static procedural `THREE.CanvasTexture` instances at the module level when textures do not change dynamically per frame.
