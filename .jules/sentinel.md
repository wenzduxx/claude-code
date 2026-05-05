## 2026-05-05 - In-Memory Error Log Exposure
**Vulnerability:** The in-memory error log `getInMemoryErrors()` stored raw error messages including sensitive secrets like API keys, which were then exposed in CLI output and diagnostics.
**Learning:** Even diagnostic outputs and temporary logs need sanitization. The application logged raw errors from failed requests or operations without verifying if they contained secrets.
**Prevention:** Apply `redactSensitiveInfo` immediately at the point of ingestion (e.g., `addToInMemoryErrorLog`) rather than at the point of retrieval, to ensure all downstream consumers (JSON output, telemetry, crash reports) receive sanitized logs securely by default.
