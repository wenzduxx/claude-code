## 2024-04-30 - O(n) String comparison for ISO 8601 timestamps
**Learning:** `Date.parse()` invoked inside a loop scaling linearly `O(n)` can be a measurable bottleneck for tasks dealing with parsing logs spanning thousands of messages. ISO 8601 timestamp formats (like the ones from `.toISOString()`) can safely be lexicographically compared as string `timestamp1 > timestamp2` instead.
**Action:** Use direct string comparison instead of `Date.parse()` when identifying latest timestamps formatted strictly in ISO 8601 inside tight loops or large collections to save CPU and reduce allocations.
