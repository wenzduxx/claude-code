## 2024-05-20 - Command injection in src/utils/which.ts
**Vulnerability:** Command injection was present due to the use of unsanitized input passed directly to `execa(\`which \${command}\`, { shell: true })` and `execSync_DEPRECATED(\`which \${command}\`)` in `src/utils/which.ts`.
**Learning:** Shell evaluation introduces security risks when dealing with user-supplied arguments because any shell-interpretable characters (such as `;`, `|`, `&`) are treated as shell control syntax. When executing simple commands like `which` and `where.exe`, using a shell is unnecessary.
**Prevention:** Instead of using `{ shell: true }` and concatenating commands as strings, spawn commands with array arguments and disable shell evaluation (or use `execFileSync`/`execa('command', ['arg'])`).
