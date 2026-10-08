## 2025-05-18 - Avoid Continuous Unconditional setState Calls in requestAnimationFrame Loops

**Learning:** In React simulation/animation contexts, running `setState(prev => ...)` inside `requestAnimationFrame` on every tick—even when returning `prev` unmodified—schedules React state updater function dispatch on every frame (60–120Hz). Additionally, passing unmemoized functions and inline objects in context providers forces all context consumer components to re-render unnecessarily.

**Action:** Maintain a `stateRef` synchronized with state and check active conditions before calling `setState` inside `requestAnimationFrame` loops. Wrap all context methods with `useCallback` and the provider value with `useMemo`.
