## 2026-03-31 - Command Injection in process utilities
**Vulnerability:** Found `which` and `where.exe` utilities executing user-provided commands via shell execution strings using `execa` with `shell: true` and `execSync_DEPRECATED`.
**Learning:** Utilities checking for command existence directly interpolate the command string into a shell execution string instead of an argument array, making the application vulnerable to command injection if the command variable is attacker-controlled.
**Prevention:** Avoid `shell: true` with string interpolations in `execa` and use an array of arguments to execute external binaries safely.
