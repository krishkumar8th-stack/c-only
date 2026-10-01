## 2025-05-18 - Guarding requestAnimationFrame setState calls with stateRef
**Learning:** In React 18/19 Context Providers with continuous 60-120 FPS animation loops, calling `setState(prev => ...)` on every frame triggers React state queue processing even if the callback returns `prev` (state bailout). Using a `stateRef` updated on render to guard `setState` when the simulation state is idle prevents unnecessary state update scheduling when inactive.
**Action:** Always maintain a `stateRef` in animation loop hooks and check active conditions before calling `setState`.
