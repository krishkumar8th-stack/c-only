## 2025-02-27 - Course Data & Component Memoization
**Learning:** In React applications with frequent global state updates (such as simulation clock or context changes), memoizing heavy static layout components (e.g. `Footer`) with `React.memo` prevents unnecessary re-renders. Also, ensure server seed/helper function calls closely match TypeScript signature definitions to keep typechecks clean.
**Action:** Wrap purely presentational/static layout components with `React.memo` and keep TypeScript type definitions strictly synchronized with helper function signatures.
