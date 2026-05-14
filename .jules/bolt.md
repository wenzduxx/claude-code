## 2026-03-31 - Avoiding multiple array allocations with .filter().map()
**Learning:** Found multiple instances of O(2n) array processing in the app (e.g. `tasks.filter(...).map(...)`) when hydrating Sets. Since it's a CLI tool that can work with large numbers of files/tasks, multiple intermediate array allocations cause unnecessary GC pressure.
**Action:** When filtering and extracting properties for a Set or another collection, use `.reduce` instead of chaining `.filter().map()` to accomplish the logic in a single pass without temporary arrays.
