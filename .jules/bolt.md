## 2026-05-26 - Optimized Token Stats Map Iteration
**Learning:** Found multiple instances where token statistics maps were being spread into intermediate arrays (`[...map.values()]`) just to use `.reduce()`. This creates unnecessary memory allocations and GC pressure, particularly in frequently called paths like context analysis telemetry. Using `for-of` directly over the iterators is >2x faster and avoids allocations.
**Action:** Always prefer `for-of` loops over `Map.prototype.values()` or `Map.prototype.keys()` instead of spreading to an array when performing aggregations or summations.
