
## 2024-05-24 - Avoiding Iterator Spread Allocations
**Learning:** The codebase contains a performance anti-pattern of using spread syntax on Map or Set iterators (e.g., `[...map.values()].reduce(...)` or `[...map.values()].some(...)`) solely for iterating or reducing. This creates unnecessary intermediate arrays, increasing memory allocations and garbage collection overhead.
**Action:** When iteration or reduction is needed over Map or Set collections, use a direct `for...of` loop over the iterator instead of converting it to an array first.
