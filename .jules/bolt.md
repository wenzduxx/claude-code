## 2025-02-28 - String Parsing Optimization using Native indexOf
**Learning:** Manual character-by-character `for` loops in JavaScript/TypeScript for string searching (like counting specific characters or substrings) can be a hidden performance bottleneck compared to using native engine methods. V8 and JSCore heavily optimize `String.prototype.indexOf` in C++ land.
**Action:** Replace manual character scanning loops with `indexOf` (often in a `while` loop) when performing repeated substring or character checks over large strings or file contents.
