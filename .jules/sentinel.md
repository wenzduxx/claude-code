## 2024-05-08 - [Command Injection via OS Username in Keychain Execution]
**Vulnerability:** Shell-interpolated OS username in keychain access functions (`security find-generic-password -a "${username}"`).
**Learning:** `execSyncWithDefaults_DEPRECATED` used `execaSync` under the hood with `shell: true`, executing the string in a shell. The variable `username` was sourced from `process.env.USER` or `os.userInfo()`, allowing an attacker to inject shell commands via the `USER` environment variable.
**Prevention:** Always use process execution methods that pass arguments as an array (`execa`, `spawn` without `shell: true`) instead of building command strings via interpolation, preventing execution of arbitrary strings by the shell.
