## 2026-03-31 - Command Injection Risks in Child Process Execution
**Vulnerability:** Found instances where `execa` was used with `shell: true` and interpolated string variables (e.g., `execa(\`which \${command}\`, { shell: true })`).
**Learning:** This pattern existed likely due to a misunderstanding of how `execa` handles commands cross-platform (execa defaults to `shell: false` and natively resolves binaries). Using `shell: true` allows the underlying shell (like `cmd.exe` or `/bin/sh`) to interpret the input, creating a command injection vulnerability if the `command` variable contains shell metacharacters (`&&`, `;`, `|`).
**Prevention:** Always use `execa(executable, [args], { shell: false })` (which is the default) instead of interpolating user inputs into a single string.
