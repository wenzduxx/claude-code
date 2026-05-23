## 2024-05-23 - Command Injection in Utility Functions
**Vulnerability:** Found `execa` with `shell: true` and `execSync_DEPRECATED` used in `src/utils/which.ts` that took unsanitized user commands.
**Learning:** `execa` should be passed the command and an array of arguments, not a concatenated string with `shell: true`. Similarly, `execSync_DEPRECATED` can lead to injection if not careful.
**Prevention:** Avoid `shell: true` when using `execa` with variables, always use array arguments instead. Prefer `execFileSync` over `execSync_DEPRECATED` for sync operations where variables are passed.
