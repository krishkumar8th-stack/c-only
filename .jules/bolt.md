# Bolt's Performance Journal

## 2025-05-18 - Throttling High-Frequency React Context State Updates in 3D Simulation
**Learning:** Continuous `requestAnimationFrame` loops in top-level React context providers that invoke `setState` on every frame (60–120 FPS) cause high CPU overhead and re-render cascades across all context subscribers (editors, sidebars, AI panels). Unthrottled context updates when running physics loops degrade main thread responsiveness.
**Action:** Guard `requestAnimationFrame` loops in React context providers so they only run when active, and throttle state updates to ~30 FPS (~33ms) for UI telemetry while allowing 3D canvas renderers to handle smooth per-frame rendering via local refs.
