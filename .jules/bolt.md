## 2025-05-18 - Avoid Idle Simulation Physics Loop in React Context

**Learning:** Running an unthrottled `requestAnimationFrame` loop inside a top-level React context (`SimulationContext`) even when state is idle (e.g., `robot.status !== 'MOVING'`) causes ~3,600 continuous `setState` dispatches per minute, forcing constant re-evaluations across the component tree.
**Action:** Guard continuous animation frame loops with status conditions (`state.isRunning && state.robot.status === 'MOVING'`) to completely pause the loop when idle.
