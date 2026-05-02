## 2024-05-02 - Command Injection in promptEditor.ts via execSync_DEPRECATED
**Vulnerability:** Found a command injection vulnerability in `src/utils/promptEditor.ts` where `execSync_DEPRECATED` was used with a string interpolated command that included user-controlled input (`filePath`).
**Learning:** `execSync` executes commands via shell (`/bin/sh` on Unix by default) when passed a string, making it vulnerable to shell injection if any part of the string is derived from unescaped user input (like a file path).
**Prevention:** Use `spawnSync` instead of `execSync` for external commands, particularly when dealing with potentially tainted data like file paths. For POSIX, explicitly pass arguments as an array so they are not evaluated by the shell.
