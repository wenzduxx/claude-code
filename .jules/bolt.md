## 2024-04-28 - Optimize string truncation
**Learning:** `truncateToLines` in `src/utils/stringUtils.ts` uses `.split('\n')` which is O(N) memory and time where N is the length of the string, even if we only need a few lines.
**Action:** Replaced with an iterative `indexOf` search to find the nth newline and then slice, making it O(M) where M is the number of characters up to maxLines, avoiding allocation for the whole string split.
