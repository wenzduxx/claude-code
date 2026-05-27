## 2024-05-24 - Command Injection in Path Resolution
**Vulnerability:** Found command injection vulnerability in `src/utils/which.ts` where unsanitized variables were directly appended to shell commands via `execa` and `execSync_DEPRECATED` with `shell: true`.
**Learning:** Even internal utility functions like `which` that typically handle simple strings can be vulnerable if they construct shell commands manually.
**Prevention:** Avoid `shell: true` semantics whenever possible. Pass arguments as arrays using `execa('command', [args])` or use `execFileSync` to natively avoid shell injection issues.
